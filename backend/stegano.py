from PIL import Image
from pathlib import Path
from blockchain_interact import Blockchain, log_image_signature

END_MARKER = '1111111111111110'


def encode_message(input_image_path, secret_message, output_suffix="_signed"):
    image = Image.open(input_image_path).convert('RGB')
    binary_message = ''.join(format(ord(c), '08b') for c in secret_message) + END_MARKER

    data = iter(image.getdata())
    new_pixels = []

    for i in range(0, len(binary_message), 3):
        pixel = list(next(data))
        for j in range(3):
            if i + j < len(binary_message):
                pixel[j] = pixel[j] & ~1 | int(binary_message[i + j])
        new_pixels.append(tuple(pixel))

    for pixel in data:
        new_pixels.append(pixel)

    image.putdata(new_pixels)

    input_path = Path(input_image_path)
    output_image_path = input_path.with_name(f"{input_path.stem}{output_suffix}{input_path.suffix}")
    image.save(output_image_path)

    print(f"✅ Hash embedded into '{output_image_path.name}' successfully!")
    return str(output_image_path)


def decode_message(stego_image_path):
    image = Image.open(stego_image_path).convert('RGB')
    data = iter(image.getdata())
    binary_message = ''

    while True:
        pixel = list(next(data))
        for i in range(3):
            binary_message += str(pixel[i] & 1)
            if binary_message.endswith(END_MARKER):
                chars = [binary_message[i:i+8] for i in range(0, len(binary_message)-len(END_MARKER), 8)]
                return ''.join(chr(int(c, 2)) for c in chars)


def verify_image(stego_image_path):
    extracted_hash = decode_message(stego_image_path)
    bc = Blockchain()
    bc.load_from_file()
    block = bc.find_by_hash(extracted_hash)

    if block:
        result = {
            "status": "success",
            "message": "Image is authentic!",
            "owner": block['owner'],
            "location": block['location'],
            "timestamp": block['timestamp'],
            "hash": extracted_hash
        }
    else:
        result = {
            "status": "fail",
            "message": "Image authenticity could not be verified!"
        }

    return result
