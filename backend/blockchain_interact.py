import hashlib
import json
import time
from dataclasses import dataclass, asdict
from pathlib import Path
from typing import List, Dict, Any

LEDGER_FILE = Path(__file__).resolve().parent / "ledger.json"


@dataclass
class Block:
    index: int
    timestamp: float
    transactions: List[Dict[str, Any]]
    previous_hash: str
    hash: str = ""

    def compute_hash(self) -> str:
        block_data = {
            "index": self.index,
            "timestamp": self.timestamp,
            "transactions": self.transactions,
            "previous_hash": self.previous_hash
        }
        return hashlib.sha256(json.dumps(block_data, sort_keys=True).encode()).hexdigest()


class Blockchain:
    def __init__(self):
        self.chain: List[Block] = []

    def create_genesis_block(self):
        genesis_block = Block(0, time.time(), [], "0")
        genesis_block.hash = genesis_block.compute_hash()
        self.chain = [genesis_block]
        self.save_to_file()

    def add_block(self, transactions: List[Dict[str, Any]]):
        prev_block = self.chain[-1]
        new_block = Block(len(self.chain), time.time(), transactions, prev_block.hash)
        new_block.hash = new_block.compute_hash()
        self.chain.append(new_block)
        self.save_to_file()

    def save_to_file(self):
        with open(LEDGER_FILE, "w") as f:
            json.dump([asdict(b) for b in self.chain], f, indent=2)

    def load_from_file(self):
        if not LEDGER_FILE.exists():
            self.create_genesis_block()
        else:
            with open(LEDGER_FILE, "r") as f:
                blocks = json.load(f)
                self.chain = []
                for b in blocks:
                    blk = Block(
                        index=b["index"],
                        timestamp=b["timestamp"],
                        transactions=b["transactions"],
                        previous_hash=b["previous_hash"],
                        hash=b["hash"]
                    )
                    self.chain.append(blk)

    def find_by_hash(self, image_hash: str):
        for block in self.chain:
            for tx in block.transactions:
                if tx["image_hash"] == image_hash:
                    return {
                        "block_index": block.index,
                        "timestamp": block.timestamp,
                        "owner": tx["owner"],
                        "location": tx["location"],
                        "hash": tx["image_hash"]
                    }
        return None


def log_image_signature(image_path: Path, owner: str, location: str) -> str:
    with open(image_path, "rb") as f:
        img_bytes = f.read()
    img_hash = hashlib.sha256(img_bytes).hexdigest()

    bc = Blockchain()
    bc.load_from_file()

    tx = {
        "op": "SIGN_IMAGE",
        "image_name": image_path.name,
        "image_hash": img_hash,
        "owner": owner,
        "location": location,
        "timestamp": time.time()
    }

    bc.add_block([tx])
    print(f"[LOG] Image signature recorded in block #{len(bc.chain)-1}, hash={img_hash}")
    return img_hash
