#!/usr/bin/env python3
"""SlyMath icon: writes icon-touch.png (180x180, full square) and icon-tab.png (64x64, rounded, transparent corners)
next to this script. build.py inlines both in the page as data URLs, so the browser tab and a shortcut on a phone
show the icon without an extra request, and the icon travels along when the page is saved and opened locally.

SlyMath is also an installable app, and a manifest can only point to files. So the same drawing is written to
../site/math/ as well: icon-192.png and icon-512.png (rounded tile) and icon-maskable-512.png (full square, the
drawing inside the circle of 80 percent that Android may cut out of it).

The drawing: the fox of the app (the shapes of foxInner in app.js, as in make_og.py) in front of a plus and a minus
sign. The fox is whole and on top; the signs stand beside its chin, the plus in orange against the white cheek, the
minus in the light ink colour. The signs sit on a 16 pixel grid with bars two pixels thick, so they stay sharp at
16 pixels in a browser tab."""
import math, os
from PIL import Image, ImageDraw, ImageFilter
H = os.path.dirname(os.path.abspath(__file__))
BG, INK, ORANGE = '#14171B', '#E7E9EC', '#F68712'
S = 8                                    # supersample for smooth edges

def stroke(d, pts, w, fill):
    """A line through pts with round ends."""
    d.line(pts, fill=fill, width=round(w))
    for x, y in pts:
        d.ellipse([x - w / 2, y - w / 2, x + w / 2, y + w / 2], fill=fill)

def fox(d, P, q):
    """The fox (viewBox 100) through the mapping P; q is the number of pixels per unit."""
    poly = lambda pts, fill: d.polygon([P(x, y) for x, y in pts], fill=fill)
    poly([(12, 6), (42, 32), (16, 48)], ORANGE); poly([(88, 6), (58, 32), (84, 48)], ORANGE)            # ears
    poly([(19, 17), (33, 30), (21, 38)], BG); poly([(81, 17), (67, 30), (79, 38)], BG)
    top = [(50 + 41 * math.cos(math.radians(180 + a)), 54 + 32 * math.sin(math.radians(180 + a))) for a in range(0, 181, 6)]
    poly(top + [(88, 66), (81, 73), (50, 96), (19, 73), (12, 66)], ORANGE)                              # head
    cheek = [(9, 56), (20, 59), (32, 67), (42, 80), (50, 96), (19, 73), (12, 66)]
    poly(cheek, INK); poly([(100 - x, y) for x, y in cheek], INK)
    poly([(43, 85), (50, 82.5), (57, 85), (50, 96)], BG)                                                # nose
    for cx in (35, 65):                                                                                 # eyes, a little larger than in the app
        x, y = P(cx, 55)
        d.ellipse([x - 6.5 * q, y - 6.5 * q, x + 6.5 * q, y + 6.5 * q], fill=BG)

def draw(size, rounded, k):
    """One icon of size x size pixels. rounded: dark tile with round corners on a transparent ground; otherwise a
    full dark square (phones cut their own shape out of it). k: the share of the icon that the drawing takes."""
    n = size * S
    im = Image.new('RGBA', (n, n), (0, 0, 0, 0) if rounded else BG)
    d = ImageDraw.Draw(im)
    if rounded:
        d.rounded_rectangle([0, 0, n - 1, n - 1], radius=n * 0.22, fill=BG)
    U = lambda v: ((1 - k) / 2 + v / 16 * k) * n        # a position on the 16 pixel grid, in pixels
    u = n / 16 * k                                      # one grid pixel
    # The signs, behind the fox: plus at the lower left, minus at the lower right, both 6 long and 2 thick.
    stroke(d, [(U(2), U(12)), (U(6), U(12))], 2 * u, ORANGE)
    stroke(d, [(U(4), U(10)), (U(4), U(14))], 2 * u, ORANGE)
    stroke(d, [(U(10), U(12)), (U(14), U(12))], 2 * u, INK)
    # The fox, 78 percent of the width, at the top, with a thin dark edge that keeps it apart from the signs.
    q = 0.78 * 16 / 100 * u
    P = lambda x, y: (U(1.76) + x * q, U(0.5) + (y - 6) * q)
    layer = Image.new('RGBA', (n, n), (0, 0, 0, 0))
    fox(ImageDraw.Draw(layer), P, q)
    edge = Image.new('RGBA', (n, n), BG)
    edge.putalpha(layer.getchannel('A').filter(ImageFilter.GaussianBlur(0.35 * u)).point(lambda v: 255 if v > 24 else 0))
    im.alpha_composite(edge)
    im.alpha_composite(layer)
    return im.resize((size, size), Image.LANCZOS)

SITE = os.path.join(H, '..', 'site', 'math')
ICONS = (                                # file, pixels, rounded tile, share of the icon the drawing takes
    (os.path.join(H, 'icon-touch.png'), 180, False, 0.76),
    (os.path.join(H, 'icon-tab.png'), 64, True, 1.0),
    (os.path.join(SITE, 'icon-192.png'), 192, True, 0.90),
    (os.path.join(SITE, 'icon-512.png'), 512, True, 0.90),
    # The ear tips are the furthest from the centre: at 0.70 they stay inside the circle of 80 percent.
    (os.path.join(SITE, 'icon-maskable-512.png'), 512, False, 0.70),
)
for out, size, rounded, k in ICONS:
    im = draw(size, rounded, k)
    if not rounded:
        im = im.convert('RGB')
    im.save(out, optimize=True)
    print('written', os.path.relpath(out, os.path.join(H, '..')), os.path.getsize(out), 'bytes')
