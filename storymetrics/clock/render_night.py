"""Night theme draft (matches the I.E. workbook cover / deck): navy field, glowing four-point stars,
thin white ring, gold progress arc to a highlighted beat. Same clock-data.json as render.py.
Usage: python3 render_night.py [highlight_beat_id] [out.svg]"""
import os
BASE = os.path.dirname(os.path.abspath(__file__))
import json, math, sys, base64, html
D = json.load(open(os.path.join(BASE, 'clock-data.json')))
HL = sys.argv[1] if len(sys.argv) > 1 else 'threshold'
out = sys.argv[2] if len(sys.argv) > 2 else 'night.svg'
W, H = 2400, 1560
cx, cy, R = 1200, 780, 480
NAVY, GOLD, LAV, WHITE = '#1F2A5C', '#C8973F', '#B9C2F0', '#FFFFFF'
def font(fam, w, f):
    b = base64.b64encode(open(os.path.join(BASE, 'node_modules', '@fontsource', f), 'rb').read()).decode()
    return f"@font-face{{font-family:'{fam}';font-weight:{w};src:url(data:font/woff2;base64,{b}) format('woff2')}}"
FONTS = ''.join([font('Mulish', 400, 'mulish/files/mulish-latin-400-normal.woff2'),
                 font('Mulish', 600, 'mulish/files/mulish-latin-600-normal.woff2'),
                 font('Mulish', 800, 'mulish/files/mulish-latin-800-normal.woff2'),
                 font('CormSC', 700, 'cormorant-sc/files/cormorant-sc-latin-700-normal.woff2')])
def pt(p, r):
    a = math.radians(p * 3.6); return cx + r * math.sin(a), cy - r * math.cos(a)
def esc(s): return html.escape(s)
def star4(x, y, r, fill=WHITE):
    k = r * 0.22
    return (f'<path d="M{x},{y-r} Q{x+k},{y-k} {x+r},{y} Q{x+k},{y+k} {x},{y+r} Q{x-k},{y+k} {x-r},{y} Q{x-k},{y-k} {x},{y-r}Z" fill="{fill}"/>')
S = []
S.append(f'<rect width="{W}" height="{H}" fill="{NAVY}"/>')
S.append(f'<circle cx="{cx}" cy="{cy}" r="{R*1.25}" fill="url(#core)"/>')
# faint background starfield (deterministic)
import random; random.seed(7)
for _ in range(140):
    x, y = random.uniform(0, W), random.uniform(0, H)
    if math.hypot(x - cx, y - cy) < R * 1.05: continue
    S.append(f'<circle cx="{x:.0f}" cy="{y:.0f}" r="{random.choice([0.8,1,1.2,1.6])}" fill="{WHITE}" opacity="{random.uniform(.15,.5):.2f}"/>')
# acts: four distinct segments on one outer ring, names along them
ra, rt = R * 1.46, R * 1.51
for a in D['acts']:
    a0, a1 = a['start'] + 0.8, a['end'] - 0.8
    x0, y0 = pt(a0, ra); x1, y1 = pt(a1, ra)
    S.append(f'<path d="M{x0:.1f},{y0:.1f} A{ra},{ra} 0 0 1 {x1:.1f},{y1:.1f}" fill="none" stroke="{LAV}" stroke-opacity=".45" stroke-width="2.2"/>')
    mid = (a['start'] + a['end']) / 2
    if 25 < mid < 75:
        rr = rt + 14; tx0, ty0 = pt(a['end'] - 1, rr); tx1, ty1 = pt(a['start'] + 1, rr); sw = 0
    else:
        rr = rt; tx0, ty0 = pt(a['start'] + 1, rr); tx1, ty1 = pt(a['end'] - 1, rr); sw = 1
    S.append(f'<path id="act{a["roman"]}" d="M{tx0:.1f},{ty0:.1f} A{rr},{rr} 0 0 {sw} {tx1:.1f},{ty1:.1f}" fill="none"/>')
    S.append(f'<text font-family="Mulish" font-weight="800" font-size="22" letter-spacing="7" fill="{GOLD}"><textPath href="#act{a["roman"]}" startOffset="50%" text-anchor="middle">ACT {a["roman"]} · {esc(a["name"].upper())}</textPath></text>')
# sector boundary spokes, very faint
for s in D['sectors']:
    x, y = pt(s['start'], R)
    S.append(f'<line x1="{cx}" y1="{cy}" x2="{x:.1f}" y2="{y:.1f}" stroke="{WHITE}" stroke-opacity=".10" stroke-width="1.5"/>')
# ring
S.append(f'<circle cx="{cx}" cy="{cy}" r="{R}" fill="none" stroke="{WHITE}" stroke-opacity=".55" stroke-width="2.2"/>')
S.append(f'<circle cx="{cx}" cy="{cy}" r="{R-10}" fill="none" stroke="{WHITE}" stroke-opacity=".12" stroke-width="1"/>')
# sector labels: dim numeral stacked directly above the posture name (radial stack for the narrow top sectors)
for q in D['sectors']:
    mid = (q['start'] + q['end']) / 2
    narrow = q['end'] - q['start'] < 6
    if narrow:
        x, y = pt(mid, R * 0.865)
        S.append(f'<text x="{x:.1f}" y="{y+7:.1f}" font-family="Mulish" font-weight="600" font-size="19" fill="{LAV}" fill-opacity=".75" text-anchor="middle">{esc(q["posture"])}</text>')
        x, y = pt(mid, R * 0.76)
        S.append(f'<text x="{x:.1f}" y="{y+9:.1f}" font-family="CormSC" font-weight="700" font-size="26" fill="{LAV}" fill-opacity=".22" text-anchor="middle">{esc(q["roman"])}</text>')
        continue
    x, y = pt(mid, R * 0.75)
    if q['roman'] != 'Status Quo':
        S.append(f'<text x="{x:.1f}" y="{y-6:.1f}" font-family="CormSC" font-weight="700" font-size="46" fill="{LAV}" fill-opacity=".22" text-anchor="middle">{esc(q["roman"])}</text>')
        S.append(f'<text x="{x:.1f}" y="{y+26:.1f}" font-family="Mulish" font-weight="600" font-size="26" fill="{LAV}" fill-opacity=".75" text-anchor="middle">{esc(q["posture"])}</text>')
    else:
        S.append(f'<text x="{x:.1f}" y="{y+9:.1f}" font-family="Mulish" font-weight="600" font-size="26" fill="{LAV}" fill-opacity=".75" text-anchor="middle">{esc(q["posture"])}</text>')
# gold progress arc from 0 to the highlighted beat
hb = next((b for b in D['beats'] if b['id'] == HL), None)
if hb:
  x1, y1 = pt(hb['pct'], R)
  large = 1 if hb['pct'] > 50 else 0
  S.append(f'<path d="M{cx},{cy-R} A{R},{R} 0 {large} 1 {x1:.1f},{y1:.1f}" fill="none" stroke="{GOLD}" stroke-width="7" stroke-linecap="round"/>')
# beats
for b in D['beats']:
    if b['type'] == 'END': continue
    x, y = pt(b['pct'], R)
    if b['type'] == 'MB':
        hl = b['id'] == HL
        S.append(f'<circle cx="{x:.1f}" cy="{y:.1f}" r="{70 if hl else 34}" fill="url(#{"glowG" if hl else "glowW"})"/>')
        S.append(star4(x, y, 26 if hl else 19))
        name = b['label'].replace('~', '')
        for tok in ('96% ', '90% ', '75%', '50% ', '25% ', '10% '):
            name = name.replace(tok, '')
        name = name.strip()
        pct = '' if b['pct'] == 0 else ('~' if b['pct'] not in (25, 50) else '') + str(b['pct']) + '%'
        col = GOLD if hl else WHITE
        fs = 28 if hl else 25
        if b['pct'] in (0, 50):
            lx, ly = pt(b['pct'], R + 52); anchor = 'middle'
            ly = ly - 18 if b['pct'] == 0 else ly + 12
        else:
            lx, ly = pt(b['pct'], R + 36); anchor = 'start' if b['pct'] < 50 else 'end'
        if pct:
            S.append(f'<text x="{lx:.1f}" y="{ly-6:.1f}" font-family="Mulish" font-weight="800" font-size="19" fill="{GOLD if hl else LAV}" text-anchor="{anchor}">{pct}</text>')
            S.append(f'<text x="{lx:.1f}" y="{ly+22:.1f}" font-family="Mulish" font-weight="800" font-size="{fs}" fill="{col}" text-anchor="{anchor}">{esc(name)}</text>')
        else:
            S.append(f'<text x="{lx:.1f}" y="{ly+9:.1f}" font-family="Mulish" font-weight="800" font-size="{fs}" fill="{col}" text-anchor="{anchor}">{esc(name)}</text>')
    elif b['type'] in ('SB', 'RB'):
        S.append(f'<circle cx="{x:.1f}" cy="{y:.1f}" r="12" fill="url(#glowW)" opacity=".7"/>' + star4(x, y, 8, LAV))
    else:  # gated: small dim points
        S.append(f'<circle cx="{x:.1f}" cy="{y:.1f}" r="3.2" fill="{LAV}" opacity=".55"/>')
# centre title
S.append(f'<text x="{cx}" y="{cy-8}" font-family="Mulish" font-weight="800" font-size="60" fill="{WHITE}" text-anchor="middle">The Story Clock<tspan font-size="30" dy="-26">™</tspan></text>')
S.append(f'<text x="{cx}" y="{cy+44}" font-family="Mulish" font-weight="800" font-size="20" letter-spacing="8" fill="{GOLD}" text-anchor="middle">ACTS · POSTURES · KEY BEATS</text>')
S.append(f'<text x="{W-30}" y="{H-14}" font-family="Mulish" font-weight="400" font-size="16" fill="{LAV}" fill-opacity=".6" text-anchor="end">© StoryCraft Academy Inc · Storymetrics™ · Story Clock™ · Luca Ceccarelli</text>')
defs = (f'<defs><style>{FONTS}</style>'
        f'<radialGradient id="core"><stop offset="0" stop-color="#3A4C9E" stop-opacity=".75"/><stop offset=".6" stop-color="#2A3878" stop-opacity=".35"/><stop offset="1" stop-color="{NAVY}" stop-opacity="0"/></radialGradient>'
        f'<radialGradient id="glowW"><stop offset="0" stop-color="#DDE3FF" stop-opacity=".75"/><stop offset="1" stop-color="#DDE3FF" stop-opacity="0"/></radialGradient>'
        f'<marker id="arrL0" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="4" markerHeight="4" orient="auto"><path d="M0,0 L10,5 L0,10 z" fill="#B9C2F0"/></marker><radialGradient id="glowG"><stop offset="0" stop-color="#F2C878" stop-opacity=".65"/><stop offset="1" stop-color="#C8973F" stop-opacity="0"/></radialGradient></defs>')
open(out, 'w').write(f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {W} {H}" width="{W}" height="{H}">{defs}{"".join(S)}</svg>')
print(out)
