"""Package the mockup site for the dev server: rewrites ../../Website Assets/ refs to assets/, optimises images.

Run:  python3 mockups/_build/package.py   → mockups/afros-homepage-v1.zip (folder afros-homepage-v1/)
                                          → site/ at the project root (same files, unzipped) — the folder Vercel serves
                                          → site/tracker/ copied from tracker/ (project tracker, not in the ZIP)
"""
import os, re, shutil, subprocess, unicodedata, zipfile, pathlib, tempfile
from PIL import Image

SITE = pathlib.Path(__file__).resolve().parent.parent / 'homepage-v1'
OUT_ZIP = SITE.parent / 'afros-homepage-v1.zip'
OUT_DIR = SITE.parent.parent / 'site'   # generated: wiped and rewritten on every run
TRACKER = SITE.parent.parent / 'tracker'
VIDEO_CACHE = SITE.parent / '_build' / '.video-cache'   # web encodes, reused while the source is unchanged
PAGES = ['index.html', 'menu.html', 'about.html', 'shops.html', 'functions.html', 'franchising.html', 'b2b.html', 'careers.html', 'contact.html']
TEXT = PAGES + ['site.css']
REF = re.compile(r'"(\.\./\.\./Website Assets/[^"]+)"')

def slug(name):
    base, ext = os.path.splitext(name)
    base = unicodedata.normalize('NFKD', base).encode('ascii', 'ignore').decode()
    return re.sub(r'[^a-zA-Z0-9]+', '-', base.replace('&', 'and')).strip('-').lower() + ext.lower()

def dest_for(ref):
    name = os.path.basename(ref)
    if '/font/' in ref: return f'assets/fonts/{name}'
    if '/Logos/' in ref: return f'assets/logos/{name}'
    if '/Patterns/' in ref: return f'assets/patterns/{name}'
    if '/06 Videos/' in ref: return f'assets/video/{slug(name)}'
    if 'Current site' in ref: return f'assets/images/site/{slug(name)}'
    kind = 'products' if 'Delivery grey' in ref else 'menu' if 'Portrait' in ref else 'feature'
    return f'assets/images/{kind}/' + re.sub(r'-(delivery-grey|landscape-3x2|portrait-4x5)(?=\.)', '', slug(name))

def encode_video(src, d):
    """Hero videos → 1080p H.264, capped bitrate, moov first (fast start). Cached by source mtime."""
    VIDEO_CACHE.mkdir(exist_ok=True)
    cached = VIDEO_CACHE / f'{int(os.path.getmtime(src))}-{os.path.basename(d)}'
    if not cached.exists():
        subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', src, '-vf', "scale=-2:'min(1080,ih)'",
                        '-c:v', 'libx264', '-preset', 'medium', '-crf', '24', '-maxrate', '3M', '-bufsize', '6M',
                        '-pix_fmt', 'yuv420p', '-c:a', 'aac', '-b:a', '128k', '-movflags', '+faststart', str(cached)], check=True)
    shutil.copy2(cached, d)

def copy_asset(src, d):
    os.makedirs(os.path.dirname(d), exist_ok=True)
    if '/assets/video/' in d:
        return encode_video(src, d)
    if not d.split('/assets/')[1].startswith('images/'):
        return shutil.copy2(src, d)
    im = Image.open(src)
    limit = 800 if ('/products/' in d or '/site/' in d) else 1200 if '/menu/' in d else 2400
    if d.endswith('.png'):   # keep alpha (flavour icons, logos)
        im.thumbnail((limit, limit), Image.LANCZOS); im.save(d, 'PNG', optimize=True)
    else:
        im = im.convert('RGB'); im.thumbnail((limit, limit), Image.LANCZOS); im.save(d, 'JPEG', quality=82, optimize=True, progressive=True)

with tempfile.TemporaryDirectory() as tmp:
    out = pathlib.Path(tmp) / 'afros-homepage-v1'
    out.mkdir()
    done = {}
    for f in TEXT:
        text = (SITE / f).read_text()
        for ref in sorted(set(REF.findall(text))):
            dest = dest_for(ref)
            if dest not in done:
                copy_asset(os.path.normpath(SITE / ref), str(out / dest)); done[dest] = ref
            assert done[dest] == ref, f'name clash: {dest}'
            text = text.replace(f'"{ref}"', f'"{dest}"')
        assert 'Website Assets' not in text, f
        (out / f).write_text(text)
    shutil.copy2(SITE / 'site.js', out / 'site.js')
    shutil.copytree(SITE / 'vendor', out / 'vendor')
    if OUT_ZIP.exists(): OUT_ZIP.unlink()
    with zipfile.ZipFile(OUT_ZIP, 'w', zipfile.ZIP_DEFLATED) as z:
        for p in sorted(out.rglob('*')):
            if p.is_file(): z.write(p, p.relative_to(tmp))
    if OUT_DIR.exists(): shutil.rmtree(OUT_DIR)
    shutil.copytree(out, OUT_DIR)
    shutil.copytree(TRACKER, OUT_DIR / 'tracker')
print(f'{OUT_ZIP} — {OUT_ZIP.stat().st_size / 1e6:.1f} MB, {len(done)} assets · {OUT_DIR}')
