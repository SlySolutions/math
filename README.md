# SlyMath

Maths practice and maths games for children aged 4 to 14, in the browser. A Sly Solutions project (https://slysolutions.nl). Address: https://slysolutions.nl/math/ (https://slysolutions.nl/slymath/ redirects there). Live since 13 December 2026, now version 1.3.

Pick a level, pick the kind of sums, then pick how to work on them: calmly with help, or as a game with time, points and lives.

## What it is

- One self-contained HTML file (about 240 KB): fonts, drawings and sounds are in the page. There are no network requests, no cookies and no trackers. The Content Security Policy is `default-src 'none'`, so the browser itself stops anything from leaving the page.
- Ten levels that follow the Dutch school years: level 1 is age 4 (groep 1, sums up to 5), level 5 is age 8 (sums up to 1000, all tables up to 10), level 10 is age 13 and 14 (negative numbers and decimals).
- Seven choices of sums: add, subtract, add and subtract, multiply, divide, multiply and divide, everything mixed. For multiplying and dividing you can pick the tables yourself (1 to 12).
- Six calm ways to practise, without a timer: pick the answer, type the answer, with pictures (dots in rows of ten), number line (drag the fox, or hop by hop on an empty line), which number is missing, true or false.
- Five games: Sprint (as many as you can in 60 seconds), Climbing tower (the sums keep getting harder, three lives, a timer per sum), Race (against a hare that gets faster when you win), Balloons (pop the right answer, three lives), Memory (match sum and answer). Memory asks at the start how many cards you want: 8, 12, 16, 20, 24, 30, 36 or 48. The level only sets the sums, so a young child can play a large board with easy sums. Stars and the record (the fewest turns) are kept per kind of sum, level and number of cards. A board that does not fit on the screen in one go is marked "scroll".
- Mistakes are fine: a second try with a hint (a picture, or the sum in steps), then the answer. Sums that went wrong come back more often. Every round gives one to three stars.
- Progress per player: stars, rounds, right first time per kind of sum, and a times table map that shows which facts go well. Several players can share one device; a name is optional.
- Latest rounds: the progress card shows the last eight rounds. Every round and every sum is kept, up to 4000 rounds per player.
- Share a score: after every round you can copy a link with the game, the level, the score and the sums of that round. Whoever opens the link sees the result and can play the same. The name is in the link only if it was filled in.
- Keep and take along: a link with the name, level, stars, records and times table map of a player (under 2000 characters), and a CSV file with every round and every sum of all players. Put the CSV file back by dropping it on the page or choosing it. When restoring, the highest of each number stays and a round is never added twice.
- A calm screen: the sum and the answers always stay in the same place. Pictures and hints sit under the bar with the fox. A long sum gets smaller instead of breaking over two lines.
- Dutch and English (division is written `:` in Dutch and `÷` in English, decimals with a comma or a point). Themes: auto, light, dark and nerd, in the slysolutions.nl style.
- Reading sums aloud is offered only when the browser has a voice that lives on the device itself, so no text goes to a speech server.

Everything is kept in local storage: settings and totals in `slymath_v1`, the rounds in `slymath_v1_h`. The theme (`bb_theme`) is shared with the other Sly apps. A link carries its data after the `#`; a browser never sends that part to a server. The page removes it from the address bar right after opening.

## The CSV file

One line per sum, with its round in front: date, time, player, round, form, sums, level, tables, stars, score, duration in seconds, number, a, operation, b, answer, first try right or wrong, seconds, level of the sum, and for Memory the number of cards. Dutch: semicolon as separator and a decimal comma. English: comma as separator and a decimal point. Restoring reads both. Editing the file in a spreadsheet and saving it again can change its shape; lines that do not fit are skipped and counted.

## Build

```bash
python3 src/build.py
```

Reads `src/app_template.html` and `src/app.js`, inlines the fonts and the logo, computes the CSP hashes and writes `site/math/index.html`. It also writes `site/math-upload.zip`.

```bash
python3 src/make_og.py
```

Writes the share image `site/math/og-image.png` (needs Pillow). The address in the picture and the folder it is written to follow the canonical link in `src/app_template.html`. Run it before `build.py` so the zip holds the new image.

## Deploy

The page runs at `/math/`: folder `public_html/math/` with `index.html` and `og-image.png`, uploaded one by one through cPanel File Manager so no zip stays on the server. A new version: upload `site/math/index.html` to that folder with "Overwrite existing files" ticked, and `site/math/og-image.png` too when the picture changed.

The first address was `/slymath/` (13 December 2026). It now answers with a 301 from a `.htaccess` in that folder (kept in `Apps/sly-lab/redirects/slymath/`). A score link or save link keeps working on both addresses: the server passes on the part after `?`, and the browser puts the part after `#` back behind the new address. Players, rounds and settings (`slymath_v1` and `slymath_v1_h` in local storage) belong to the domain, not to the path, so they are still there at the new address.

On another server in one go: put `site/math-upload.zip` in the web folder, choose Extract, and the folder `math/` is in place. Delete the zip afterwards.

## Files

- `src/app_template.html`: page, styles, design tokens.
- `src/app.js`: texts (NL and EN), sum generators per level, the ways to practise, the games, progress, links and CSV.
- `src/build.py`, `src/make_og.py`: build and share image.
- `docs/BESLISSINGEN.md`: decisions, reasons and rejected alternatives (Dutch).

## Not done yet

Own git repository on GitHub, installable app (manifest and service worker), extra subjects (clock, money, fractions, percentages), a printable worksheet.

## License

CC BY-NC-SA 4.0, see `LICENSE` and `NOTICE`. The name SlyMath and the Sly Solutions logo are not covered by that license.
