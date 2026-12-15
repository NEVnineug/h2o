"""Converts downloaded originals (raw/public/...) into responsive WebP files under public/img
and writes build/data/images.json: {original_path: {src, srcset:[[path,w]], w, h}}.

Usage: python3 -I tools/optimize_images.py <raw_dir> <repo_dir>
"""
import json, os, re, sys, shutil
from PIL import Image, ImageOps

RAW, REPO = sys.argv[1], sys.argv[2]
OUT = os.path.join(REPO, 'public')
manifest_path = os.path.join(REPO, 'build/data/images.json')
manifest = json.load(open(manifest_path)) if os.path.exists(manifest_path) else {}


FLOOR_IMGS = {f['img'] for f in json.load(open(os.path.join(REPO, 'build/data/floors.json')))}


def rule(p):
    """Return (folder, widths, quality) for an original path."""
    if '/files/flats/' in p:
        if p in FLOOR_IMGS:
            return 'floors', [1400], 80
        return 'plans', [900], 82
    if '/hid_bud/' in p:
        return 'progress', [480, 1280], 62
    if '/visual/' in p:
        return 'visual', [640, 1280, 1920], 72
    if '/docs/' in p:
        return 'docs', [600], 80
    if '/genplan/' in p:
        return 'genplan', [1280, 2400], 78
    return 'site', [640, 1280, 1920], 72


def name_for(p):
    n = re.sub(r'^/public/(files|img)/', '', p)
    n = re.sub(r'\.[a-z0-9]+$', '', n, flags=re.I)
    n = re.sub(r'[^a-zA-Z0-9]+', '-', n).strip('-').lower()
    return n


count = 0
for root, _, files in os.walk(os.path.join(RAW, 'public')):
    for fn in files:
        full = os.path.join(root, fn)
        orig = '/' + os.path.relpath(full, RAW).replace(os.sep, '/')
        ext = fn.rsplit('.', 1)[-1].lower()
        folder, widths, q = rule(orig)
        if ext in ('svg', 'pdf', 'mp4'):
            sub = {'svg': 'svg', 'pdf': 'docs', 'mp4': 'video'}[ext]
            dest = os.path.join(OUT, sub, name_for(orig) + '.' + ext)
            os.makedirs(os.path.dirname(dest), exist_ok=True)
            if ext != 'mp4':
                shutil.copyfile(full, dest)
            manifest[orig] = dict(src=f'{sub}/{name_for(orig)}.{ext}')
            continue
        if ext not in ('jpg', 'jpeg', 'png', 'webp'):
            continue
        if orig in manifest and all(os.path.exists(os.path.join(OUT, s)) for s, _ in manifest[orig].get('srcset', [])):
            continue
        try:
            im = Image.open(full)
            im = ImageOps.exif_transpose(im)
        except Exception as e:
            print('skip', orig, e)
            continue
        has_alpha = im.mode in ('RGBA', 'LA') or (im.mode == 'P' and 'transparency' in im.info)
        im = im.convert('RGBA' if has_alpha else 'RGB')
        if has_alpha and folder in ('plans', 'floors'):
            # flatten plans on white: smaller files, no halo on light backgrounds
            bg = Image.new('RGB', im.size, (255, 255, 255))
            bg.paste(im, mask=im.split()[-1])
            im = bg
        W, H = im.size
        srcset = []
        base = name_for(orig)
        for w in widths:
            tw = min(w, W)
            if srcset and tw <= srcset[-1][1]:
                continue
            th = round(H * tw / W)
            r = im if tw == W else im.resize((tw, th), Image.LANCZOS)
            rel = f'img/{folder}/{base}-{tw}.webp'
            dest = os.path.join(OUT, rel)
            os.makedirs(os.path.dirname(dest), exist_ok=True)
            r.save(dest, 'WEBP', quality=q, method=6)
            srcset.append([rel, tw])
        manifest[orig] = dict(src=srcset[-1][0], srcset=srcset, w=W, h=H)
        count += 1

json.dump(manifest, open(manifest_path, 'w'), indent=0)
print('processed', count, 'total', len(manifest))
