import time
import feedparser
from flask import jsonify
from flask import Flask, request, jsonify
from flask_cors import CORS
from pathlib import Path
from werkzeug.utils import secure_filename

from stegano import encode_message, verify_image
from blockchain_interact import log_image_signature



app = Flask(__name__)
CORS(app)

UPLOAD_FOLDER = Path("uploads")
UPLOAD_FOLDER.mkdir(exist_ok=True)


@app.route("/sign", methods=["POST"])
def sign_image():
    if "image" not in request.files:
        return jsonify({"status": "error", "message": "No image provided"}), 400

    file = request.files["image"]
    owner = request.form.get("owner")
    location = request.form.get("location")

    if not owner or not location:
        return jsonify({"status": "error", "message": "Owner and location are required"}), 400

    filename = secure_filename(file.filename)
    img_path = UPLOAD_FOLDER / filename
    file.save(img_path)

    img_hash = log_image_signature(img_path, owner, location)
    signed_path = encode_message(str(img_path), img_hash)

    return jsonify({
        "status": "success",
        "message": "Image signed successfully ✅",
        "hash": img_hash,
        "signed_image": signed_path
    })


@app.route("/verify", methods=["POST"])
def verify():
    if "image" not in request.files:
        return jsonify({"status": "error", "message": "No image uploaded"}), 400

    file = request.files["image"]
    temp_path = Path("uploads") / secure_filename(file.filename)
    file.save(temp_path)

    try:
        result = verify_image(str(temp_path))  # returns dict with "status" key
        # normalize for frontend
        if result["status"] == "success":
            result["verified"] = True
        else:
            result["verified"] = False
        return jsonify({"result": result}), 200
    except Exception as e:
        return jsonify({"status": "error", "message": f"Error verifying image: {e}"}), 500


RSS_FEEDS = {
    "Hindustan Times": "https://www.hindustantimes.com/rss/topnews/rssfeed.xml",
    "Times of India": "https://timesofindia.indiatimes.com/rssfeedstopstories.cms",
    "Bangalore Times": "https://timesofindia.indiatimes.com/rssfeeds/-2128833038.cms",
}

_news_cache = {"timestamp": 0, "items": []}
CACHE_SECONDS = 600  # 10 minutes

@app.route("/api/news/trending", methods=["GET"])
def api_trending_news():
    now = time.time()
    if now - _news_cache["timestamp"] < CACHE_SECONDS:
        return jsonify({"items": _news_cache["items"]})

    items = []
    seen = set()
    for source, url in RSS_FEEDS.items():
      feed = feedparser.parse(url)
      for entry in feed.entries[:10]:
        link = entry.get("link")
        if not link or link in seen:
          continue
        seen.add(link)
        items.append({
          "title": entry.get("title", "No title"),
          "link": link,
          "source": source,
          "timestamp": entry.get("published", entry.get("updated", "")),

        })

    _news_cache["timestamp"] = now
    _news_cache["items"] = items
    return jsonify({"items": items})


if __name__ == "__main__":
    app.run(debug=True, host="0.0.0.0", port=5000)
