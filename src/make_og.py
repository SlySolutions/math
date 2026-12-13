#!/usr/bin/env python3
"""SlyMath share image (1200x630) for link previews: writes ../site/<folder>/og-image.png.
Drawn with the site's own fonts and the fox and game icons from app.js as plain shapes, so it needs no other assets.
The address in the picture and the folder it is written to both follow the canonical link in app_template.html,
so the picture moves along when the address of the page changes."""
import os, re
from PIL import Image, ImageDraw, ImageFont
H = os.path.dirname(os.path.abspath(__file__))
URL = re.search(r'<link rel="canonical" href="https://([^"]+?)/?"', open(os.path.join(H, 'app_template.html'), encoding='utf-8').read()).group(1)
def font(name, size, weight=None):
    f = ImageFont.truetype(os.path.join(H, 'fonts', name), size)
    if weight: f.set_variation_by_axes([weight])
    return f
BG, CARD, LINE, INK, MUTED, ORANGE, GREEN, PURPLE, STAR, DARK = '#14171B', '#1C2026', '#30363E', '#E7E9EC', '#A6AEB8', '#F68712', '#5BD08A', '#B78CF5', '#F6B312', '#1A1412'
S = 2                                    # supersample for smooth text and edges
im = Image.new('RGB', (1200 * S, 630 * S), BG); d = ImageDraw.Draw(im)
P = lambda pts, ox, oy, k: [(ox + x * k, oy + y * k) for x, y in pts]

def fox(ox, oy, k):
    head = [(50, 22), (68, 24), (82, 32), (89, 42), (91, 54), (88, 64), (81, 73), (50, 96), (19, 73), (12, 64), (9, 54), (11, 42), (18, 32), (32, 24)]
    cheek = [(9, 56), (22, 58), (36, 66), (44, 80), (50, 96), (19, 73), (12, 65)]
    for ear, inner in (([(12, 6), (42, 32), (16, 48)], [(19, 17), (33, 30), (21, 38)]), ([(88, 6), (58, 32), (84, 48)], [(81, 17), (67, 30), (79, 38)])):
        d.polygon(P(ear, ox, oy, k), fill=ORANGE); d.polygon(P(inner, ox, oy, k), fill=DARK)
    d.polygon(P(head, ox, oy, k), fill=ORANGE)
    d.polygon(P(cheek, ox, oy, k), fill='#FFFFFF'); d.polygon(P([(100 - x, y) for x, y in cheek], ox, oy, k), fill='#FFFFFF')
    d.polygon(P([(43, 85), (50, 82), (57, 85), (50, 96)], ox, oy, k), fill=DARK)
    for cx in (35, 65):
        d.ellipse([ox + (cx - 5.5) * k, oy + 49.5 * k, ox + (cx + 5.5) * k, oy + 60.5 * k], fill=DARK)

def star(ox, oy, k):                     # the star of app.js (viewBox 24)
    d.polygon(P([(12, 2.5), (14.9, 8.7), (21.5, 9.5), (16.6, 14.1), (17.9, 20.7), (12, 17.4), (6.1, 20.7), (7.4, 14.1), (2.5, 9.5), (9.1, 8.7)], ox, oy, k), fill=STAR)

def stroke(pts, ox, oy, k, col, w):      # a line with round ends and corners
    q = P(pts, ox, oy, k); d.line(q, fill=col, width=round(w), joint='curve')
    for x, y in q: d.ellipse([x - w / 2, y - w / 2, x + w / 2, y + w / 2], fill=col)

def icon(name, ox, oy, k, fill):         # the game icons of app.js (viewBox 24): white lines with one orange part
    w = 2 * k
    if name == 'sprint':
        d.ellipse([ox + 4.5 * k, oy + 6 * k, ox + 19.5 * k, oy + 21 * k], outline=INK, width=round(w))
        stroke([(10, 2.5), (14, 2.5)], ox, oy, k, INK, w); stroke([(12, 2.5), (12, 6)], ox, oy, k, INK, w); stroke([(12, 13.5), (15.5, 10)], ox, oy, k, ORANGE, w)
    elif name == 'climb':
        stroke([(2, 21), (7, 21), (7, 16), (12, 16), (12, 11), (17, 11), (17, 6), (22, 6)], ox, oy, k, INK, w)
        stroke([(4, 12), (8, 8)], ox, oy, k, ORANGE, w); stroke([(8, 12), (8, 8), (4, 8)], ox, oy, k, ORANGE, w)
    elif name == 'race':
        stroke([(5, 22), (5, 3)], ox, oy, k, INK, w); stroke([(5, 4), (19, 4), (15.5, 8.5), (19, 13), (5, 13)], ox, oy, k, ORANGE, w)
    elif name == 'bal':
        d.ellipse([ox + 5.5 * k, oy + 2.5 * k, ox + 18.5 * k, oy + 16 * k], outline=ORANGE, width=round(w))
        stroke([(12, 16), (12, 17.5), (11.2, 18.6), (11, 19.5), (11.2, 20.4), (12, 21.5)], ox, oy, k, INK, w)
    elif name == 'mem':
        d.rounded_rectangle([ox + 3 * k, oy + 6 * k, ox + 13 * k, oy + 20 * k], radius=2 * k, outline=INK, width=round(w))
        d.rounded_rectangle([ox + 11 * k, oy + 3 * k, ox + 21 * k, oy + 17 * k], radius=2 * k, fill=fill, outline=ORANGE, width=round(w))

# left: name and what it is, as in the other Sly share images
x0 = 72 * S
mono = font('spacemono700.woff2', 21 * S); tx = x0
for ch in 'MATHS · PRIVATE · IN YOUR BROWSER':
    d.text((tx, 132 * S), ch, font=mono, fill=MUTED); tx += d.textlength(ch, font=mono) + 3 * S
big = font('manrope.woff2', 118 * S, 800)
d.text((x0 - 4 * S, 162 * S), 'Sly', font=big, fill=ORANGE)
d.text((x0 - 4 * S + d.textlength('Sly', font=big), 162 * S), 'Math', font=big, fill=INK)
f = font('manrope.woff2', 34 * S, 700)
d.text((x0, 324 * S), 'Maths practice and games', font=f, fill=INK)
d.text((x0, 368 * S), 'for kids aged 4 to 14', font=f, fill=INK)
small = font('manrope.woff2', 27 * S, 500)
d.text((x0, 430 * S), 'No account · no cookies', font=small, fill=MUTED)
d.text((x0, 468 * S), 'Nothing leaves your browser', font=small, fill=MUTED)
um = font('spacemono700.woff2', 24 * S)
d.text((x0, 528 * S), URL, font=um, fill=INK)
d.rectangle([x0, 564 * S, x0 + d.textlength(URL, font=um), 567 * S], fill=ORANGE)

# right: three stars, a sum with answer buttons, the fox, and the five games
x1, y1, w, h = 742 * S, 128 * S, 378 * S, 330 * S
for i in range(3): star(x1 + i * 42 * S, y1 - 50 * S, 1.5 * S)
d.rounded_rectangle([x1, y1, x1 + w, y1 + h], radius=22 * S, fill=CARD, outline=LINE, width=2 * S)
f = font('manrope.woff2', 68 * S, 800)
parts = [('7', INK), (' × ', PURPLE), ('8', INK), (' = ', MUTED), ('?', ORANGE)]
tw = sum(d.textlength(t, font=f) for t, _ in parts); x = x1 + (w - tw) / 2
for t, c in parts:
    d.text((x, y1 + 40 * S), t, font=f, fill=c); x += d.textlength(t, font=f)
f = font('manrope.woff2', 38 * S, 800)
for i, (t, ok) in enumerate((('54', 0), ('56', 1), ('63', 0), ('15', 0))):
    bx, by = x1 + 28 * S + (i % 2) * 166 * S, y1 + 148 * S + (i // 2) * 86 * S
    d.rounded_rectangle([bx, by, bx + 156 * S, by + 74 * S], radius=18 * S, fill=GREEN if ok else BG, outline=GREEN if ok else LINE, width=2 * S)
    d.text((bx + 78 * S - d.textlength(t, font=f) / 2, by + 11 * S), t, font=f, fill=BG if ok else INK)
fox(1010 * S, 22 * S, 1.5 * S)
for i, name in enumerate(('sprint', 'climb', 'race', 'bal', 'mem')):      # Sprint, Climbing tower, Race, Balloons, Memory
    bx, by = x1 + i * 78 * S, y1 + h + 20 * S
    d.rounded_rectangle([bx, by, bx + 66 * S, by + 66 * S], radius=16 * S, fill=CARD, outline=LINE, width=2 * S)
    icon(name, bx + 12.6 * S, by + 12.6 * S, 1.7 * S, CARD)

out = os.path.join(H, '..', 'site', URL.rsplit('/', 1)[1], 'og-image.png')
os.makedirs(os.path.dirname(out), exist_ok=True)
# Octree keeps small coloured parts such as the purple times sign; median cut turned it grey.
im.resize((1200, 630), Image.LANCZOS).quantize(colors=256, method=Image.Quantize.FASTOCTREE, dither=Image.Dither.NONE).save(out, optimize=True)
print('written', os.path.relpath(out, os.path.join(H, '..')), round(os.path.getsize(out) / 1024), 'KB')
