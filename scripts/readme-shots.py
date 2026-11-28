"""README captures, from the live site, for the README Kit (Work/Playbooks/README Kit).

    python scripts/readme-shots.py            # or README_BASE=http://localhost:8766

Writes docs/readme/src/assets/{desktop,phone}-*.png: desktops at 1280x800, phones at 393x852
(the Galaxy S24 Ultra's 19.5:9), both at 2x. Every page is scrolled top to bottom first so lazy
photos, reveals and the routes board have all run, then each capture waits for its own section.
The pictures themselves are drawn by the kit: render.py "<this repo>" (layouts in docs/readme/src/readme.js).
"""
import os
from pathlib import Path

from playwright.sync_api import sync_playwright

BASE = os.environ.get('README_BASE', 'https://www.spectrumtourandtravels.in')
OUT = Path(__file__).resolve().parent.parent / 'docs/readme/src/assets'
OUT.mkdir(parents=True, exist_ok=True)
UA = 'Mozilla/5.0 (Linux; Android 16; SM-S928B) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/142.0 Mobile Safari/537.36'

DESKTOP = [  # name, path, section to bring to the top (None = the page's first screen)
    ('desktop-home', '/', None),
    ('desktop-fleet', '/fleet', None),
    ('desktop-board', '/tours', '.board-wrap'),
    ('desktop-about', '/about', None),
    ('desktop-contact', '/contact', None),
]
PHONE = [
    ('phone-home', '/', None),
    ('phone-strip', '/', '#fleet-strip .fleet-strip'),
    ('phone-board', '/tours', '.board-wrap'),
    ('phone-route', '/chardham-yatra', None),
    ('phone-contact', '/contact', '#quote'),
]


def shoot(page, name, path, sel):
    page.goto(BASE + path, wait_until='networkidle')
    page.wait_for_timeout(600)
    h = page.evaluate('document.body.scrollHeight')
    for y in range(0, h, 400):   # lazy photos, reveals, counts and the board all run once
        page.evaluate(f'scrollTo({{top: {y}, behavior: "instant"}})')
        page.wait_for_timeout(70)
    if sel:
        page.evaluate(f'''(() => {{ const el = document.querySelector({sel!r});
            scrollTo({{ top: el.getBoundingClientRect().top + scrollY - parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--nav-h')) - 24, behavior: 'instant' }}); }})()''')
    else:
        page.evaluate('scrollTo({top: 0, behavior: "instant"})')
    page.wait_for_timeout(2600)   # the hero entrance, the board's flaps and the reveals settle
    page.screenshot(path=str(OUT / f'{name}.png'))
    print(name)


with sync_playwright() as p:
    b = p.chromium.launch(channel='chrome')
    desk = b.new_context(viewport={'width': 1280, 'height': 800}, device_scale_factor=2)
    pg = desk.new_page()
    for job in DESKTOP:
        shoot(pg, *job)
    desk.close()
    phone = b.new_context(viewport={'width': 393, 'height': 852}, device_scale_factor=2, user_agent=UA, is_mobile=True, has_touch=True)
    pg = phone.new_page()
    for job in PHONE:
        shoot(pg, *job)
    phone.close()
    b.close()
