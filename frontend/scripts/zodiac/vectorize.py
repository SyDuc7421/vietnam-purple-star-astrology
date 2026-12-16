"""Ảnh silhouette đen trên nền trắng -> SVG mask 213×296 (ZodiacMark). Dùng: vectorize.py in.webp out.svg"""

import re
import sys
import tempfile
from pathlib import Path

import vtracer
from PIL import Image, ImageOps

src, out = sys.argv[1], Path(sys.argv[2])
bw = Image.open(src).convert("L").point(lambda v: 0 if v < 128 else 255)
bw = bw.crop(ImageOps.invert(bw).getbbox())  # cắt sát phần đen

with tempfile.TemporaryDirectory() as tmp:
    png, raw = Path(tmp, "in.png"), Path(tmp, "out.svg")
    bw.convert("RGB").save(png)
    cfg = vtracer.Config.bw()
    cfg.filter_speckle = 8
    cfg.path_precision = 1
    cfg.convert_file(str(png), str(raw))
    paths = "".join(re.findall(r"<path[^>]*/>", raw.read_text()))

# vừa khung 213×296, lề 8, căn giữa
w, h = bw.size
k = min((213 - 16) / w, (296 - 16) / h)
tx, ty = (213 - w * k) / 2, (296 - h * k) / 2
out.write_text(
    f'<svg width="213" height="296" viewBox="0 0 213 296" xmlns="http://www.w3.org/2000/svg">'
    f'<g transform="translate({tx:.1f} {ty:.1f}) scale({k:.4f})">{paths}</g></svg>\n'
)
print(out, w, h)
