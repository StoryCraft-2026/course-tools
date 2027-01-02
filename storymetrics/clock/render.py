"""Render the Storymetrics Story Clock from clock-data.json.
Usage: python3 render.py PRESET [out.svg]   (presets live in the data; layer names in README tab)"""
import os
BASE = os.path.dirname(os.path.abspath(__file__))
import json, math, sys, base64, html

D = json.load(open(os.path.join(BASE, 'clock-data.json')))
preset = sys.argv[1] if len(sys.argv) > 1 else 'full'
out = sys.argv[2] if len(sys.argv) > 2 else f'clock-{preset}.svg'
P = next(p for p in D['presets'] if p['name'] == preset)
ON = set(P['on'].split())
T = {t['type']: t for t in D['types']}

W, H = 2400, 1660
cx, cy, R = 1200, 850, 500
BG, DISC, RIM = '#F3E9D2', '#F6E7C6', '#1F2A5C'
NUM, POST, ACT, SEQ = '#8E1B1B', '#35308A', '#C41E1E', '#0E7A4A'

def font(fam, w, f):
    b = base64.b64encode(open(os.path.join(BASE, 'node_modules', '@fontsource', f), 'rb').read()).decode()
    return f"@font-face{{font-family:'{fam}';font-weight:{w};src:url(data:font/woff2;base64,{b}) format('woff2')}}"
FONTS = ''.join([
    font('Mulish', 400, 'mulish/files/mulish-latin-400-normal.woff2'),
    font('Mulish', 600, 'mulish/files/mulish-latin-600-normal.woff2'),
    font('Mulish', 800, 'mulish/files/mulish-latin-800-normal.woff2'),
    font('CormSC', 700, 'cormorant-sc/files/cormorant-sc-latin-700-normal.woff2'),
])

def pt(pct, r):
    a = math.radians(pct * 3.6)
    return cx + r * math.sin(a), cy - r * math.cos(a)
def esc(s): return html.escape(s, quote=True)
def dash(kind, w):
    return {'solid': '', 'dashed': f' stroke-dasharray="{w*5:.0f} {w*4:.0f}"', 'dotted': f' stroke-dasharray="{w*1.5:.1f} {w*3:.1f}"'}[kind]

S = []  # svg parts
S.append(f'<rect width="{W}" height="{H}" fill="{BG}"/>')

# ---------- disc
S.append(f'<circle cx="{cx}" cy="{cy}" r="{R}" fill="{DISC}"/>')

beats = D['beats']
def visible(b):
    t = T[b['type']]
    return t['layer'] in ON or (b['type'] == 'END' and 'frame' in ON)

# ---------- sequences (inner green band)
if 'sequences' in ON:
    rr = R * 0.92
    for s in D['sequences']:
        a0, a1 = s['start'] + 0.6, s['end'] - 0.6
        x0, y0 = pt(a0, rr); x1, y1 = pt(a1, rr)
        large = 1 if (a1 - a0) > 50 else 0
        pid = 'seq_' + s['name']
        S.append(f'<path id="{pid}" d="M{x0:.1f},{y0:.1f} A{rr},{rr} 0 {large} 1 {x1:.1f},{y1:.1f}" fill="none" stroke="{SEQ}" stroke-width="3" marker-end="url(#arrG)" opacity="0.85"/>')
        # text on a slightly smaller arc; flip on the bottom half so it reads left to right
        mid = (s['start'] + s['end']) / 2
        rt = R * 0.875
        if 25 < mid < 75:
            tx0, ty0 = pt(s['end'], rt); tx1, ty1 = pt(s['start'], rt)
            S.append(f'<path id="{pid}_t" d="M{tx0:.1f},{ty0:.1f} A{rt},{rt} 0 0 0 {tx1:.1f},{ty1:.1f}" fill="none"/>')
            rt2 = R * 0.895
        else:
            tx0, ty0 = pt(s['start'], rt); tx1, ty1 = pt(s['end'], rt)
            S.append(f'<path id="{pid}_t" d="M{tx0:.1f},{ty0:.1f} A{rt},{rt} 0 0 1 {tx1:.1f},{ty1:.1f}" fill="none"/>')
        S.append(f'<text font-family="Mulish" font-weight="800" font-size="17" letter-spacing="3" fill="{SEQ}"><textPath href="#{pid}_t" startOffset="50%" text-anchor="middle">{esc(s["name"].upper())}</textPath></text>')

# ---------- sector boundary lines
if 'sector_lines' in ON:
    for s in D['sectors']:
        if s['start'] == 0: continue
        x, y = pt(s['start'], R)
        S.append(f'<line x1="{cx}" y1="{cy}" x2="{x:.1f}" y2="{y:.1f}" stroke="#2F52C4" stroke-width="2.2"/>')

# ---------- beat lines (minor first, majors on top)
order = {'PV': 0, 'RB': 1, 'FT': 2, 'GT': 3, 'SB': 4, 'END': 5, 'MB': 6}
for b in sorted(beats, key=lambda b: order[b['type']]):
    if not visible(b) or b['type'] == 'END': continue
    t = T[b['type']]
    x, y = pt(b['pct'], R)
    S.append(f'<line x1="{cx}" y1="{cy}" x2="{x:.1f}" y2="{y:.1f}" stroke="{t["color"]}" stroke-width="{t["weight"]*1.3:.1f}"{dash(t["line"], t["weight"])} stroke-linecap="round"/>')

# start line (dotted, beyond the rim to the flag)
S.append(f'<line x1="{cx}" y1="{cy}" x2="{cx}" y2="{cy-R-120}" stroke="#2B2B2B" stroke-width="2" stroke-dasharray="2 3"/>')
S.append(f'<path d="M{cx},{cy-R-122} l22,8 l-22,8 z" fill="{ACT}"/>')

# ---------- rim
S.append(f'<circle cx="{cx}" cy="{cy}" r="{R}" fill="none" stroke="{RIM}" stroke-width="4"/>')

# ---------- sector labels
if 'sectors' in ON:
    for s in D['sectors']:
        mid = (s['start'] + s['end']) / 2
        width = s['end'] - s['start']
        if width < 6:  # narrow: numeral + posture along the radius
            x, y = pt(mid, R * 0.50)
            ang = mid * 3.6 - 90
            S.append(f'<g transform="translate({x:.1f},{y:.1f}) rotate({ang:.1f})"><text font-family="Mulish" font-weight="600" font-size="22" fill="{POST}" text-anchor="middle" dy="7">{esc(s["posture"])}</text></g>')
            x2, y2 = pt(mid, R * 0.80)
            S.append(f'<text x="{x2:.1f}" y="{y2+10:.1f}" font-family="CormSC" font-weight="700" font-size="30" fill="{NUM}" text-anchor="middle">{esc(s["roman"])}</text>')
            continue
        x, y = pt(mid, R * 0.70)
        if s['roman'] == 'Status Quo':
            S.append(f'<text x="{x:.1f}" y="{y-30:.1f}" font-family="CormSC" font-weight="700" font-size="52" fill="{NUM}" text-anchor="middle">Status</text>')
            S.append(f'<text x="{x:.1f}" y="{y+16:.1f}" font-family="CormSC" font-weight="700" font-size="52" fill="{NUM}" text-anchor="middle">Quo</text>')
            S.append(f'<text x="{x:.1f}" y="{y+50:.1f}" font-family="Mulish" font-weight="600" font-size="28" fill="{POST}" text-anchor="middle">{esc(s["posture"])}</text>')
        else:
            S.append(f'<text x="{x:.1f}" y="{y+6:.1f}" font-family="CormSC" font-weight="700" font-size="84" fill="{NUM}" text-anchor="middle">{esc(s["roman"])}</text>')
            S.append(f'<text x="{x:.1f}" y="{y+40:.1f}" font-family="Mulish" font-weight="600" font-size="28" fill="{POST}" text-anchor="middle">{esc(s["posture"])}</text>')
            if s['subtitle']:
                S.append(f'<text x="{x:.1f}" y="{y+70:.1f}" font-family="Mulish" font-weight="600" font-style="italic" font-size="24" fill="{POST}" text-anchor="middle">{esc(s["subtitle"])}</text>')

# ---------- markers
def star(x, y, r, fill='#FFFFFF'):
    p = []
    for i in range(16):
        rad = r if i % 2 == 0 else r * 0.42
        a = math.radians(i * 22.5)
        p.append(f'{x + rad*math.sin(a):.1f},{y - rad*math.cos(a):.1f}')
    return f'<polygon points="{" ".join(p)}" fill="{fill}" stroke="#2B2B2B" stroke-width="1.6"/>'
for b in beats:
    x, y = pt(b['pct'], R)
    if b['type'] == 'MB' and 'major' in ON:
        S.append(f'<circle cx="{x:.1f}" cy="{y:.1f}" r="15" fill="#FFFFFF" opacity="0.55"/>' + star(x, y, 17))
    elif 'minor_as_dots' in ON and b['type'] in ('SB', 'RB', 'PV', 'GT', 'FT'):
        t = T[b['type']]
        rad = 7 if b['type'] in ('SB', 'RB') else 5
        S.append(f'<circle cx="{x:.1f}" cy="{y:.1f}" r="{rad}" fill="{t["color"]}" stroke="#FFFFFF" stroke-width="1.5"/>')

# ---------- beat labels with collision handling per side
BASE = 23
labels = []
for b in beats:
    if not visible(b) or b['type'] == 'END': continue
    t = T[b['type']]
    if b['id'] == 'ponr':
        S.append(f'<text x="{cx}" y="{cy+R+52}" font-family="Mulish" font-weight="800" font-size="{BASE*t["label_size"]:.1f}" fill="#2B2B2B" text-anchor="middle">50%</text>')
        S.append(f'<text x="{cx}" y="{cy+R+86}" font-family="Mulish" font-weight="800" font-size="{BASE*t["label_size"]:.1f}" fill="#2B2B2B" text-anchor="middle">Point of No Return</text>')
        continue
    fs = BASE * t['label_size']
    side = 1 if b['pct'] <= 50 else -1
    off = 22 if b['type'] == 'MB' else 16
    rl = R + off
    dy = -rl * math.cos(math.radians(b['pct'] * 3.6))
    labels.append(dict(b=b, t=t, fs=fs, side=side, want=cy + dy, rl=rl))

def relax(items, top, bottom):
    items.sort(key=lambda l: l['want'])
    clusters = [[l] for l in items]
    def h(l): return l['fs'] * 1.22
    def place(c):
        tot = sum(h(l) for l in c)
        start = sum(l['want'] for l in c) / len(c) - tot / 2 + h(c[0]) / 2
        start = max(top, min(start, bottom - tot))
        y = start
        for l in c:
            l['y'] = y; y += h(l)
    for c in clusters: place(c)
    merged = True
    while merged:
        merged = False
        for i in range(len(clusters) - 1):
            a, b = clusters[i], clusters[i + 1]
            if a[-1]['y'] + h(a[-1]) > b[0]['y']:
                clusters[i] = a + b; del clusters[i + 1]; place(clusters[i]); merged = True; break
for side in (1, -1):
    relax([l for l in labels if l['side'] == side], cy - R - 95, cy + R + 14)

for l in labels:
    b, t, y = l['b'], l['t'], l['y']
    dyy = y - cy
    rl = l['rl']
    if abs(dyy) < rl:
        x = cx + l['side'] * math.sqrt(rl * rl - dyy * dyy)
    else:
        x = cx + l['side'] * 18
    if abs(dyy) >= rl * 0.985 and b['pct'] not in (0,):
        x = cx + l['side'] * max(18, math.sqrt(max(0, rl*rl - (rl*0.985)**2)))
    bx, by = pt(b['pct'], R)
    if math.hypot(x - bx, y - by) > 60:
        S.append(f'<line x1="{bx:.1f}" y1="{by:.1f}" x2="{x - l["side"]*4:.1f}" y2="{y:.1f}" stroke="{t["color"]}" stroke-width="1" opacity="0.5"/>')
    anchor = 'start' if l['side'] == 1 else 'end'
    fill = '#2B2B2B' if b['type'] == 'MB' else t['color']
    if b['type'] == 'PV': fill = '#7A7C88'
    S.append(f'<text x="{x:.1f}" y="{y + l["fs"]*0.35:.1f}" font-family="Mulish" font-weight="{t["label_weight"]}" font-size="{l["fs"]:.1f}" fill="{fill}" text-anchor="{anchor}">{esc(b["label"])}</text>')

# ---------- frame: STORY START / THE END
if 'frame' in ON:
    S.append(f'<text x="{cx+30}" y="{cy-R-100}" font-family="Mulish" font-weight="800" font-size="34" fill="#2B2B2B">STORY START</text>')
    S.append(f'<text x="{cx-22}" y="{cy-R-100}" font-family="Mulish" font-weight="800" font-size="34" fill="#2B2B2B" text-anchor="end">THE END</text>')

# ---------- acts: labels on an outer ellipse, red arrows between them
if 'acts' in ON:
    rx, ry = R * 2.08, R * 1.42
    def ep(pct):
        a = math.radians(pct * 3.6)
        return cx + rx * math.sin(a), cy - ry * math.cos(a)
    def earc(p0, p1):
        pts = []
        n = 40
        for i in range(n + 1):
            x, y = ep(p0 + (p1 - p0) * i / n); pts.append(f'{x:.1f},{y:.1f}')
        return 'M' + ' L'.join(pts)
    mids = [12.5, 37.5, 62.5, 87.5]
    gaps = [(17.5, 30.5), (44.5, 56), (69, 81)]
    for a0, a1 in gaps:
        S.append(f'<path d="{earc(a0, a1)}" fill="none" stroke="{ACT}" stroke-width="3.2" marker-end="url(#arrR)"/>')
    xa, ya = ep(12.5)
    S.append(f'<path d="M{cx+265},{cy-R-112} Q{xa-40:.0f},{cy-R-112} {xa-60:.0f},{ya-100:.0f}" fill="none" stroke="{ACT}" stroke-width="3.2" marker-end="url(#arrR)"/>')
    xd, yd = ep(87.5)
    S.append(f'<path d="M{xd+60:.0f},{yd-100:.0f} Q{xd+40:.0f},{cy-R-112} {cx-195},{cy-R-112}" fill="none" stroke="{ACT}" stroke-width="3.2" marker-end="url(#arrR)"/>')
    for a, m in zip(D['acts'], mids):
        x, y = ep(m)
        S.append(f'<text x="{x:.1f}" y="{y-14:.1f}" font-family="CormSC" font-weight="700" font-size="60" fill="{ACT}" text-anchor="middle">Act {esc(a["roman"])}</text>')
        S.append(f'<text x="{x:.1f}" y="{y+40:.1f}" font-family="CormSC" font-weight="700" font-size="60" fill="{ACT}" text-anchor="middle">{esc(a["name"])}</text>')
        S.append(f'<text x="{x:.1f}" y="{y+76:.1f}" font-family="CormSC" font-weight="700" font-size="32" fill="{ACT}" text-anchor="middle">{esc(a["range_label"])}</text>')

S.append(f'<text x="{W-60}" y="{H-36}" font-family="Mulish" font-weight="600" font-size="20" fill="#444" text-anchor="end">© StoryCraft Academy Inc – Storymetrics™ – Story Clock™ – Luca Ceccarelli</text>')

defs = (f'<defs><style>{FONTS}</style>'
        f'<marker id="arrR" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto"><path d="M0,0 L10,5 L0,10 z" fill="{ACT}"/></marker>'
        f'<marker id="arrG" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="4" markerHeight="4" orient="auto"><path d="M0,0 L10,5 L0,10 z" fill="{SEQ}"/></marker></defs>')
svg = f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {W} {H}" width="{W}" height="{H}">{defs}{"".join(S)}</svg>'
open(out, 'w').write(svg)
print(out, len(svg))
