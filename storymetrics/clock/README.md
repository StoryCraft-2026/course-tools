# Storymetrics™ Story Clock™ renderer

Draws the Story Clock from data. The Google Sheet "Story Clock Data"
(1zYfhJn57gCAvCKqwdv_UBiV_uKHYzDvBImC-KL1QeTQ, Drive folder "Story Clock Build") is the source of truth;
`clock-data.json` is its local copy.

- `npm install` — fonts (Mulish, Cormorant SC), embedded into the SVG.
- `python3 pull.py` — rebuild `clock-data.json` from the sheet (save each tab's values as `sheet/<Tab>.json` first).
- `python3 render_night.py none out.svg` — **locked website/deck look** (Jan 1, 2027), all stars white.
  `python3 render_night.py <beat id> out.svg` — same, with the gold progress arc to that beat (e.g. `threshold`).
- `python3 render.py <preset> out.svg` — cream teaching version; presets (full, public, major, major_dots, postures) live in the data.
- `H=<height> python3 shot.py file.svg` — PNG via Chrome (night: H=1560; cream: 1660).
- `seed.py` — one-off: how the data was first seeded from `../public/content.json` plus Luca's Jan 1 rulings.
