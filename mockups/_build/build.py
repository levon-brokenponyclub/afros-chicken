"""Afro's Chicken 2026 mockup site — page builder.

Writes every inner page of ../homepage-v1/ from the shared partials below, and refreshes the
loader (homepage only) / header / footer partials inside the hand-authored index.html (between <!-- @partial x --> markers).
Shared styles: homepage-v1/site.css · shared behaviour: homepage-v1/site.js.

Run:  python3 mockups/_build/build.py
Content source: afroschicken.co.za (copy, menu, prices, shops) — Dec 2026, updated to the Figma 2026 design
(file XOMQmkaVFIiR0KEDTRBZd9). Gaps are marked PLACEHOLDER.
"""
import html, pathlib, re

SITE = pathlib.Path(__file__).resolve().parent.parent / 'homepage-v1'
A = '../../Website Assets'
LOGO = f'{A}/02 Design System/Afros Design System/assets/Logos'
PHOTO = A + '/03 Images/Product Images/8 Website grey/{}/{} – Website grey.jpg'   # (Grilled|Crispy, product)
LAND = A + '/03 Images/Product Images/5 Landscape (3x2)/{} – Landscape 3x2.jpg'
PORT = A + '/03 Images/Product Images/4 Portrait (4x5)/{} – Portrait 4x5.jpg'
LIVE = A + '/03 Images/Current site (afroschicken.co.za)/{}'
e = lambda s: html.escape(s, quote=True)
FIG = A + '/03 Images/Figma 2026/{}.jpg'  # photos cropped from the Figma 2026 page exports
ARROW = '<svg class="i" viewBox="0 0 24 24"><path d="M5 12h14M13 6l6 6-6 6"/></svg>'

# ───────────────────────── Partials ─────────────────────────
NAV_L = [('menu.html', 'Menu'), ('shops.html', 'Shops'), ('functions.html', 'Functions'), ('franchising.html', 'Franchising')]
NAV_R = [('about.html', 'About'), ('b2b.html', 'B2B'), ('careers.html', 'Careers')]

def partner_icon(name):
    """Mr D / Uber Eats app icons (supplied Dec 2026, _build/icons/). The clip group only repeats the 24×24 bounds, so it is dropped
    to keep ids unique when the icon appears several times on a page."""
    svg = (pathlib.Path(__file__).resolve().parent / 'icons' / f'{name}.svg').read_text()
    paths = ''.join(re.findall(r'<path [^>]*/>', svg))
    return f'<svg class="deliver__logo" viewBox="0 0 24 24" aria-hidden="true" focusable="false">{paths}</svg>'

# Delivery partners (Dec 18 2026: general links; per-shop store URLs still to come, tracker a11/b05)
MRD_URL = 'https://www.mrd.com/'
UBER_URL = 'https://www.ubereats.com/za'
EXT = 'target="_blank" rel="noopener"'

def deliver(extra=''):
    """Delivery partner buttons with the partners' app icons, opening Mr D / Uber Eats in a new tab."""
    return (f'<span class="{('deliver ' + extra).strip()}">'
            f'<a class="deliver__btn" href="{MRD_URL}" {EXT} aria-label="Order on Mr D">{partner_icon("mrd")}Mr D</a>'
            f'<a class="deliver__btn" href="{UBER_URL}" {EXT} aria-label="Order on Uber Eats">{partner_icon("ubereats")}Uber Eats</a></span>')

MBAR_ICONS = {   # phone bottom bar: stroke icons in the svg.i style
    'menu': '<svg class="i" viewBox="0 0 24 24" aria-hidden="true"><path d="M7 3v18M4 3v5a3 3 0 0 0 6 0V3M17 21V3c-2.5 1-4 3.5-4 7v3h4"/></svg>',
    'shops': '<svg class="i" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 21s-7-6.2-7-11a7 7 0 0 1 14 0c0 4.8-7 11-7 11z"/><circle cx="12" cy="10" r="2.5"/></svg>',
    'order': '<svg class="i" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 8h14l-1.2 13H6.2zM9 8V6a3 3 0 0 1 6 0v2"/></svg>',
}

def header(current):
    link = lambda h, t: f'<a href="{h}" class="is-current" aria-current="page">{t}</a>' if h == current else f'<a href="{h}">{t}</a>'
    tab = lambda h, t, icon: (f'<a class="mbar__tab" href="{h}"' + (' aria-current="page"' if h == current else '') + f'>{icon}{t}</a>')
    return f'''<!-- HEADER -->
<header class="header">
  <nav class="nav nav--left">{''.join(link(h, t) for h, t in NAV_L)}</nav>
  <a class="header__badge" href="index.html"><img src="{LOGO}/afros-enclosed-round.svg" alt="Afro's Chicken Shop"></a>
  <nav class="nav nav--right">
    <span class="nav__links">{''.join(link(h, t) for h, t in NAV_R)}</span>
    <a class="btn btn--secondary header__contact" href="contact.html"{' aria-current="page"' if current == 'contact.html' else ''}>Contact</a>
    <button class="header__burger" type="button" aria-expanded="false" aria-controls="mnav" aria-label="Open menu"><span></span><span></span><span></span></button>
  </nav>
</header>
<div class="mnav" id="mnav" inert>
  <nav class="mnav__links" aria-label="Main">{''.join(link(h, t) for h, t in NAV_L + NAV_R + [('contact.html', 'Contact')])}</nav>
  <div class="mnav__order"><p class="label">Order online</p>{deliver('deliver--lg')}</div>
</div>
<nav class="mbar" aria-label="Quick links">
  {tab('menu.html', 'Menu', MBAR_ICONS['menu'])}
  {tab('shops.html', 'Shops', MBAR_ICONS['shops'])}
  <button class="mbar__tab mbar__tab--order" type="button" aria-expanded="false" aria-controls="morder">{MBAR_ICONS['order']}Order</button>
</nav>
<div class="morder" id="morder" inert><p class="label">Order online</p>{deliver('deliver--lg')}</div>'''

# Homepage loader (Figma "Loader / 00–10", logo frames only): colour panels drop in, AFRO'S letters drop in three
# groups (AF · RO · 'S™), panels lift away. Letter SVGs exported from Figma into _build/loader/;
# positions are Figma frame-10 px on a 1920×1080 stage.
LOADER_DIR = pathlib.Path(__file__).resolve().parent / 'loader'
LETTERS = [('a', 354, 412, 1), ('f', 630, 413, 1), ('r', 823, 412, 2), ('o', 1042, 411, 2),
           ('apostrophe', 1272, 392, 3), ('s', 1320, 410, 3), ('t', 1506, 411, 3), ('m', 1528, 411, 3)]

def loader_svg(name, cls):
    svg = (LOADER_DIR / f'{name}.svg').read_text().strip()
    return svg.replace('<svg ', f'<svg class="{cls}" aria-hidden="true" focusable="false" ', 1)

def loader():
    width = lambda n: re.search(r'width="(\d+)"', (LOADER_DIR / f'{n}.svg').read_text())[1]
    letters = ''.join(f'<span class="loader__letter" style="--x:{x};--y:{y};--w:{width(n)};--g:{g}">{loader_svg(n, "loader__glyph")}</span>'
                      for n, x, y, g in LETTERS)
    return f'''<!-- LOADING SCREEN (homepage only, Figma "Loader / 00–10") — styles in index.html, timing in site.js -->
<div class="loader" id="loader" role="status" aria-label="Loading Afro's Chicken">
  <div class="loader__panels" aria-hidden="true">{''.join(f'<i style="--i:{i}"></i>' for i in range(5))}</div>
  <div class="loader__stage">
    <div class="loader__mark" aria-hidden="true">{letters}</div>
  </div>
</div>'''

LOADER = loader()

FOOTER = f'''<!-- FOOTER -->
<footer class="footer">
  <div class="footer__top">
    <div>
      <div class="label">Let's get social</div>
      <div class="footer__social">
        <a href="https://www.facebook.com/AfrosChicken" target="_blank" rel="noopener" aria-label="Afro's on Facebook"><svg viewBox="0 0 24 24"><path class="fill" d="M12 2a10 10 0 0 0-1.6 19.9v-7H7.9V12h2.5V9.8c0-2.5 1.5-3.9 3.8-3.9 1.1 0 2.2.2 2.2.2v2.5h-1.3c-1.2 0-1.6.8-1.6 1.6V12h2.8l-.4 2.9h-2.4v7A10 10 0 0 0 12 2z"/></svg></a>
        <a href="https://www.instagram.com/AfrosChicken/" target="_blank" rel="noopener" aria-label="Afro's on Instagram"><svg viewBox="0 0 24 24"><rect x="3.5" y="3.5" width="17" height="17" rx="5"/><circle cx="12" cy="12" r="4"/><circle class="fill" cx="17.2" cy="6.8" r="1.1"/></svg></a>
      </div>
    </div>
    <div><div class="label">Eat</div><ul><li><a href="menu.html">Menu</a></li><li><a href="shops.html">Shops</a></li><li><a href="functions.html">Functions</a></li><li><a href="b2b.html">B2B</a></li></ul></div>
    <div><div class="label">Afro's</div><ul><li><a href="about.html">About us</a></li><li><a href="franchising.html">Franchising</a></li><li><a href="careers.html">Careers</a></li><li><a href="contact.html">Contact</a></li></ul></div>
    <div><div class="label">Find a shop in <span class="rotator" id="rotator"><span class="is-on">KwaZulu-Natal</span><span>Durban</span><span>Umhlanga</span><span>Hillcrest</span><span>Pretoria</span></span></div><ul><li><em style="font-style:italic">Durban</em></li><li><em style="font-style:italic">Umhlanga &amp; Umdloti</em></li><li><em style="font-style:italic">Hillcrest &amp; Pinetown</em></li></ul>
      <a class="btn btn--quiet footer__shops" href="shops.html">View all shops {ARROW}</a></div>
  </div>
  <div class="footer__mark" data-reveal="up"><img src="{LOGO}/afros-secondary-white.svg" alt=""></div>
  <div class="footer__legal label"><span>© Afro's Chicken Shop 2026. All rights reserved.</span><span class="footer__legal-links"><a href="terms.html">Terms</a> &nbsp;·&nbsp; <a href="privacy.html">Privacy</a> &nbsp;·&nbsp; <a href="paia.html">PAIA</a></span><span class="chip">Lekker by die see</span></div>
</footer>'''

def intro(lines, copy, cta=''):
    t = ''.join(f'<span class="ln"><span style="--i:{i}">{l}</span></span>' for i, l in enumerate(lines))
    return f'''<section class="intro">
  <h1 class="intro__title" data-lines>{t}</h1>
  <div class="intro__copy" data-reveal="up">
    <p class="body">{copy}</p>
    {cta}
  </div>
</section>'''

def lines_h(text_lines, cls='title', tag='h2'):
    t = ''.join(f'<span class="ln"><span style="--i:{i}">{l}</span></span>' for i, l in enumerate(text_lines))
    return f'<{tag} class="{cls}" data-lines>{t}</{tag}>'

def head_block(kicker, title_lines, cls='title'):
    return f'''<header class="block__head">
    <div class="label" data-reveal="up">{kicker}</div>
    {lines_h(title_lines, cls)}
    <div class="dash"></div>
  </header>'''

ORDER_BAND = f'''<section class="order-band">
  {lines_h(['Hungry yet? <em>Order now.</em>'], 'heading')}
  {deliver('deliver--onblack deliver--lg')}
</section>'''

# Spam trap: hidden from people (and screen readers); bots that fill every field get silently dropped by api/send.js
HONEYPOT = '<div class="form__hp" aria-hidden="true"><label for="f-website">Website</label><input id="f-website" name="website" type="text" tabindex="-1" autocomplete="off"></div>'

def form(form_id, fields, button, note=''):
    out = []
    for f in fields:
        kind, name, label = f[0], f[1], f[2]
        full = ' field--full' if kind in ('textarea', 'full') or (len(f) > 3 and f[3] == 'full') else ''
        fid = 'f-' + re.sub(r'[^a-z0-9]+', '-', label.lower()).strip('-')
        req = ' required' if name in ('name', 'email') else ''
        if kind == 'textarea':
            ctl = f'<textarea id="{fid}" name="{name}"></textarea>'
        elif kind == 'select':
            ctl = f'<select id="{fid}" name="{name}">' + ''.join(f'<option>{e(o)}</option>' for o in f[3]) + '</select>'
            full = ''
        else:
            typ = "email" if name == "email" else "tel" if name == "phone" else "file" if name == "cv" else "text"
            extra = ' accept=".pdf,.doc,.docx,application/pdf,application/msword,application/vnd.openxmlformats-officedocument.wordprocessingml.document"' if typ == 'file' else ''
            ctl = f'<input id="{fid}" name="{name}" type="{typ}"{req}{extra}>'
        out.append(f'<div class="field{full}"><label for="{fid}">{label}</label>{ctl}</div>')
    return f'''<form class="form" data-form="{form_id}" action="/api/send" method="post">
    {''.join(out)}{HONEYPOT}
    <div class="form__foot"><span class="form__note" role="status">{note}</span><button class="btn btn--primary" type="submit">{ARROW}{button}</button></div>
    <div class="form__done" tabindex="-1" data-form-done>Lekker — we've got it. We'll be in touch soon.</div>
  </form>'''

def page(slug, title, main, css='', js='', current=None):
    doc = f'''<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>{title} | Afro's Chicken Shop</title>
<link rel="icon" type="image/svg+xml" href="{LOGO}/afros-enclosed-round.svg">
<link rel="stylesheet" href="site.css">
<!-- Vercel Web Analytics + Speed Insights (served by Vercel; both switched on in the project dashboard) -->
<script>
  window.va = window.va || function () {{ (window.vaq = window.vaq || []).push(arguments); }};
  window.si = window.si || function () {{ (window.siq = window.siq || []).push(arguments); }};
</script>
<script defer src="/_vercel/insights/script.js"></script>
<script defer src="/_vercel/speed-insights/script.js"></script>
<style>{css}
</style>
</head>
<body>

{header(current or slug)}

<main>
{main}
</main>

{FOOTER}

<script src="vendor/lenis.min.js"></script>
<script src="site.js"></script>
{('<script>' + js + '</script>') if js else ''}
</body>
</html>
'''
    (SITE / slug).write_text(doc)
    print('wrote', slug, len(doc))

def store_field():
    """Homepage feedback form: store picker, grouped by region, built from SHOPS."""
    groups = ''.join(f'<optgroup label="{r}">' + ''.join(f'<option>{e(n)}</option>' for n, a, *_ in SHOPS if region_of(a) == r) + '</optgroup>'
                     for r in REGIONS)
    return (f'<div class="field field--full"><label for="f-fb-store">Store</label><select id="f-fb-store" name="store">'
            f'<option value="" selected disabled>Choose a store</option>{groups}<option>I\'d prefer not to say</option></select></div>')

def refresh_index():
    p = SITE / 'index.html'
    s = p.read_text()
    for name, body in (('loader', LOADER), ('header', header('index.html')), ('footer', FOOTER), ('stores', store_field())):
        s, n = re.subn(rf'(<!-- @partial {name} -->\n).*?(<!-- /@partial -->)', lambda m: m.group(1) + body + '\n' + m.group(2), s, flags=re.S)
        assert n == 1, name
    p.write_text(s)
    print('refreshed index.html partials')

# ───────────────────────── Menu ("20261218 Afros - full menu - NEW.xlsx") ─────────────────────────
# (id, name, note, grilled-or-crispy, thumb, items). Item: (name, price, photo, description, sticker).
# Photos are the "8 Website grey" set: Grilled/<name>, and Crispy/Crispy <name> where a crispy shot exists.
# Closest-photo stand-ins (no shot supplied) are marked STAND-IN.
MENU = [
  ('breakfast', 'Breakfast', '', False, 'Bacon & Egg Roll', [
    ('Bacon & egg roll', 'R39', 'Bacon & Egg Roll', '', ''),
    ('Regmaaker', 'R85', 'Regmaaker', 'Fried egg, bacon, strips, livers, chips & toasted roll – choose a sauce', ''),
    ('Babalas wrap', 'R75', 'Babalas Wrap', '2 eggs, 3 rashers streaky bacon, cheese & chips', ''),
  ]),
  ('flamed', 'Flame grilled', "Marinated, then flame grilled – add your favourite Afro's sauce. Only available at selected shops.", False, 'Half Chicken & Chips', [
    ("Afro's chicken meal", 'R169', 'Full Chicken Meal', 'With large chips & 4 rolls', ''),
    ('Family meal', 'R199', 'Family Meal', 'With chips, coleslaw, 4 rolls & 1.5L', ''),
    ('Full chicken paella', 'R159', 'Full Chicken Paella', '', ''),
    ('Full chicken', 'R145', 'Full Chicken', 'No side', ''),
    ('1/2 chicken & chips', 'R89', 'Half Chicken & Chips', '', ''),
    ('1/2 chicken paella', 'R89', 'Half Chicken Paella', '', ''),
    ('1/2 chicken meal', 'R110', 'Half Meal - Chips, Roll & Buddy', 'Chips, roll & buddy', ''),
    ('1/4 chicken & chips', 'R55', 'Quarter Chicken & Chips', '', ''),
    ('1/4 chicken paella', 'R55', 'Quarter Chicken Paella', '', ''),
    ('1/4 chicken meal', 'R79', 'Quarter Meal', 'Chips, roll & buddy', ''),
  ]),
  ('strips', 'Strips', 'Add bacon or avo', True, 'Strips & Side (Large)', [
    ('Strips & chips – regular', 'R59', 'Strips & Side (Regular)', '', ''),
    ('Strips & chips – large', 'R79', 'Strips & Side (Large)', '', ''),
    ('Strips paella', 'R79', 'Strips Paella', '', ''),
  ]),
  ('burgers', 'Burgers', '', True, 'Burger & Chips', [
    ('Grilled chicken burger', 'R65', 'Burger', 'With tomato & lettuce', ''),
    ('Panko crispy burger', 'R65', 'Crispy Burger', 'With coleslaw', ''),
    ('Burger & chips', 'R79', 'Burger & Chips', '', ''),
    ('Cheese burger & chips', 'R91', 'Cheese Burger', '', ''),
    ('Bacon burger & chips', 'R97', 'Bacon Burger', '', ''),
    ('Bacon & avo burger & chips', 'R115', 'Bacon & Avo Burger', '', ''),
    ('Monster burger meal', 'R139', 'Monster Burger Meal', '2 fillets, cheese, bacon, chips & buddy', ''),
    ('Double up burger', 'R79', 'Double Up Burger Combo', '2 × burgers', ''),
  ]),
  ('wraps', 'Wraps', '', True, 'Wrap & Chips', [
    ('Classic wrap – coleslaw', 'R65', 'Classic Wrap', 'With chicken & coleslaw', ''),
    ('Classic wrap – salad', 'R65', 'Classic Wrap with Salad', 'With chicken & salad', ''),
    ('Wrap & chips', 'R79', 'Wrap & Chips', '', ''),
    ('Avo wrap & chips', 'R97', 'Avo Wrap & Chips', '', ''),
    ('Bacon wrap & chips', 'R97', 'Bacon Wrap & Chips', '', ''),
    ('Avo & bacon wrap & chips', 'R115', 'Avo & Bacon Wrap & Chips', '', ''),
    ('Hunga wrap', 'R68', 'Hunga Wrap', 'Crispy strips, coleslaw & chips – all in one', ''),
    ('Babalas wrap', 'R75', 'Babalas Wrap', '2 eggs, 3 rashers streaky bacon, cheese & chips', ''),
  ]),
  ('salads', 'Salads', "Garden salad with Afro's dressing", True, 'Chicken Salad', [
    ('Classic chicken salad', 'R79', 'Chicken Salad', '', ''),
    ('Chicken & avo salad', 'R97', 'Chicken & Avo Salad', '', ''),
  ]),
  ('pops', "Afro's pops", 'Panko crusted deliciousness', False, 'Pops (Large)', [
    ('Large with chips', 'R79', 'Pops (Large)', '', ''),
    ('Snack portion', 'R48', 'Pops (Snack)', '', ''),
  ]),
  ('schnitzel', 'Schnitzel', 'With chips and/or coleslaw & your choice of dressing', False, 'Single Schnitzel & Side', [
    ('Double', 'R95', 'Double Schnitzel & Side', '', ''),
    ('Single', 'R79', 'Single Schnitzel & Side', '', ''),
  ]),
  ('quick-bites', 'Quick bites', '', False, 'Loaded Chips', [
    ('Livers & toasted roll', 'R55', 'Livers & Roll', 'Choose your sauce flavour', ''),
    ('Livers on savoury rice', 'R59', 'Livers Paella', '', ''),
    ('Pulled chicken sandwich', 'R39', 'Pulled Chicken Sandwich', "With Afro's dressing", ''),
    ('Loaded chips', 'R49', 'Loaded Chips', "With crispy bacon & Afro's dressing – large sharing portion", ''),
  ]),
]
FIXED = {'Hunga wrap', 'Babalas wrap', 'Grilled chicken burger', 'Panko crispy burger'}   # one way only: no grilled/crispy switch
FLAVOURS = [('Lemony', 'afros_flavour_icons_lemony.png'), ('50/50', 'afros_flavour_icons-50-50.png'), ('Chilli', 'afros_flavour_icons_chilli.png'),
            ('Sweet chilli', 'afros_flavour_icons_sweet_chilli.png'), ('BBQ', 'afros_flavour_icons_bbq.png')]
EXTRAS = [('Avo', 'R18'), ('Bacon', 'R18'), ('Cheese', 'R12')]
SAUCED = {'flamed', 'pops'}   # live menu: "Add your favourite Afro's sauce"
def photo(key):
    """Website grey product shot; 'Crispy …' keys live in the Crispy folder. Asserts the file exists."""
    path = PHOTO.format('Crispy' if key.startswith('Crispy ') else 'Grilled', key)
    assert (SITE / path).exists(), key
    return path
def crispy_of(key):
    path = PHOTO.format('Crispy', 'Crispy ' + key)
    return path if (SITE / path).exists() else ''
slugify = lambda s: re.sub(r'[^a-z0-9]+', '-', s.lower().replace('&', 'and').replace('1/2', 'half').replace('1/4', 'quarter')).strip('-')

def build_menu():
    cats = '\n'.join(f'      <a class="cat" href="#{cid}" data-cat="{cid}"><img src="{photo(thumb)}" alt=""><span>{e(name)}</span></a>'
                     for cid, name, _, _, thumb, _ in MENU)
    flavours = ''.join(f'<li><img src="{LIVE.format(f)}" alt=""><span>{n}</span></li>' for n, f in FLAVOURS)
    secs = []
    for n, (cid, name, note, choice, _, items) in enumerate(MENU):
        cards = '\n'.join(f'''      <a class="prod" href="#{cid}--{slugify(pn)}" data-product data-cat="{e(name)}" data-choice="{int(choice and pn not in FIXED)}" data-sauce="{int(cid in SAUCED)}"
         data-desc="{e(desc)}"{f' data-crispy="{crispy_of(img)}"' if choice and pn not in FIXED and crispy_of(img) else ''} data-price="{price}" data-tag="{tag}" data-reveal="up" style="--d:{(i % 4) * 90}ms">
        <span class="prod__media"><img src="{photo(img)}" alt="{e(pn)}" loading="lazy">{f'<span class="sticker">{tag}</span>' if tag else ''}</span>
        <span class="prod__name"><span>{e(pn)}</span></span>
        {f'<span class="prod__desc">{e(desc)}</span>' if desc else ''}
        <span class="prod__meta">{price}</span>
      </a>''' for i, (pn, price, img, desc, tag) in enumerate(items))
        kicker = '\n    <div class="label" data-reveal="up">Discover the Afro\'s menu</div>' if n == 0 else ''
        chip = '<span class="choice-chip"><b>Grilled</b> or <b>crispy panko</b> — your call</span>' if choice else ''
        sub = f'<p class="cat-sec__note" data-reveal="up">{e(note)}</p>' if note else ''
        extras = ''
        if cid == 'strips':   # flavours + extras cards sit under Strips (Dec 18 change list)
            extras = f'''
  <div class="sauces" data-reveal="up">
    <div><div class="label">Choose your Afro's flavour</div><ul class="flavours">{flavours}</ul></div>
    <div><div class="label">Add some more</div><ul class="extras">{''.join(f'<li>{x}<span>{p}</span></li>' for x, p in EXTRAS)}</ul></div>
  </div>'''
        secs.append(f'''<section class="cat-sec" id="{cid}" data-sec>
  <header class="cat-sec__head">{kicker}
    <h2 class="cat-sec__title" data-lines><span class="ln"><span style="--i:0">{e(name)}</span></span></h2>
    <div class="dash"></div>
    {chip}{sub}
  </header>
  <div class="grid">
{cards}
  </div>{extras}
</section>''')

    css = MENU_CSS
    main = f'''{intro(['Our', 'menu'], 'Simple menu, big flavour. Flame-grilled chicken, hand-cut chips and coleslaw made fresh in-store every day.', deliver())}

<!-- CATEGORY STRIP — sticky under the header; scroll-spy marks the current category -->
<nav class="cats" aria-label="Menu categories" data-sticky-bar>
  <button class="cats__arrow cats__arrow--prev" aria-label="Previous categories">{ARROW}</button>
  <div class="cats__track">
{cats}
  </div>
  <button class="cats__arrow cats__arrow--next" aria-label="Next categories">{ARROW}</button>
</nav>

{chr(10).join(secs)}

<section class="menu-notes" aria-label="Menu notes">
  <p><strong>Availability and prices vary by shop.</strong> Some items are only available at selected Afro's shops, and regional pricing applies.</p>
  <p>At our Halal shops, bacon is replaced with macon.</p>
</section>

{DRAWER.format(flavours=flavours, mrd=partner_icon("mrd"), uber=partner_icon("ubereats"), MRD_URL=MRD_URL, UBER_URL=UBER_URL, EXT=EXT)}

{ORDER_BAND}'''
    page('menu.html', 'Menu', main, css, MENU_JS)

MENU_CSS = r'''
  /* Menu (after burritomadre.rs/en/menu): sticky category strip, giant centred heading per category, 4-up grid */
  .cats { position: sticky; top: var(--below-badge); z-index: 40; background: var(--white); border-bottom: 2px solid var(--black);
          display: flex; align-items: center; gap: var(--space-3); padding: 0 var(--gutter); }
  .is-static .cats { position: relative; top: 0; }
  .cats__arrow { all: unset; flex: none; width: 40px; height: 40px; background: var(--black); color: var(--yellow); display: grid; place-items: center; cursor: pointer; transition: opacity .3s var(--ease); border-radius: var(--radius); }
  .cats__arrow[disabled] { opacity: .2; cursor: default; }
  .cats.fits .cats__arrow { visibility: hidden; }
  .cats__arrow--prev svg { transform: scaleX(-1); }
  .cats__track { flex: 1; display: flex; justify-content: space-between; gap: var(--space-5); overflow-x: auto; scrollbar-width: none; scroll-behavior: smooth; }
  .cats__track::-webkit-scrollbar { display: none; }
  .cat { position: relative; flex: none; display: grid; justify-items: center; gap: 10px; padding: 14px var(--space-2); font-weight: 700; font-size: 13px;
         letter-spacing: .1em; white-space: nowrap; color: var(--ink-muted); transition: color .3s var(--ease); }
  .cat img { width: 76px; height: 76px; object-fit: cover; border: 0 solid var(--yellow); border-radius: 50%;
             transition: transform .45s var(--ease), border-width .3s var(--ease); }
  .cat:hover, .cat.is-active { color: var(--black); }
  .cat:hover img { transform: translateY(-4px) rotate(-4deg); }
  .cat.is-active img { border-width: 5px; outline: 2px solid var(--black); }   /* current category: yellow ring, black edge */

  .cat-sec { padding: var(--space-8) var(--gutter) var(--space-7); }
  .cat-sec + .cat-sec { padding-top: var(--space-6); }
  .cat-sec__head { display: grid; justify-items: center; text-align: center; margin-bottom: var(--space-7); }
  .cat-sec__head .label { margin-bottom: var(--space-4); }
  .cat-sec__title { font-weight: 900; font-size: 104px; line-height: .9; letter-spacing: .02em; }
  .cat-sec__head .dash { margin: var(--space-4) auto 0; }
  .cat-sec__note { margin-top: var(--space-4); font-weight: 700; font-size: 15px; letter-spacing: .12em; color: var(--ink-muted); max-width: 640px; }
  /* Live menu offers grilled or crispy panko on strips, burgers, wraps & salads — chosen in the product drawer */
  .choice-chip { margin-top: var(--space-4); display: inline-block; background: var(--black); color: var(--white); padding: 10px var(--space-4);
                 font-weight: 700; font-size: 13px; letter-spacing: .14em; }
  .choice-chip b { color: var(--yellow); font-weight: 900; }

  .grid { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); column-gap: var(--space-6); row-gap: var(--space-7); }
  .prod { display: grid; justify-items: center; align-content: start; text-align: center; gap: var(--space-2); cursor: pointer; }
  .prod__media { position: relative; display: block; width: 100%; aspect-ratio: 1; overflow: hidden; background: var(--product-grey); margin-bottom: var(--space-2); border-radius: var(--radius); }
  .prod__media img { width: 100%; height: 100%; object-fit: cover; transition: transform .8s var(--ease); }
  .prod:hover .prod__media img { transform: scale(1.06) rotate(-1.5deg); }
  .prod__name { text-wrap: balance; font-weight: 900; font-size: 20px; line-height: 1.1; letter-spacing: .04em; margin-top: var(--space-2); }
  .prod__name span { background: linear-gradient(var(--yellow), var(--yellow)) left 62% / 0% 55% no-repeat; padding: 0 4px; transition: background-size .45s var(--ease); }
  .prod:hover .prod__name span { background-size: 100% 55%; }
  .prod__desc { text-transform: none; font-size: 15px; line-height: 1.35; color: var(--ink-muted); max-width: 30ch; }
  .prod__meta { font-weight: 900; font-size: 18px; letter-spacing: .08em; }
  .sticker { position: absolute; top: 16px; right: 16px; width: 92px; height: 92px; border-radius: 50%; background: var(--yellow); color: var(--black);
             border: 2px solid var(--black); display: grid; place-items: center; text-align: center; font-weight: 900; font-size: 20px; line-height: .95;
             letter-spacing: .04em; transform: rotate(12deg); }
  .js .is-in .sticker { animation: bounce 1s var(--ease) .5s both; }
  @keyframes bounce { 0%, 20%, 53%, 100% { transform: rotate(12deg) translateY(0); } 40%, 43% { transform: rotate(12deg) translateY(-24px); }
                      70% { transform: rotate(12deg) translateY(-12px); } 90% { transform: rotate(12deg) translateY(-4px); } }

  /* Flavours + extras (live menu "Choose your Afro's flavour" / "Add some more") */
  .sauces { margin-top: var(--space-7); display: grid; grid-template-columns: 2fr 1fr; gap: var(--space-5); }
  .sauces > div { padding: var(--space-6); background: var(--black); color: var(--white); border-radius: 12px; }
  .sauces .label { margin-bottom: var(--space-4); color: var(--white); }
  .flavours { list-style: none; display: flex; gap: var(--space-4); }
  .flavours li { display: grid; justify-items: center; gap: var(--space-2); font-weight: 700; font-size: 12px; letter-spacing: .12em; }
  .flavours img { width: 96px; height: 96px; transition: transform .45s cubic-bezier(.34, 1.8, .64, 1); }
  .flavours li:hover img { transform: rotate(-10deg) scale(1.08); }
  .extras { list-style: none; }
  .extras li { display: flex; justify-content: space-between; padding: 14px 0; border-top: 2px solid var(--white); font-weight: 900; font-size: 20px; letter-spacing: .06em; }
  .extras li:last-child { border-bottom: 2px solid var(--white); }
  .menu-notes { background: var(--yellow); color: var(--black); text-align: center; text-transform: none; padding: var(--space-5) var(--gutter); margin-top: var(--space-7); }
  .menu-notes p { font-size: 16px; line-height: 1.5; max-width: 70ch; margin: 0 auto; }
  .menu-notes p + p { margin-top: var(--space-2); }

  /* Product drawer (content order after burritomadre.rs product pages) — slides in from the right, URL hash per product */
  .drawer { position: fixed; inset: 0; z-index: 90; visibility: hidden; transition: visibility 0s linear .6s; }
  .drawer.is-open { visibility: visible; transition: none; }
  .drawer__scrim { position: absolute; inset: 0; background: rgba(0,0,0,.55); opacity: 0; transition: opacity .5s var(--ease); cursor: pointer; }
  .drawer.is-open .drawer__scrim { opacity: 1; }
  .drawer__panel { position: absolute; top: 0; right: 0; bottom: 0; width: 600px; background: var(--white); display: flex; flex-direction: column;
                   transform: translateX(100%); transition: transform .6s var(--ease); }
  .drawer.is-open .drawer__panel { transform: none; }
  .drawer__bar { flex: none; height: 80px; display: flex; align-items: center; justify-content: space-between; padding: 0 var(--space-6); background: var(--yellow); border-bottom: 2px solid var(--black); }
  .drawer__crumb { font-weight: 700; font-size: 13px; letter-spacing: .12em; display: flex; gap: var(--space-2); align-items: center; white-space: nowrap; overflow: hidden; }
  .drawer__crumb span:last-child { overflow: hidden; text-overflow: ellipsis; }
  .drawer__close { all: unset; flex: none; width: 48px; height: 48px; background: var(--black); color: var(--yellow); display: grid; place-items: center; cursor: pointer; transition: transform .35s var(--ease); }
  .drawer__close:hover { transform: rotate(90deg); }
  .drawer__tools { flex: none; display: flex; gap: var(--space-2); }
  .drawer__step { flex: none; width: 48px; height: 48px; background: var(--black); color: var(--yellow); display: grid; place-items: center; cursor: pointer; }
  .drawer__step svg { transition: transform .35s var(--ease); }
  #drawerPrev:hover svg { transform: translateX(-4px); }
  #drawerNext:hover svg { transform: translateX(4px); }
  .drawer__close:focus-visible, .drawer__step:focus-visible, .drawer__nav a:focus-visible, .seg button:focus-visible { outline: 3px solid var(--black); outline-offset: 3px; }
  .drawer__body { flex: 1; overflow-y: auto; overscroll-behavior: contain; padding: var(--space-5) var(--space-6) var(--space-6); }
  .drawer__content { transition: opacity .3s var(--ease), transform .3s var(--ease); }
  .drawer__content.is-swap { opacity: 0; transform: translateX(24px); }
  .drawer__media { position: relative; aspect-ratio: 16 / 10; overflow: hidden; background: var(--product-grey); }
  .drawer__media img { width: 100%; height: 100%; object-fit: cover; transform: scale(1.12); transition: transform 1.1s var(--ease); }
  .drawer.is-open .drawer__media img { transform: none; }
  .drawer__media .sticker { top: 20px; right: 20px; width: 96px; height: 96px; }
  .drawer__cat { margin-top: var(--space-5); }
  .drawer__name { font-weight: 900; font-size: 48px; line-height: .92; letter-spacing: .02em; margin-top: var(--space-3); text-wrap: balance; }
  .drawer .dash { width: var(--dash-w); margin: var(--space-3) 0; }
  .drawer__desc { text-transform: none; font-size: 18px; line-height: 1.5; color: var(--ink-muted); max-width: 46ch; }
  .drawer__opt { margin-top: var(--space-4); display: grid; gap: var(--space-2); }
  .seg { display: inline-flex; border: 2px solid var(--black); justify-self: start; }
  .seg button { all: unset; cursor: pointer; height: 44px; padding: 0 var(--space-4); font-weight: 700; font-size: 13px; letter-spacing: .14em; transition: background-color .3s var(--ease), color .3s var(--ease); }
  .seg button + button { border-left: 2px solid var(--black); }
  .seg button:hover { background: var(--yellow); }
  .seg button[aria-pressed="true"] { background: var(--black); color: var(--yellow); }
  .drawer .flavours { gap: var(--space-2); }
  .drawer .flavours li { all: unset; }
  .drawer .flavours button { all: unset; cursor: pointer; display: grid; justify-items: center; gap: 4px; font-weight: 700; font-size: 10px; letter-spacing: .1em; padding: 4px; border: 2px solid transparent; }
  .drawer .flavours button img { width: 64px; height: 64px; }
  .drawer .flavours button[aria-pressed="true"] { border-color: var(--black); }
  .drawer__buy { display: flex; align-items: center; gap: var(--space-3); margin-top: var(--space-4); padding-top: var(--space-4); border-top: 1px solid var(--black); }
  .drawer__price { font-weight: 900; font-size: 32px; letter-spacing: .04em; }
  .drawer__nav { flex: none; display: grid; grid-template-columns: 1fr 1fr; border-top: 2px solid var(--black); }
  .drawer__nav a { display: flex; align-items: center; gap: var(--space-3); padding: var(--space-4) var(--space-6); transition: background-color .3s var(--ease); }
  .drawer__nav a + a { border-left: 2px solid var(--black); }
  .drawer__nav a:hover { background: var(--yellow); }
  .drawer__nav a > span { display: grid; gap: 6px; }
  .drawer__nav .deliver__logo { width: 40px; height: 40px; flex: none; border-radius: var(--radius); }
  .drawer__nav .label { color: var(--ink-muted); }
  .drawer__nav a:hover .label { color: var(--black); }
  .drawer__nav strong { font-weight: 900; font-size: 18px; letter-spacing: .06em; text-transform: uppercase; }
  .is-static .drawer__panel, .is-static .drawer__scrim, .is-static .drawer__media img { transition: none; }
  @media (prefers-reduced-motion: reduce) { .cats__track { scroll-behavior: auto; } }
  @media (max-width: 1100px) {
    .grid { grid-template-columns: repeat(2, minmax(0, 1fr)); column-gap: var(--space-4); row-gap: var(--space-6); }
    .cat-sec { padding: 72px var(--gutter) var(--space-6); }
    .cat-sec__title { font-size: 72px; }
    .sauces { grid-template-columns: 1fr; }
    .flavours { flex-wrap: wrap; }
  }
  @media (max-width: 760px) {
    .cats { gap: 0; }
    .cats__arrow { display: none; }   /* swipe the strip on touch */
    .cats__track { gap: var(--space-3); }
    .cat { padding: 10px 4px; font-size: 11px; gap: 6px; }
    .cat img { width: 56px; height: 56px; }
    .cat-sec { padding: 56px var(--gutter) var(--space-5); }
    .cat-sec__head { margin-bottom: var(--space-5); }
    .cat-sec__title { font-size: 48px; }
    .cat-sec__note { font-size: 13px; }
    .grid { column-gap: var(--space-3); row-gap: var(--space-5); }
    .prod__name { font-size: 16px; }
    .prod__desc { font-size: 13px; }
    .prod__meta { font-size: 15px; }
    .sticker { top: 8px; right: 8px; width: 60px; height: 60px; font-size: 13px; }
    .sauces { margin-top: var(--space-6); }
    .sauces > div { padding: var(--space-4); }
    .flavours { gap: var(--space-3); }
    .flavours img { width: 64px; height: 64px; }
    .extras li { font-size: 17px; }
    .drawer__panel { width: 100%; }
    .drawer__bar { height: 64px; padding: 0 var(--gutter); }
    .drawer__body { padding: var(--space-4) var(--gutter) var(--space-5); }
    .drawer__name { font-size: 34px; }
    .drawer__desc { font-size: 16px; }
    .drawer__media .sticker { top: 12px; right: 12px; width: 68px; height: 68px; }
    .drawer .flavours button img { width: 52px; height: 52px; }
    .drawer__price { font-size: 26px; }
    .drawer__nav a { padding: var(--space-3) var(--gutter); }
    .drawer__nav strong { font-size: 14px; }
    .drawer__nav a { gap: var(--space-2); }
    .drawer__nav .deliver__logo { width: 32px; height: 32px; }
    .drawer__nav .label { font-size: 10px; letter-spacing: .06em; white-space: nowrap; }
    .drawer__step, .drawer__close { width: 40px; height: 40px; }
  }
'''

DRAWER = '''<!-- PRODUCT DRAWER — filled from the clicked card's data attributes -->
<div class="drawer" id="drawer" aria-hidden="true">
  <div class="drawer__scrim" data-close></div>
  <aside class="drawer__panel" role="dialog" aria-modal="true" aria-labelledby="drawerName" data-lenis-prevent>
    <div class="drawer__bar">
      <nav class="drawer__crumb label" aria-label="Breadcrumb"><span>Menu</span><span aria-hidden="true">→</span><span id="drawerCrumb"></span></nav>
      <div class="drawer__tools">
        <a class="drawer__step" id="drawerPrev"><svg class="i" viewBox="0 0 24 24"><path d="M15 6l-6 6 6 6"/></svg></a>
        <a class="drawer__step" id="drawerNext"><svg class="i" viewBox="0 0 24 24"><path d="M9 6l6 6-6 6"/></svg></a>
        <button class="drawer__close" data-close aria-label="Close"><svg class="i" viewBox="0 0 24 24"><path d="M6 6l12 12M18 6L6 18"/></svg></button>
      </div>
    </div>
    <div class="drawer__body">
      <div class="drawer__content" id="drawerContent">
        <div class="drawer__media"><img id="drawerImg" alt=""><span class="sticker" id="drawerTag" hidden></span></div>
        <div class="drawer__cat label" id="drawerCat"></div>
        <h2 class="drawer__name" id="drawerName"></h2>
        <div class="dash"></div>
        <p class="drawer__desc" id="drawerDesc"></p>
        <div class="drawer__opt" id="drawerChoice"><span class="label">Grilled or crispy panko</span>
          <div class="seg" role="group" aria-label="Grilled or crispy"><button aria-pressed="true">Grilled</button><button aria-pressed="false">Crispy panko</button></div></div>
        <div class="drawer__opt" id="drawerSauce"><span class="label">Your Afro's flavour</span><ul class="flavours">{flavours}</ul></div>
        <div class="drawer__buy"><span class="drawer__price" id="drawerPrice"></span></div>
      </div>
    </div>
    <nav class="drawer__nav" aria-label="Order this product">
      <a href="{MRD_URL}" {EXT} aria-label="Order now on Mr D">{mrd}<span><span class="label">Order now on</span><strong>Mr D</strong></span></a>
      <a href="{UBER_URL}" {EXT} aria-label="Order now on Uber Eats">{uber}<span><span class="label">Order now on</span><strong>Uber Eats</strong></span></a>
    </nav>
  </aside>
</div>'''

MENU_JS = r'''
// Menu page: category strip + scroll-spy, product drawer (hash per product, Prev/Next arrows, grilled/crispy + flavour pickers, order bar)
(() => {
  const { isStatic } = window.afros;
  const root = document.documentElement;
  const cats = document.querySelector('.cats'), track = cats.querySelector('.cats__track');
  const links = [...track.querySelectorAll('[data-cat]')];
  const secs = [...document.querySelectorAll('[data-sec]')];
  window.afros.scrollOffset = () => -(parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--below-badge')) + cats.offsetHeight + 8);   // stuck header's hanging badge + category strip

  // Product drawer
  const drawer = document.getElementById('drawer'), $ = (id) => document.getElementById(id);
  const cards = [...document.querySelectorAll('[data-product]')];
  const slugOf = (a) => a.getAttribute('href').slice(1), nameOf = (c) => c.querySelector('.prod__name').textContent;
  let idx = -1, lastFocus = null, pushed = false, grilledSrc = '', crispySrc = '';
  // Flavour icons become toggle buttons inside the drawer
  $('drawerSauce').querySelectorAll('.flavours li').forEach((li, i) => {
    li.innerHTML = `<button aria-pressed="${i === 0}">${li.innerHTML}</button>`;
  });
  drawer.querySelectorAll('.seg, .flavours').forEach((g) => g.addEventListener('click', (ev) => {
    const b = ev.target.closest('button'); if (!b) return;
    g.querySelectorAll('button').forEach((x) => x.setAttribute('aria-pressed', String(x === b)));
    if (g.closest('#drawerChoice') && crispySrc) $('drawerImg').src = b === g.firstElementChild ? grilledSrc : crispySrc;   // crispy shot where one exists
  }));
  const fill = (i) => {
    const c = cards[i], img = c.querySelector('img'), name = nameOf(c), d = c.dataset;
    grilledSrc = img.currentSrc || img.src; crispySrc = d.crispy || '';
    $('drawerImg').src = grilledSrc; $('drawerImg').alt = name;
    $('drawerChoice').querySelectorAll('button').forEach((x, j) => x.setAttribute('aria-pressed', String(j === 0)));   // every product opens on Grilled
    $('drawerCrumb').textContent = name; $('drawerName').textContent = name; $('drawerCat').textContent = d.cat;
    $('drawerDesc').textContent = d.desc; $('drawerDesc').hidden = !d.desc;
    $('drawerTag').hidden = !d.tag; $('drawerTag').textContent = d.tag; $('drawerPrice').textContent = d.price;
    $('drawerChoice').hidden = d.choice !== '1'; $('drawerSauce').hidden = d.sauce !== '1';
    const p = cards[(i - 1 + cards.length) % cards.length], n = cards[(i + 1) % cards.length];
    [[$('drawerPrev'), p, 'Previous'], [$('drawerNext'), n, 'Next']].forEach(([a, c, dir]) => {
      a.href = '#' + slugOf(c); a.title = `${dir}: ${nameOf(c)}`; a.setAttribute('aria-label', a.title);
    });
    drawer.querySelector('.drawer__body').scrollTop = 0;
    idx = i;
  };
  const show = (i, swap) => {
    if (swap && idx !== -1) {   // Prev/Next: cross-fade the content instead of re-opening
      const box = $('drawerContent'); box.classList.add('is-swap');
      setTimeout(() => { fill(i); box.classList.remove('is-swap'); }, 300);
      return;
    }
    fill(i);
    lastFocus = document.activeElement;
    drawer.classList.add('is-open'); drawer.setAttribute('aria-hidden', 'false');
    root.classList.add('is-locked'); window.afros.lenis?.stop(); root.style.overflow = 'hidden';
    if (!isStatic) setTimeout(() => drawer.querySelector('.drawer__close').focus({ preventScroll: true }), 50);
  };
  const hide = () => {
    if (idx === -1) return;
    idx = -1;
    drawer.classList.remove('is-open'); drawer.setAttribute('aria-hidden', 'true');
    root.classList.remove('is-locked'); root.style.overflow = ''; window.afros.lenis?.start();
    lastFocus?.focus({ preventScroll: true });
  };
  const fromHash = () => {
    const i = cards.findIndex((c) => slugOf(c) === location.hash.slice(1));
    if (i === -1) { pushed = false; hide(); } else show(i, drawer.classList.contains('is-open'));   // Back closed it: next open pushes afresh
  };
  const go = (slug) => {   // one history entry per opening; Prev/Next replace it
    if (pushed) history.replaceState(null, '', '#' + slug); else { history.pushState(null, '', '#' + slug); pushed = true; }
    fromHash();
  };
  const close = () => {
    if (pushed) { pushed = false; history.back(); }
    else { history.replaceState(null, '', location.pathname + location.search); hide(); }
  };
  document.addEventListener('click', (ev) => {
    const card = ev.target.closest('[data-product], #drawerPrev, #drawerNext');
    if (card) { ev.preventDefault(); ev.stopImmediatePropagation(); go(card.getAttribute('href').slice(1)); return; }
    if (ev.target.closest('[data-close]')) close();
  }, true);
  addEventListener('popstate', fromHash);
  addEventListener('keydown', (ev) => {
    if (idx === -1) return;
    if (ev.key === 'Escape') close();
    if (ev.key === 'Tab') {   // keep focus inside the drawer
      const f = [...drawer.querySelectorAll('button, a[href]')].filter((el) => el.offsetParent);
      const first = f[0], last = f[f.length - 1];
      if (ev.shiftKey && document.activeElement === first) { ev.preventDefault(); last.focus(); }
      else if (!ev.shiftKey && document.activeElement === last) { ev.preventDefault(); first.focus(); }
    }
  });
  if (location.hash) (isStatic ? Promise.resolve() : window.afrosLoaderDone).then(() => {   // deep links: menu.html#flamed--half-chicken-meal (drawer) or menu.html#flamed (homepage category cards)
    const sec = document.getElementById(location.hash.slice(1));
    if (!sec?.classList.contains('cat-sec')) return fromHash();
    const top = sec.getBoundingClientRect().top + scrollY + window.afros.scrollOffset();
    if (window.afros.lenis) window.afros.lenis.scrollTo(top, { immediate: true }); else scrollTo(0, top);
  });
  if (isStatic) return;

  // Category strip arrows — page the strip; hidden when everything fits
  const prev = cats.querySelector('.cats__arrow--prev'), next = cats.querySelector('.cats__arrow--next');
  const arrows = () => {
    const max = track.scrollWidth - track.clientWidth;
    prev.disabled = track.scrollLeft <= 2; next.disabled = track.scrollLeft >= max - 2;
    cats.classList.toggle('fits', max <= 2);
  };
  prev.addEventListener('click', () => track.scrollBy({ left: -track.clientWidth * .6 }));
  next.addEventListener('click', () => track.scrollBy({ left: track.clientWidth * .6 }));
  track.addEventListener('scroll', arrows, { passive: true });
  addEventListener('resize', arrows); arrows();

  // Scroll-spy: highlight the category being read and keep it in view in the strip
  let current = null;
  window.afros.onScroll(() => {
    const line = -window.afros.scrollOffset() + innerHeight * .2;
    let id = secs[0].id;
    secs.forEach((s) => { if (s.getBoundingClientRect().top <= line) id = s.id; });
    if (id === current) return;
    current = id;
    links.forEach((a) => a.classList.toggle('is-active', a.dataset.cat === id));
    const a = links.find((l) => l.dataset.cat === id);
    track.scrollTo({ left: a.offsetLeft - track.clientWidth / 2 + a.offsetWidth / 2 });
  });
})();
'''

# ───────────────────────── About ─────────────────────────
def build_about():
    main = f'''{intro(['About', 'us'], "Afro's Chicken Shop was founded in 2012 as a food truck in Durban. We're a proudly local chicken shop that believes in serving fresh, uncomplicated food made well with the best ingredients.")}

<section class="block">
  <p class="label" style="text-align:center;margin-bottom:24px" data-reveal="up">Our mantra</p>
  {lines_h(['Fresh <em>simple</em> tasty'], 'statement')}
</section>

<section class="block block--panel">
  <div class="split">
    <div class="media media--45" data-reveal="up"><img src="{FIG.format('about-burger')}" alt="A flame-grilled chicken burger held up in an Afro's shop"></div>
    <div>
      <div class="label">How we cook</div><div class="dash"></div>
      {lines_h(['No shortcuts.', 'Just proper food.'], 'title title--md')}
      <div class="prose" data-reveal="up" style="margin-top:32px">
        <p>At Afro's, we keep things simple — because simple, done right, is our mantra.</p>
        <p>We use fresh, locally sourced ingredients &amp; a small, focused menu to make sure every meal is consistent, high-quality, &amp; full of flavour. No shortcuts. No unnecessary additives. <strong>Just proper food.</strong></p>
      </div>
    </div>
  </div>
</section>

<section class="block">
  {head_block('What goes on the plate', ['Made fresh,', 'every day.'])}
  <div class="tiles">
    <article class="tile" data-reveal="up" style="--d:0ms"><span class="tile__num">01</span><h3 class="tile__title">Hand-cut chips</h3><p class="prose">Hand-cut from real potatoes, skin on, cooked fresh, &amp; seasoned with nothing but salt.</p></article>
    <article class="tile" data-reveal="up" style="--d:120ms"><span class="tile__num">02</span><h3 class="tile__title">Fresh coleslaw daily</h3><p class="prose">We make our coleslaw in small batches, every day, so it's always crisp &amp; fresh.</p></article>
    <article class="tile" data-reveal="up" style="--d:240ms"><span class="tile__num">03</span><h3 class="tile__title">Flame-grilled chicken</h3><p class="prose">Fresh, locally sourced chicken, basted &amp; cooked to order in every shop.</p></article>
  </div>
</section>

<section class="block block--yellow">
  <div class="split">
    <div>
      <div class="label">Everything we do is built around one idea</div><div class="dash"></div>
      {lines_h(['Restaurant-quality', 'food — without', 'the wait.'], 'title title--md')}
      <p class="prose" data-reveal="up" style="margin-top:32px;color:#000">Because when you're short on time, you shouldn't have to compromise on taste.</p>
    </div>
    <div class="media media--43" data-reveal="up"><img src="{FIG.format('about-staff')}" alt="A smiling Afro's team member serving a customer"></div>
  </div>
</section>

<section class="block">
  <div class="split split--top">
    <div>
      <div class="label">Our story</div><div class="dash"></div>
      {lines_h(['From a food truck', 'to your local', 'chicken shop.'], 'title title--md')}
    </div>
    <ol class="rows" data-reveal="up">
      <li><span>2012</span>Afro's starts as a food truck in Durban</li>
      <li><span>Today</span>10 shops across KwaZulu-Natal &amp; Pretoria — from Overport to Umdloti, and up north in Pretoria.</li>
      <li><span>Next</span>New shops opening soon at Salt Rock &amp; Durban CBD</li>
    </ol>
  </div>
</section>

{ORDER_BAND}'''
    page('about.html', 'About us', main)

# ───────────────────────── Shops ─────────────────────────
SHOPS = [  # live afroschicken.co.za/afros-shops (Dec 2026)
  ('Overport', '236-240 Felix Dlamini Road, Overport, 4091', '24 hours, 7 days a week', '031 207 3496'),
  ('Shelly Beach', 'The Coffee Shop, Shelly Beach Hospital, Lot 2489 Flaming Road, Shelly Beach 4265', 'Weekdays 7am – 8pm · Weekends 7am – 6pm', '087 158 3252'),
  ('Umgeni', 'JT Ross Park, The Boiler Room, Lion Match Office Park, 892 Umgeni Rd, Durban, 4001', '7am – 3:30pm', '081 798 1538'),
  ('Hillcrest', 'The Junction, 5 Inanda Road, Hillcrest 3650', '9am – 9pm', '078 905 7975'),
  ('Morningside', '159 Gordon Road, Morningside', '10am – 8pm daily', '073 007 0863'),
  ('Umhlanga', '23 Lagoon Drive, Umhlanga', '10am – 8pm daily', '068 810 7252'),
  ('Pinetown', '161 Josiah Gumede Rd, Pinetown', '9am – 5:30pm', '031 701 2272'),
  ('Durban North', 'Shop 8A, 8-12 Mackeurtan Ave, Durban North', '8am – 8pm', '031 020 3747'),
  ('Umdloti', 'Umdloti Centre, South Beach Road, next to Total Garage', '8am – 8pm', '031 020 2251'),
  ('Montana', 'BP Montana, 369 Serissa Rd, Sinoville, Pretoria, 0129', 'Wed, Fri & Sat 8am – 9pm\nMon, Tue, Thu & Sun 8am – 8pm', '012 002 6757'),
]
SOON = [  # Figma 2026
  ('Salt Rock', 'KwaZulu-Natal', 'Coming soon'),
  ('Durban CBD', 'KwaZulu-Natal', 'Coming soon'),
]
REGIONS = ['KwaZulu-Natal', 'Pretoria']   # a shop's region = Pretoria if its address says so; finder tabs = All + these
def region_of(address): return 'Pretoria' if 'Pretoria' in address else 'KwaZulu-Natal'
def build_shops():
    from urllib.parse import quote_plus
    cards = '\n'.join(f'''    <article class="shop" data-shop data-region="{region_of(a)}" data-q="{e((n + ' ' + a).lower())}" data-reveal="up" style="--d:{(i % 3) * 90}ms">
      <header><span class="shop__num">{i + 1:02d}</span>{'<span class="shop__badge">Open 24/7</span>' if '24' in h else ''}</header>
      <h2 class="shop__name">{e(n)}</h2>
      <dl>
        <div><dt class="label">Address</dt><dd>{e(a)}</dd></div>
        <div><dt class="label">Trading hours</dt><dd>{'<br>'.join(e(x) for x in h.split(chr(10)))}</dd></div>
        <div><dt class="label">Telephone</dt><dd>{f'<a href="tel:{t.replace(" ", "")}">{t}</a>' if t[0].isdigit() else f'<a>{t}</a>'}</dd></div>
      </dl>
      <footer><a class="btn btn--secondary" href="https://www.google.com/maps/search/?api=1&amp;query={quote_plus("Afro's Chicken " + a)}" target="_blank" rel="noopener">{ARROW}Directions</a>{deliver()}</footer>
    </article>''' for i, (n, a, h, t) in enumerate(SHOPS))
    soon = '\n'.join(f'<li><span class="label">{e(tag)}</span><strong>{e(n)}</strong><span>{e(a)}</span></li>' for n, a, tag in SOON)
    css = r'''
  .finder { position: sticky; top: var(--below-badge); z-index: 40; background: var(--white); border-bottom: 2px solid var(--black); padding: var(--space-4) var(--gutter);
            display: flex; align-items: center; gap: var(--space-4); }
  .is-static .finder { position: relative; top: 0; }
  .finder__search { flex: 1; max-width: 520px; display: flex; align-items: center; gap: var(--space-3); height: 56px; padding: 0 var(--space-4); border: 2px solid var(--black); border-radius: var(--radius); }
  .finder__search svg { width: 22px; height: 22px; stroke: currentColor; fill: none; stroke-width: 2.5; flex: none; }
  .finder__search input { all: unset; flex: 1; font: 400 17px var(--font-brandon); text-transform: none; }
  .finder__tabs { display: flex; gap: var(--space-2); }
  .finder__region { all: unset; box-sizing: border-box; height: 56px; display: inline-flex; align-items: center; padding: 0 var(--space-4); cursor: pointer;
                    border: 2px solid var(--black); background: var(--white); color: var(--black); font-weight: 700; font-size: 13px; letter-spacing: .14em; text-transform: uppercase; border-radius: var(--radius);
                    transition: background-color .3s var(--ease), color .3s var(--ease); }
  .finder__region:hover { background: var(--yellow); }
  .finder__region[aria-selected="true"] { background: var(--black); color: var(--yellow); }
  .finder__region:focus-visible { outline: 3px solid var(--black); outline-offset: 3px; }
  .finder__count { margin-left: auto; font-weight: 700; font-size: 13px; letter-spacing: .14em; color: var(--ink-muted); }
  .shops { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: var(--space-4); }
  .shop { border: 2px solid var(--black); border-radius: var(--radius); padding: var(--space-5); display: grid; gap: var(--space-4); align-content: start; transition: background-color .35s var(--ease); }
  .shop:hover { background: var(--panel); }
  .shop[hidden] { display: none; }
  .shop header { display: flex; justify-content: space-between; align-items: center; }
  .shop__num { font-weight: 900; font-size: 16px; letter-spacing: .1em; color: var(--ink-muted); }
  .shop__badge { background: var(--yellow); padding: 6px 10px; font-weight: 900; font-size: 12px; letter-spacing: .12em; border: 2px solid var(--black); border-radius: var(--radius); }
  .shop__name { font-weight: 900; font-size: 44px; line-height: .95; letter-spacing: .02em; }
  .shop dl { display: grid; gap: var(--space-3); }
  .shop dd { text-transform: none; font-size: 17px; line-height: 1.4; margin-top: 4px; }
  .shop dd a { border-bottom: 3px solid var(--yellow); font-weight: 700; }
  /* Directions spans the full width of Mr D + Uber Eats: two rows, delivery buttons share the second */
  .shop footer { display: grid; gap: var(--space-2); margin-top: var(--space-2); }
  .shop footer .btn { height: 48px; padding: 0 var(--space-4); justify-content: center; }
  .shop footer .deliver { display: grid; grid-template-columns: 1fr 1fr; }
  .shop footer .deliver__btn { height: 48px; padding: 0 12px; font-size: 13px; justify-content: center; }
  .shops__empty { grid-column: 1 / -1; text-align: center; padding: var(--space-7) 0; font-weight: 700; letter-spacing: .1em; color: var(--ink-muted); }
  .soon { list-style: none; display: grid; grid-template-columns: 1fr 1fr; gap: var(--space-4); }
  .soon li { display: grid; gap: var(--space-2); padding: var(--space-5); border: 2px solid var(--black); border-radius: var(--radius); background: var(--white); }
  .soon strong { font-weight: 900; font-size: 40px; line-height: 1; }
  .soon span:last-child { text-transform: none; font-size: 17px; color: var(--ink-muted); }
  .soon .label { justify-self: start; background: var(--black); color: var(--yellow); padding: 6px 10px; }
  @media (max-width: 1100px) {
    .shops { grid-template-columns: repeat(2, minmax(0, 1fr)); }
    .shop__name { font-size: 36px; }
  }
  @media (max-width: 760px) {
    .finder { padding: var(--space-3) var(--gutter); gap: var(--space-3); }
    .finder__search { height: 48px; padding: 0 var(--space-3); }
    .finder { flex-wrap: wrap; }
    .finder__search { flex-basis: 100%; max-width: none; }
    .finder__region { height: 40px; padding: 0 12px; font-size: 11px; letter-spacing: .1em; }
    .finder__count { display: none; }   /* three tabs fill the row on phones */
    .shops, .soon { grid-template-columns: 1fr; }
    .shop, .soon li { padding: var(--space-4); }
    .shop__name { font-size: 32px; }
    .soon strong { font-size: 28px; }
  }
'''
    js = r'''
// Shops: region tabs (All / per region) + live filter by name or address; visible cards renumber 01, 02…
(() => {
  const input = document.getElementById('shopSearch'), shops = [...document.querySelectorAll('[data-shop]')];
  const tabs = [...document.querySelectorAll('.finder__region')];
  const count = document.getElementById('shopCount'), empty = document.getElementById('shopsEmpty');
  window.afros.scrollOffset = () => -(parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--below-badge')) + document.querySelector('.finder').offsetHeight + 8);   // hanging badge + finder
  let region = tabs[0].dataset.region;
  const filter = () => {
    const q = input.value.trim().toLowerCase();
    let n = 0;
    shops.forEach((s) => {
      s.hidden = (region !== 'All' && s.dataset.region !== region) || (!!q && !s.dataset.q.includes(q));
      if (!s.hidden) { n++; s.classList.add('is-in'); s.querySelector('.shop__num').textContent = String(n).padStart(2, '0'); }
    });
    count.textContent = `${n} shop${n === 1 ? '' : 's'}`; empty.hidden = n > 0;
  };
  tabs.forEach((t) => t.addEventListener('click', () => {
    region = t.dataset.region;
    tabs.forEach((x) => x.setAttribute('aria-selected', String(x === t)));
    filter();
  }));
  input.addEventListener('input', filter);
})();
'''
    main = f'''{intro(['Find an', "Afro's"], f"{len(SHOPS)} shops across KwaZulu-Natal &amp; Pretoria. We're growing so pop in, or get it delivered.")}

<div class="finder" data-sticky-bar>
  <label class="finder__search"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="M20 20l-4-4"/></svg><input id="shopSearch" type="search" placeholder="Search by area, e.g. Umhlanga" aria-label="Search shops"></label>
  <div class="finder__tabs" role="tablist" aria-label="Region">{''.join(f'<button class="finder__region" type="button" role="tab" data-region="{r}" aria-selected="{str(k == 0).lower()}">{r}</button>' for k, r in enumerate(['All'] + REGIONS))}</div>
  <span class="finder__count" id="shopCount">{len(SHOPS)} shops</span>
</div>

<section class="block">
  <div class="shops">
{cards}
    <p class="shops__empty" id="shopsEmpty" hidden>No shop matches that search in this region — try another area or region.</p>
  </div>
</section>

<section class="block block--panel">
  {head_block('Coming to a hood near you', ['New shops'])}
  <ul class="soon" data-reveal="up">{soon}</ul>
</section>

{ORDER_BAND}'''
    page('shops.html', 'Shops', main, css, js)

# ───────────────────────── Functions ─────────────────────────
def build_functions():
    main = f'''{intro(['We do', 'functions'], "We dig a good jol. If you're planning your gogo's birthday, a wedding or your end of year party then we'll bring the gees!", '<a class="btn btn--secondary" href="#enquire">' + ARROW + 'Book a function</a>')}

<section class="block">
  <div class="split">
    <div class="media media--43" data-reveal="up"><img src="{FIG.format('functions-gazebo')}" alt="The Afro's gazebo set up at an outdoor event"><span class="media__tag label">Gazebo set-up</span></div>
    <div>
      <div class="label">Big or small, home or office</div><div class="dash"></div>
      {lines_h(['We bring', 'the gees.'], 'title title--md')}
      <div class="prose" data-reveal="up" style="margin-top:32px">
        <p>You have enough to organise. Leave the food to us. Our gazebo set up is perfect for big &amp; small events or functions at your home or office.</p>
        <p>Catch us at the <strong>Shark Tank</strong> and <strong>Kingsmead Cricket Grounds</strong>.</p>
      </div>
    </div>
  </div>
</section>

<section class="block block--panel">
  {head_block('We bring the gees', ['Any excuse', 'for a jol'])}
  <div class="tiles tiles--5">
    <article class="tile" data-reveal="up" style="--d:0ms"><span class="tile__num">01</span><h3 class="tile__title">Birthdays</h3><p class="prose">From your gogo's 80th to the kids' party.</p></article>
    <article class="tile" data-reveal="up" style="--d:100ms"><span class="tile__num">02</span><h3 class="tile__title">Weddings</h3><p class="prose">Feed the whole family, aunties included.</p></article>
    <article class="tile" data-reveal="up" style="--d:200ms"><span class="tile__num">03</span><h3 class="tile__title">Year-end parties</h3><p class="prose">At the office or at home — we set up on site.</p></article>
    <article class="tile" data-reveal="up" style="--d:300ms"><span class="tile__num">04</span><h3 class="tile__title">Sports events</h3><p class="prose">As seen at the Shark Tank &amp; Kingsmead.</p></article>
    <article class="tile" data-reveal="up" style="--d:400ms"><span class="tile__num">05</span><h3 class="tile__title">School events</h3><p class="prose">Sports days, fundraisers &amp; matric farewells, sorted.</p></article>
  </div>
</section>

<section class="block" id="enquire">
  <div class="split split--top">
    <div>
      <div class="label">Want us at your next function?</div><div class="dash"></div>
      {lines_h(['Chat to us.'], 'title title--md')}
      <a class="mail" href="mailto:functions@afroschicken.co.za" style="margin-top:40px"><span class="label">Functions</span><strong>functions@afroschicken.co.za</strong></a>
    </div>
    {form('functions', [('text', 'name', 'Your name'), ('text', 'email', 'Email'), ('text', 'phone', 'Phone'), ('text', 'date', 'Event date'),
           ('select', 'type', 'Type of function', ['Birthday', 'Wedding', 'Year-end party', 'Corporate', 'Other']),
           ('text', 'guests', 'Number of guests'), ('textarea', 'message', 'Tell us about it')], 'Send enquiry')}
  </div>
</section>'''
    page('functions.html', 'Functions', main)

# ───────────────────────── Franchising ─────────────────────────
def build_franchising():
    main = f'''{intro(['Franchise', 'with us'], "Afro's Chicken is a modern, fast-casual chicken brand built on one core principle: fresh food, done right.", '<a class="btn btn--secondary" href="#enquire">' + ARROW + 'Enquire now</a>')}

<section class="block">
  <p class="label" style="text-align:center;margin-bottom:24px" data-reveal="up">Franchise opportunity</p>
  {lines_h(["Fresh food,", "<em>done right.</em>"], 'statement')}
</section>

<section class="block block--panel">
  <div class="split">
    <div>
      <div class="label">The model</div><div class="dash"></div>
      {lines_h(['Built to scale.', 'Built to last.'], 'title title--md')}
      <div class="prose" data-reveal="up" style="margin-top:32px">
        <p>Every Afro's store follows a proven operating model focused on freshly prepared chicken, simple menus, and consistent execution. Our food is cooked to order, our processes are streamlined, and our brand is designed to scale without losing authenticity.</p>
        <p>What sets Afro's apart is its balance of efficiency and personality — strong operational discipline with a culturally relevant in-store experience, from music and design to local art and community connection.</p>
        <p>Afro's stores work across multiple dayparts, fitting seamlessly into neighbourhood life — whether it's a quick stop, a sit-down meal, or a family takeaway.</p>
      </div>
    </div>
    <div class="media media--45" data-reveal="up"><img src="{FIG.format('franchising-store')}" alt="An Afro's container shop on the Durban beachfront"></div>
  </div>
</section>

<section class="block">
  <div class="split split--top">
    <div>
      <div class="label">For franchise partners</div><div class="dash"></div>
      {lines_h(["Afro's isn't about", 'chasing trends.'], 'title title--md')}
      <p class="prose" data-reveal="up" style="margin-top:32px">It's about building a brand that lasts.</p>
    </div>
    <ol class="rows" data-reveal="up">
      <li><span>01</span>A clear, repeatable business model</li>
      <li><span>02</span>Strong brand recognition and appeal</li>
      <li><span>03</span>Flexible store formats</li>
      <li><span>04</span>A product that resonates across LSM groups</li>
    </ol>
  </div>
</section>

<section class="block block--panel">
  {head_block('Shop options', ['Pick your', 'format'])}
  <div class="tiles">
    <article class="tile" data-reveal="up" style="--d:0ms"><span class="tile__num">01</span><h3 class="tile__title">Stand-alone shop</h3><p class="prose">Full menu options. Size of 80m² plus outside seating or deck.</p><p class="prose">Cost R1.1–R1.3m. Ideal for strip malls on commuter routes with a blend of business &amp; residential traffic.</p></article>
    <article class="tile" data-reveal="up" style="--d:120ms"><span class="tile__num">02</span><h3 class="tile__title">Container</h3><p class="prose">Limited menu tailored to the customer. Also needs supplementary storage and prep space.</p></article>
    <article class="tile" data-reveal="up" style="--d:240ms"><span class="tile__num">03</span><h3 class="tile__title">Shop in shop</h3><p class="prose">Garage or canteen type sites offering a tailored menu.</p></article>
  </div>
</section>

<section class="block block--yellow">
  <div class="invest">
    <div><div class="label">Investment</div><div class="dash"></div><p class="invest__fig" data-reveal="up"><small>Up to</small>R1.3m</p></div>
    <div class="invest__body" data-reveal="up">
    <div class="prose invest__copy">
      <p class="invest__lead">This is for a full-service shop and includes all CapEx fees, working capital, and VAT.</p>
      <p>We provide full training and ongoing support.</p>
      <p>Previous experience in the QSR industry is advantageous, but not a deal breaker.</p>
    </div>
    <a class="btn btn--secondary" href="{A}/05 Content/afros_landlord_brochure_202610_v22.pdf" download="Afros-Chicken-Landlord-Brochure.pdf" type="application/pdf">{ARROW}Landlord brochure</a>
    </div>
  </div>
</section>

<section class="block" id="enquire">
  <div class="split split--top">
    <div>
      <div class="label">More info on our franchise model</div><div class="dash"></div>
      {lines_h(["Let's talk."], 'title title--md')}
      <div class="mails" style="margin-top:40px;grid-template-columns:1fr">
        <a class="mail" href="mailto:franchising@afroschicken.co.za"><span class="label">Franchising</span><strong>franchising@afroschicken.co.za</strong></a>
      </div>
    </div>
    {form('franchising', [('text', 'name', 'Your name'), ('text', 'phone', 'Phone'), ('full', 'email', 'Email'),
           ('select', 'format', 'Shop format', ['Stand-alone shop', 'Container', 'Shop in shop', 'Not sure yet']),
           ('text', 'area', 'Preferred area'), ('textarea', 'message', 'Anything else?')],
          'Send enquiry')}
  </div>
</section>'''
    css = '''
  .invest { display: grid; grid-template-columns: auto minmax(0, 560px); justify-content: space-between; gap: var(--space-7); align-items: end; }
  .invest__fig { font-weight: 900; font-size: 160px; line-height: .85; letter-spacing: .01em; white-space: nowrap; }
  .invest__fig small { display: block; font-size: 28px; line-height: 1; letter-spacing: .12em; font-weight: 700; margin-bottom: var(--space-3); }
  .invest__body { display: grid; gap: var(--space-5); justify-items: start; }
  .invest__copy { color: var(--black); }
  .invest__copy p + p { margin-top: var(--space-3); }
  .invest__copy .invest__lead { font-weight: 900; font-size: 24px; line-height: 1.05; letter-spacing: .04em; }
  @media (max-width: 1100px) { .invest { grid-template-columns: 1fr; gap: var(--space-5); } .invest__fig { font-size: 120px; } }
  @media (max-width: 760px) { .invest__fig { font-size: 88px; } .invest__fig small { font-size: 20px; } }
'''
    page('franchising.html', 'Franchising', main, css)

# ───────────────────────── B2B ─────────────────────────
def build_b2b():
    main = f'''{intro(["Afro's", 'for business'], 'Upgrade your catering offering with a brand people will love.', '<a class="btn btn--secondary" href="#pilot">' + ARROW + 'Start with a pilot</a>')}

<section class="block">
  <div class="split">
    <div>
      <div class="label">B2B</div><div class="dash"></div>
      {lines_h(['A brand people', 'will queue for.'], 'title title--md')}
      <p class="prose" data-reveal="up" style="margin-top:32px">Afro's partners with food service companies to bring a fresh, branded alternative into existing canteens — helping you <strong>increase engagement, boost spend and strengthen client retention.</strong></p>
      <p class="prose" data-reveal="up" style="margin-top:20px">Afro's is proud to currently partner with <strong>Eat Fresh</strong>, a division of <strong>Tsebo</strong>, who operate Afro's counters in several of their corporate canteens.</p>
    </div>
    <div class="media media--43" data-reveal="up"><img src="{FIG.format('b2b-people')}" alt="Friends sharing a meal in an Afro's shop"></div>
  </div>
</section>

<section class="block block--black">
  <div class="split split--top">
    <div>
      <div class="label" style="color:var(--yellow)">Why it works</div><div class="dash"></div>
      {lines_h(['More people using', 'the canteen,', 'more often.'], 'title title--md')}
    </div>
    <ol class="rows" data-reveal="up">
      <li><span>01</span>Branded food drives higher participation</li>
      <li><span>02</span>Fresh, fast menus outperform generic offerings</li>
      <li><span>03</span>Reduces reliance on external delivery platforms</li>
      <li><span>04</span>Increases spend per customer</li>
    </ol>
  </div>
</section>

<section class="block">
  {head_block('How it works', ['Simple to', 'implement'])}
  <div class="tiles">
    <article class="tile" data-reveal="up" style="--d:0ms"><span class="tile__num">01</span><h3 class="tile__title">Afro's counter</h3><p class="prose">A branded station within your existing canteen.</p></article>
    <article class="tile" data-reveal="up" style="--d:120ms"><span class="tile__num">02</span><h3 class="tile__title">Pop-up pilot</h3><p class="prose">Short-term activation to test demand.</p></article>
    <article class="tile" data-reveal="up" style="--d:240ms"><span class="tile__num">03</span><h3 class="tile__title">Menu integration</h3><p class="prose">Selected Afro's items added to your menu.</p></article>
  </div>
  <p class="label" style="text-align:center;margin-top:48px" data-reveal="up">Built for high-volume environments</p>
</section>

<section class="block block--panel">
  <div class="split split--top">
    <div>
      <div class="label">Who it's for</div><div class="dash"></div>
      {lines_h(['Corporate sites,', 'campuses &amp;', 'industrial sites.'], 'title title--md')}
    </div>
    <ol class="rows" data-reveal="up">
      <li><span>01</span>Contract catering companies</li>
      <li><span>02</span>Facilities management providers</li>
      <li><span>03</span>Workplace food operators</li>
    </ol>
  </div>
</section>

<section class="block block--yellow" id="pilot">
  <div class="split">
    <div>
      <div class="label">Let's start with a pilot</div><div class="dash"></div>
      {lines_h(['Measure real demand.', 'Scale with', 'confidence.'], 'title title--md')}
      <p class="prose" data-reveal="up" style="margin-top:32px;color:#000">Launch Afro's as a short-term activation. Let's partner and bring something new to your clients — without changing your core operation.</p>
    </div>
    <div class="mails" style="grid-template-columns:1fr" data-reveal="up">
      <a class="mail" href="mailto:info@afroschicken.co.za" style="background:var(--white)"><span class="label">Contact</span><strong>info@afroschicken.co.za</strong></a>
    </div>
  </div>
</section>'''
    page('b2b.html', 'B2B', main)

# ───────────────────────── Careers ─────────────────────────
def build_careers():
    main = f'''{intro(['Join our', 'team'], 'If you love this land and the colour yellow then you should join our team!', '<a class="btn btn--secondary" href="#apply">' + ARROW + 'Send your CV</a>')}

<section class="block">
  <div class="split">
    <div class="media media--43" data-reveal="up"><img src="{LIVE.format('afros-team-section.jpg')}" alt="Afro's team members"></div>
    <div>
      <div class="label">Work at Afro's</div><div class="dash"></div>
      {lines_h(['Good food.', 'Good people.', 'Good gees.'], 'title title--md')}
      <p class="prose" data-reveal="up" style="margin-top:32px">Send us your CV &amp; we will contact you should a suitable position become available.</p>
    </div>
  </div>
</section>

<section class="block block--panel">
  {head_block('Shops opening soon', ['Now hiring'])}
  <table class="jobs" data-reveal="up">
    <thead><tr><th class="label">Region</th><th class="label">Area</th><th class="label">Roles</th><th></th></tr></thead>
    <tbody>
      <tr><td>KwaZulu-Natal</td><td><strong>Salt Rock</strong></td><td>Restaurant manager · Kitchen staff · Cashiers</td><td><a class="btn btn--secondary" href="#apply">{ARROW}Apply now</a></td></tr>
      <tr><td>KwaZulu-Natal</td><td><strong>Durban CBD</strong></td><td>Restaurant manager · Kitchen staff · Cashiers</td><td><a class="btn btn--secondary" href="#apply">{ARROW}Apply now</a></td></tr>
    </tbody>
  </table>
</section>

<section class="block" id="apply">
  <div class="split split--top">
    <div>
      <div class="label">Join the team</div><div class="dash"></div>
      {lines_h(['Send us', 'your CV.'], 'title title--md')}
      <p class="prose" data-reveal="up" style="margin-top:32px">Tell us a bit about yourself and which shop you'd like to work at.</p>
    </div>
    {form('careers', [('text', 'name', 'Your name'), ('text', 'phone', 'Phone'), ('full', 'email', 'Email'),
           ('select', 'role', 'Role', ['Restaurant manager', 'Kitchen staff', 'Cashier', 'Other']),
           ('text', 'cv', 'Upload CV'), ('textarea', 'message', 'Why Afro\'s?')], 'Send application', 'CV: PDF or Word, up to 3 MB.')}
  </div>
</section>'''
    css = '''
  .jobs { width: 100%; border-collapse: collapse; }
  .jobs th { text-align: left; padding: 0 0 var(--space-3); }
  .jobs td { padding: var(--space-4) var(--space-3) var(--space-4) 0; border-top: 2px solid var(--black); border-bottom: 2px solid var(--black); font-weight: 700; font-size: 18px; letter-spacing: .06em; vertical-align: middle; }
  .jobs td strong { font-weight: 900; font-size: 28px; }
  .jobs td:last-child { text-align: right; }
  .field input[type="file"] { padding: 14px var(--space-3); font-size: 15px; }
  @media (max-width: 760px) {   /* table → stacked rows */
    .jobs thead { display: none; }
    .jobs, .jobs tbody, .jobs tr, .jobs td { display: block; }
    .jobs tr { border-top: 2px solid var(--black); border-bottom: 2px solid var(--black); padding: var(--space-3) 0; }
    .jobs td { border: 0; padding: 4px 0; font-size: 16px; }
    .jobs td strong { font-size: 24px; }
    .jobs td:last-child { text-align: left; padding-top: var(--space-3); }
  }
'''
    page('careers.html', 'Careers', main, css)

# ───────────────────────── Contact ─────────────────────────
def build_contact():
    main = f'''{intro(['Talk', 'to us'], "Want to tell us if we're kiff or kak, maybe you just have a suggestion. We want to hear from you!")}

<section class="block">
  <div class="split split--top">
    <div>
      <div class="label">Email us</div><div class="dash"></div>
      {lines_h(['Howzit.', 'Heita.', 'Hello.'], 'title title--md')}
      <div class="mails" style="margin-top:40px">
        <a class="mail" href="mailto:info@afroschicken.co.za"><span class="label">General enquiries</span><strong>info@afroschicken.co.za</strong></a>
        <a class="mail" href="mailto:franchising@afroschicken.co.za"><span class="label">Franchising</span><strong>franchising@afroschicken.co.za</strong></a>
        <a class="mail" href="mailto:functions@afroschicken.co.za" style="grid-column:1 / -1"><span class="label">Functions</span><strong>functions@afroschicken.co.za</strong></a>
      </div>
    </div>
    {form('contact', [('text', 'name', 'Your name'), ('text', 'email', 'Email'),
           ('select', 'topic', 'Topic', ['Compliment', 'Complaint', 'Suggestion', 'Something else']),
           ('select', 'shop', 'Which shop?', ['Not shop-specific'] + [s[0] for s in SHOPS]), ('textarea', 'message', 'Your message')],
          'Send message')}
  </div>
</section>

<section class="block block--panel">
  <div class="split popin">
    <div>
      <div class="label">Rather pop in?</div><div class="dash"></div>
      {lines_h(['Check out our shops', 'page &amp; find your local'], 'title title--md')}
    </div>
    <div><a class="btn btn--secondary" href="shops.html">{ARROW}Find your nearest Afro's</a></div>
  </div>
</section>'''
    css = '''
  .popin { grid-template-columns: 1fr auto; }
  @media (max-width: 1100px) { .popin { grid-template-columns: 1fr; } }
'''
    page('contact.html', 'Contact', main, css)

# ───────────────────────── Legal pages (footer: Terms · Privacy · PAIA) ─────────────────────────
# Generic South African text (Dec 2026); company details supplied by Afro's on 2026-12-18.
CO = "Afro's Chicken Shop (Pty) Ltd"
LEGAL_UPDATED = 'December 2026'
LEGAL_DETAILS = [
    ('Registered name', CO), ('Registration number', '2017/157056/07'), ('Trading as', "Afro's Chicken Shop"),
    ('Information Officer', 'Mike Harris'), ('Physical address', 'Unit 9, 9 Mahogany Way, Springfield Park'),
    ('Postal address', 'Unit 9, 9 Mahogany Way, Springfield Park'), ('Telephone', '<a href="tel:+27827806849">+27 82 780 6849</a>'),
    ('Email', '<a href="mailto:info@afroschicken.co.za">info@afroschicken.co.za</a>'),
]

def legal_details():
    return '<dl class="legal__details">' + ''.join(f'<dt>{k}</dt><dd>{v}</dd>' for k, v in LEGAL_DETAILS) + '</dl>'

def legal_body(sections):
    """sections: [(heading, [block, …])]; a block is a paragraph string, ('ul', [items]) or ('html', raw)."""
    out = []
    for i, (h, blocks) in enumerate(sections, 1):
        out.append(f'<h2>{i}. {h}</h2>')
        for b in blocks:
            if isinstance(b, tuple) and b[0] == 'ul': out.append('<ul>' + ''.join(f'<li>{x}</li>' for x in b[1]) + '</ul>')
            elif isinstance(b, tuple): out.append(b[1])
            else: out.append(f'<p>{b}</p>')
    return '\n    '.join(out)

LEGAL_CSS = '''
  .legal { max-width: 78ch; text-transform: none; }
  .legal__meta { font-size: 14px; color: var(--ink-muted); margin-bottom: var(--space-5); }
  .legal h2 { font-size: 22px; font-weight: 900; letter-spacing: .04em; text-transform: uppercase; margin: var(--space-6) 0 var(--space-3); }
  .legal p, .legal li { font-size: 17px; line-height: 1.6; }
  .legal p + p, .legal ul + p, .legal p + .legal__details, .legal ul + .legal__details { margin-top: var(--space-3); }
  .legal ul { margin: var(--space-3) 0 0 1.2em; list-style: disc; }
  .legal li + li { margin-top: var(--space-2); }
  .legal a { text-decoration: underline; text-underline-offset: 3px; }
  .legal__details { display: grid; grid-template-columns: max-content 1fr; gap: var(--space-2) var(--space-5); margin-top: var(--space-3); font-size: 17px; }
  .legal__details dt { font-weight: 700; }
  @media (max-width: 760px) { .legal__details { grid-template-columns: 1fr; gap: 2px; } .legal__details dd { margin-bottom: var(--space-3); } }
'''

def legal_page(slug, title, intro_lines, intro_copy, sections):
    main = f'''{intro(intro_lines, intro_copy)}

<section class="block">
  <article class="legal">
    <p class="legal__meta">Last updated: {LEGAL_UPDATED}</p>
    {legal_body(sections)}
  </article>
</section>'''
    page(slug, title, main, LEGAL_CSS)

def build_legal():
    legal_page('terms.html', 'Terms of use', ['Terms', 'of use'],
        "The rules for using this website. Short version: be lekker, and order through our delivery partners or in-store.", [
        ('About these terms', [
            f"This website is operated by {CO} (registration number 2017/157056/07), trading as Afro's Chicken Shop (\"Afro's\", \"we\", \"us\"). By using this website you agree to these terms. If you don't agree, please don't use the site."]),
        ('Menu, prices and promotions', [
            "We try to keep the menu, prices, specials and shop details on this website accurate and up to date, but they are for information only and may change without notice. Prices and availability can differ between shops and between in-store, collection and delivery orders.",
            "Promotions run while stocks last and for the period stated, are subject to their own conditions, and can't be exchanged for cash. Images are for illustration; the food you receive may look slightly different."]),
        ('Ordering through Mr D and Uber Eats', [
            "Online orders are placed and paid for on Mr D or Uber Eats, not on this website. Those orders, payments, delivery times, refunds and any personal information you give them are governed by that partner's own terms and privacy policy. Links to these services open their websites in a new tab."]),
        ('Allergens and dietary information', [
            "Our kitchens handle common allergens, including gluten, dairy, egg, soy and nuts. We can't guarantee that any item is free from allergens. If you have an allergy or a dietary requirement, please ask the team in-store before you order."]),
        ('Forms and enquiries', [
            "When you send us a message, feedback, a function or franchise enquiry, or a job application through this website, please make sure the information is accurate and that you're entitled to share it. Sending an enquiry doesn't create a booking, a franchise agreement or an offer of employment. How we handle the information is explained in our <a href=\"privacy.html\">Privacy Policy</a>."]),
        ('Intellectual property', [
            "The Afro's name, logos, photographs, videos, designs and text on this website belong to Afro's or our licensors. You may view and share pages for personal, non-commercial use, but you may not copy, change or use our content or trade marks for anything else without our written permission."]),
        ('Acceptable use', [
            "Please don't use this website in a way that is unlawful, harmful or abusive, that interferes with its operation or security, or that sends spam or unsolicited messages through our forms."]),
        ('Links to other websites', [
            "This website links to other sites, such as delivery partners, social media and maps. We aren't responsible for their content, availability or privacy practices."]),
        ('Limitation of liability', [
            "This website is provided \"as is\". To the extent the law allows, Afro's is not liable for any loss or damage arising from your use of this website or from relying on information on it. Nothing in these terms limits any rights you have under the Consumer Protection Act, 2008 or other law that can't be excluded."]),
        ('Governing law', [
            "These terms are governed by the laws of the Republic of South Africa, and South African courts have jurisdiction over any dispute about them."]),
        ('Changes to these terms', [
            "We may update these terms from time to time. The date at the top of this page shows when they were last changed."]),
        ('Contact us', [
            "Questions about these terms? Email <a href=\"mailto:info@afroschicken.co.za\">info@afroschicken.co.za</a> or use our <a href=\"contact.html\">contact page</a>."]),
    ])

    legal_page('privacy.html', 'Privacy policy', ['Privacy', 'policy'],
        "How we collect, use and protect your personal information, in line with the Protection of Personal Information Act (POPIA).", [
        ('Who we are', [
            f"{CO}, trading as Afro's Chicken Shop, is the responsible party for personal information collected through this website. You can reach our Information Officer at <a href=\"mailto:info@afroschicken.co.za\">info@afroschicken.co.za</a>.",
            ('html', legal_details())]),
        ('What we collect', [
            "We only collect personal information that you choose to give us through the forms on this website:",
            ('ul', [
                "<strong>Contact form and store feedback:</strong> your name, email address, the shop concerned, your rating and your message.",
                "<strong>Function enquiries:</strong> your name, email address, phone number, event date, type of function, number of guests and details.",
                "<strong>Franchise enquiries:</strong> your name, phone number, email address, preferred shop format and area, and your message.",
                "<strong>Job applications:</strong> your name, phone number, email address, the role you're applying for, your CV and your message."]),
            "Like most websites, our hosting provider automatically records basic technical information (such as your IP address, browser type and the pages requested) to deliver and secure the site."]),
        ('How we use it', [
            ('ul', [
                "To reply to your message, feedback or enquiry.",
                "To consider function bookings, franchise applications and job applications.",
                "To improve our food, service and shops based on your feedback.",
                "To keep this website secure and working properly, and to comply with the law."]),
            "We don't sell your personal information, and we don't use it for marketing unless you've asked us to or the law allows it."]),
        ('Who we share it with', [
            "Your information is only shared where needed to deal with your request:",
            ('ul', [
                "With the Afro's team or the shop your message is about.",
                "With service providers who process it on our behalf under contract, such as our website host and our email delivery provider.",
                "Where the law requires it, or to protect our rights or someone's safety."]),
            "Orders placed on Mr D or Uber Eats are handled by those companies under their own privacy policies."]),
        ('Information stored outside South Africa', [
            "Our website host and email provider may store or process information on servers outside South Africa. When this happens we take steps to make sure the information is protected to a standard similar to POPIA, as section 72 of the Act requires."]),
        ('How long we keep it', [
            "We keep personal information only for as long as we need it for the purpose it was collected, or as long as the law requires. Unsuccessful job applications are deleted within 90 days unless you agree that we may keep your CV on file for future positions."]),
        ('How we protect it', [
            "We use reasonable technical and organisational measures to protect your information against loss, misuse and unauthorised access, including encrypted connections (HTTPS) and limiting access to the people who need it."]),
        ('Cookies', [
            "This website does not use advertising or analytics cookies. If that changes, we'll update this policy and ask for your consent where required.",
            "We use Vercel Web Analytics and Speed Insights to count visits and measure how quickly pages load. They work without cookies, don't identify you or track you across other websites, and only produce combined statistics such as page views, the country and type of device, and loading times."]),
        ('Your rights', [
            "Under POPIA you have the right to:",
            ('ul', [
                "Ask whether we hold personal information about you, and request a copy of it.",
                "Ask us to correct or delete information that is inaccurate, out of date or unlawfully obtained.",
                "Object to us processing your information, and to direct marketing.",
                "Lodge a complaint with the Information Regulator (South Africa) at <a href=\"https://inforegulator.org.za\" target=\"_blank\" rel=\"noopener\">inforegulator.org.za</a>."]),
            "To make a request, email <a href=\"mailto:info@afroschicken.co.za\">info@afroschicken.co.za</a>. We may need to confirm your identity first. Formal requests for records are dealt with under our <a href=\"paia.html\">PAIA Manual</a>."]),
        ('Changes to this policy', [
            "We may update this policy from time to time. The date at the top of this page shows when it was last changed."]),
    ])

    legal_page('paia.html', 'PAIA manual', ['PAIA', 'manual'],
        "Our manual under section 51 of the Promotion of Access to Information Act, 2000 (PAIA): how to request access to records we hold.", [
        ('Introduction', [
            f"This manual is published by {CO}, trading as Afro's Chicken Shop, a private body as defined in PAIA. It explains what records we hold and how you can ask for access to them, and describes how we process personal information under the Protection of Personal Information Act, 2013 (POPIA)."]),
        ('Our details', [
            ('html', legal_details())]),
        ('Information Officer', [
            "Requests for access to records must be sent to our Information Officer, using the contact details above."]),
        ("The Information Regulator's guide", [
            "The Information Regulator has published a guide on how to use PAIA and POPIA to exercise your rights. It is available in all official languages from the Information Regulator's website, <a href=\"https://inforegulator.org.za\" target=\"_blank\" rel=\"noopener\">inforegulator.org.za</a>, and a copy can be inspected at our offices on request."]),
        ('Records available without a request', [
            "The following records are available without a formal PAIA request: information published on this website, including our menu, shop locations, promotions, Terms of Use and Privacy Policy."]),
        ('Records held under other legislation', [
            "We keep records as required by, among others, the following laws:",
            ('ul', [
                "Basic Conditions of Employment Act, 1997", "Companies Act, 2008", "Compensation for Occupational Injuries and Diseases Act, 1993",
                "Consumer Protection Act, 2008", "Employment Equity Act, 1998", "Foodstuffs, Cosmetics and Disinfectants Act, 1972",
                "Income Tax Act, 1962", "Labour Relations Act, 1995", "Occupational Health and Safety Act, 1993",
                "Protection of Personal Information Act, 2013", "Skills Development Levies Act, 1999", "Tax Administration Act, 2011",
                "Unemployment Insurance Act, 2001", "Value-Added Tax Act, 1991"])]),
        ('Subjects and categories of records', [
            ('ul', [
                "<strong>Company records:</strong> incorporation documents, statutory registers, minutes and resolutions.",
                "<strong>Financial records:</strong> annual financial statements, accounting records, tax and VAT records, banking records.",
                "<strong>Employment records:</strong> employment contracts, personnel files, payroll, leave, disciplinary and training records.",
                "<strong>Operational records:</strong> supplier and franchise agreements, food safety and health certificates, standard operating procedures.",
                "<strong>Customer records:</strong> feedback, enquiries and correspondence received through our shops and website.",
                "<strong>Marketing records:</strong> promotional material, campaign records and website content."])]),
        ('How to request access', [
            "To request access to a record, complete the prescribed request form (Form 2 of the PAIA Regulations, available from the Information Regulator's website) and send it to our Information Officer. Please give enough detail for us to identify the record, state the form of access you want, and explain which right you are trying to exercise or protect.",
            "We will respond within 30 days of receiving a complete request, as PAIA requires. Access may be refused only on the grounds set out in Chapter 4 of Part 3 of PAIA, and we will give reasons if we refuse."]),
        ('Fees', [
            "A request fee and an access fee may be payable, as set out in the PAIA Regulations. We will tell you if a fee applies before processing your request. No request fee is payable when you ask for your own personal information."]),
        ('Processing of personal information', [
            "<strong>Purpose:</strong> we process personal information to operate our shops and website, respond to customers, manage employees and job applicants, work with suppliers and franchisees, and comply with the law.",
            "<strong>Categories of data subjects and information:</strong>",
            ('ul', [
                "<strong>Customers and website visitors:</strong> names, contact details, feedback, enquiries and technical website data.",
                "<strong>Job applicants and employees:</strong> contact details, CVs, identity numbers, banking and tax details, and employment records.",
                "<strong>Suppliers, service providers and franchisees:</strong> company and contact details, banking details and contracts."]),
            "<strong>Recipients:</strong> our staff and shops where needed, service providers who process information on our behalf, and regulators or authorities where the law requires.",
            "<strong>Cross-border transfers:</strong> some service providers, such as our website host and email provider, may store information outside South Africa, subject to the protections required by section 72 of POPIA.",
            "<strong>Security:</strong> we apply appropriate, reasonable technical and organisational measures to keep personal information secure, as section 19 of POPIA requires."]),
        ('Availability of this manual', [
            "This manual is available on this website and, on request, at our offices. It is updated when our details or processing change."]),
    ])

if __name__ == '__main__':
    refresh_index()
    build_menu(); build_about(); build_shops(); build_functions(); build_franchising(); build_b2b(); build_careers(); build_contact(); build_legal()
