#!/usr/bin/env python3
"""Rebuilds self-contained dist/index.html with compressed base64 images."""
import base64, io, os, re
from PIL import Image

os.makedirs("dist", exist_ok=True)
html = open("index.html", encoding="utf-8").read()
cache = {}

def encode_img(path):
    if path in cache:
        return cache[path]
    im = Image.open(path).convert("RGB")
    max_w = 960 if "hero-" in path else 640
    if im.width > max_w:
        im = im.resize((max_w, int(im.height * (max_w / im.width))), Image.LANCZOS)
    buf = io.BytesIO()
    im.save(buf, format="JPEG", quality=78, optimize=True)
    uri = "data:image/jpeg;base64," + base64.b64encode(buf.getvalue()).decode()
    cache[path] = uri
    return uri

def repl(m):
    p = m.group(2)
    if p.startswith(("http", "data:")) or not os.path.exists(p):
        return m.group(0)
    return m.group(1) + encode_img(p) + m.group(3)

out = re.sub(r'''(src=["']|["'](?=assets/))([^"']+)(["'])''', repl, html)
open("dist/index.html", "w", encoding="utf-8").write(out)
print(f"Built dist/index.html ({len(out)//1024} KB, {len(cache)} images inlined)")
