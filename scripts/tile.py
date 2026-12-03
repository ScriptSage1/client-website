"""Tile a tall full-page screenshot into side-by-side columns for quick review. usage: tile.py in.png out.jpg [colHeight] [scale]"""
import sys
from PIL import Image
im = Image.open(sys.argv[1]).convert("RGB"); out = sys.argv[2]
ch = int(sys.argv[3]) if len(sys.argv) > 3 else 1600; sc = float(sys.argv[4]) if len(sys.argv) > 4 else 0.5
W, H = im.size; n = -(-H // ch)
T = Image.new("RGB", (W * n + 10 * (n - 1), ch), "#888")
for i in range(n):
    T.paste(im.crop((0, i * ch, W, min(H, (i + 1) * ch))), (i * (W + 10), 0))
T.resize((int(T.width * sc), int(T.height * sc))).save(out, quality=78)
print(n, "columns", T.size)
