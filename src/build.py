#!/usr/bin/env python3
"""SlyMath build: a Sly Solutions project (https://slysolutions.nl)

Assembles ../site/math/index.html from app_template.html and app.js. Fonts and the logo are inlined so
the page is one self-contained file. The Content-Security-Policy meta tag gets a sha256 hash per inline
script and allows no connections at all, so the browser enforces "nothing leaves this page". The only additions are
for the files next to index.html that make the app installable and usable offline: the manifest and its icons
(manifest-src and img-src 'self') and the service worker (worker-src 'self').

The icon (icon-tab.png for the browser tab, icon-touch.png for a shortcut on a phone, both made by make_icon.py) is
inlined as a data URL as well: no extra file on the server, no request, and it travels along when the page is saved.

The folder is called math because the page lives at https://slysolutions.nl/math/.

Also writes ../site/math-upload.zip (the folder math/ with everything in it), so one upload plus
"Extract" in the web folder is enough to put the page on another server."""
import base64, hashlib, os, re, zipfile
H = os.path.dirname(os.path.abspath(__file__))
S = lambda p: open(os.path.join(H, p), encoding='utf-8').read()
B = lambda p: base64.b64encode(open(os.path.join(H, p), 'rb').read()).decode()
ASSETS = {
    '{{FONT_MANROPE}}': B('fonts/manrope.woff2'), '{{FONT_MONO400}}': B('fonts/spacemono400.woff2'), '{{FONT_MONO700}}': B('fonts/spacemono700.woff2'),
    '{{ICON_TAB}}': B('icon-tab.png'), '{{ICON_TOUCH}}': B('icon-touch.png'),
    '{{BRAND_SVG_SMALL}}': S('brand.svg').replace('class="icon o"', ''),
    '{{APP_JS}}': S('app.js'),
}
t = S('app_template.html')
for k, v in ASSETS.items():
    t = t.replace(k, v)
scripts = re.findall(r'<script\b[^>]*>(.*?)</script>', t, flags=re.S)
assert len(scripts) == 3, f'{len(scripts)} inline scripts, expected 3'   # early theme script, app, service worker registration
hashes = ' '.join("'sha256-" + base64.b64encode(hashlib.sha256(x.encode('utf-8')).digest()).decode() + "'" for x in scripts)
csp = '; '.join(["default-src 'none'", 'script-src ' + hashes, "style-src 'unsafe-inline'", "img-src 'self' data:", 'font-src data:', "manifest-src 'self'", "worker-src 'self'", "base-uri 'none'", "form-action 'none'"])
t = t.replace('{{CSP}}', csp)
assert not re.search(r'\{\{[A-Z_0-9]+\}\}', t), 'placeholder not replaced'
assert chr(0x2014) not in t, 'em dash in output'
site = os.path.join(H, '..', 'site')
out = os.path.join(site, 'math', 'index.html')
os.makedirs(os.path.dirname(out), exist_ok=True)
open(out, 'w', encoding='utf-8').write(t)
print('written', os.path.relpath(out, os.path.join(H, '..')), round(len(t.encode()) / 1024), 'KB')

# Upload package: everything in site/math/, stored under math/ so "Extract" in the web folder creates the folder.
zp = os.path.join(site, 'math-upload.zip')
with zipfile.ZipFile(zp, 'w', zipfile.ZIP_DEFLATED) as z:
    for name in sorted(os.listdir(os.path.join(site, 'math'))):
        z.write(os.path.join(site, 'math', name), 'math/' + name)
print('written', os.path.relpath(zp, os.path.join(H, '..')), round(os.path.getsize(zp) / 1024), 'KB')
