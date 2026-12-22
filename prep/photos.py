# python prep/photos.py <folder with originals>   full-resolution files, screen copies, thumbnails and src/photos.json
import sys, os, json
from PIL import Image
Image.MAX_IMAGE_PIXELS = None
IDS = [120,431,508,480,482,332,398,253,254,914,408,393,198,418,526,251,245,534,535,518,790,74,244,809,621,228,848,241,234,610,165,875,781,703]
src = sys.argv[1]; out = {}
for d in ('full', 'photo', 'thumb'): os.makedirs('docs/' + d, exist_ok=True)
for i in IDS:
    p = f'{src}/{i}.jpg'; im = Image.open(p); icc = im.info.get('icc_profile'); raw = open(p, 'rb').read()
    if len(raw) > 5_000_000: im.convert('RGB').save(f'docs/full/{i}.jpg', quality=90, subsampling=0, icc_profile=icc, optimize=True)   # same pixels, lighter file
    else: open(f'docs/full/{i}.jpg', 'wb').write(raw)
    im = im.convert('RGB'); w, h = im.size
    for d, m, q in (('photo', 2560, 88), ('thumb', 520, 80)):
        t = im.copy(); t.thumbnail((m, m), Image.LANCZOS); t.save(f'docs/{d}/{i}.jpg', quality=q, icc_profile=icc, optimize=True, progressive=True)
    s = im.resize((32, 32), Image.BOX); px = list(s.getdata()); lin = lambda v: (v / 255 / 12.92) if v / 255 <= .04045 else ((v / 255 + .055) / 1.055) ** 2.4
    out[i] = dict(w=w, h=h, mean=[round(sum(lin(a[k]) for a in px) / 1024, 4) for k in range(3)])
json.dump(out, open('src/photos.json', 'w'))
keep = {f'{i}.jpg' for i in IDS}
for d in ('full', 'photo', 'thumb'):
    for f in os.listdir('docs/' + d):
        if f not in keep: os.remove(f'docs/{d}/{f}')   # copies this script made for an earlier hang; the originals live in the portfolio
