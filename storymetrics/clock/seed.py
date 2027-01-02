"""Seed the Story Clock data (Jan 1, 2027) from content.json plus Luca's Jan 1 rulings.
Writes clock-data.json (renderer input) and Story-Clock-Data.xlsx (upload -> Google Sheet)."""
import os
BASE = os.path.dirname(os.path.abspath(__file__))
import json
from openpyxl import Workbook
from openpyxl.styles import Font, PatternFill, Alignment

src = json.load(open(os.path.join(BASE, '..', 'public', 'content.json')))

# ---- Acts
acts = [
    dict(roman='I', name='Disruption', start=0, end=25, range_label='(0–25%)'),
    dict(roman='II', name='Exploration', start=25, end=50, range_label='(~26 to 50%)'),
    dict(roman='III', name='Confrontation', start=50, end=75, range_label='(~51 to ~75%)'),
    dict(roman='IV', name='Integration', start=75, end=100, range_label='(~76 to 100%)'),
]

# ---- Sectors (boundaries = where the posture changes on the clock)
bounds = {'sleeper': (0, 10), 'skeptic': (10, 18), 'orphan': (18, 25), 'wanderer': (25, 33),
          'initiate': (33, 42), 'seeker': (42, 50), 'warrior': (50, 58), 'shadowdancer': (58, 66),
          'sophomore': (66, 75), 'seer': (75, 83), 'ascendant': (83, 92), 'wayfinder': (92, 96),
          'storyteller': (96, 100)}
sectors = []
for p in src['postures']:
    a, b = bounds[p['id']]
    sectors.append(dict(id=p['id'], roman=p['num'] or 'Status Quo', posture=p['short'],
                        subtitle='(Wise-Fool)' if p['id'] == 'sophomore' else '',
                        act=p['act'], start=a, end=b, range_label=p['range'], color=p['color']))

# ---- Beats
# type: MB Major Beat, SB Sector Beat, RB Resonance Beat, PV Pivot, GT Gate, FT First Test, END
B = []
def beat(id, type, pct, label, sector, note=''):
    B.append(dict(id=id, type=type, pct=pct, label=label, sector=sector, note=note))

beat('opening', 'MB', 0, 'Opening', 'sleeper', 'Opening convention: 0% (Dec 8).')
beat('core', 'RB', 5, 'Fascinating Core', 'sleeper', 'Graphic shows ~2–3%; docs ~5% (pressure-test item).')
beat('gate1', 'GT', 8, 'Gate 1 - Inciting Threshold', 'sleeper', 'Ruling Jan 1: Gate ≈ MB − 2. Was 9. Fellowship evidence ~5%.')
beat('inciting', 'MB', 10, '~10% Inciting Event', 'sleeper')
beat('call', 'FT', 12, 'Call to Adventure', 'skeptic', "Ruling Jan 1: Call to Adventure = the Skeptic's First Test.")
beat('mentorship', 'PV', 15, 'Mentorship', 'skeptic', 'Ruling Jan 1: Mentorship = a Sector I Pivot.')
beat('catalyst', 'SB', 18, '~18% SB – Essential Catalyst', 'skeptic')
beat('pivot2', 'PV', 20, '20% S.2 Pivot', 'orphan')
beat('gate2', 'GT', 23, 'Gate 2 - Wanderer Threshold', 'orphan', 'Ruling Jan 1. Was 24.')
beat('threshold', 'MB', 25, '25% Crossing the Threshold', 'orphan')
beat('test-wanderer', 'FT', 27, "Wanderer's First Test", 'wanderer')
beat('pivot3', 'PV', 30, '30% S.3 Pivot', 'wanderer')
beat('rite', 'SB', 33, '~33% SB – Rite of Passage', 'wanderer')
beat('pivot4', 'PV', 38, '38% S.4 Pivot', 'initiate')
beat('shadowrising', 'SB', 42, '~42% SB – Shadow Rising', 'initiate')
beat('pivot5', 'PV', 44, '44% S.5 Pivot', 'seeker')
beat('gate3', 'GT', 48, 'Gate 3 - Warrior Threshold', 'seeker', 'Ruling Jan 1. Was 49.')
beat('ponr', 'MB', 50, '50% Point of No Return', 'seeker')
beat('test-warrior', 'FT', 52, "Warrior's First Test", 'warrior')
beat('pivot6', 'PV', 54, '54% S.6 Pivot', 'warrior')
beat('pyrrhic', 'SB', 58, '~58% SB – Pyrrhic Victory', 'warrior')
beat('pivot7', 'PV', 62, '62% S.7 Pivot', 'shadowdancer')
beat('mirage', 'SB', 66, '~66% SB – The Mirage', 'shadowdancer')
beat('pivot8', 'PV', 70, '70% S.8 Pivot', 'sophomore')
beat('gate4', 'GT', 73, 'Gate 4 - Seer Threshold', 'sophomore', 'Ruling Jan 1. Was 74.')
beat('allislost', 'MB', 75, 'All Is Lost ~75%', 'sophomore')
beat('test-seer', 'FT', 77, "Seer's First Test", 'seer')
beat('pivot9', 'PV', 80, '80% S.9 Pivot', 'seer')
beat('reckoning', 'SB', 83, '~83% SB – Essential Reckoning', 'seer')
beat('pivot10', 'PV', 88, '88% S.10 Pivot', 'ascendant')
beat('gate5', 'GT', 89, 'Gate 5 - Wayfinder Threshold', 'ascendant', 'UNRESOLVED: ±2 rule collides here (see working log, Jan 1). Kept at 89.')
beat('crisis', 'MB', 90, '~90% Ultimate Crisis', 'ascendant')
beat('catharsis', 'SB', 92, '~92% SB – Essential Catharsis', 'ascendant', 'Closes Sector X (ruling Jan 1: X/XI boundary ~92%).')
beat('test-wayfinder', 'FT', 93, "Wayfinder's First Test", 'wayfinder', 'UNRESOLVED with Gate 5. Kept at 93.')
beat('resonance', 'RB', 94, 'Core Resonance', 'wayfinder')
beat('climax', 'MB', 96, '~96% Climax', 'wayfinder')
beat('end', 'END', 100, 'The End', 'storyteller', 'Aftermath & Last Beat ~97–100%.')

seqs = [dict(name=s['name'], start=s['from'], end=s['to']) for s in src['sequences']]

types = [
    dict(type='MB', name='Major Beat', color='#2B2B2B', line='solid', weight=2.2, marker='star', label_weight='800', label_size=1.25, layer='major'),
    dict(type='SB', name='Sector Beat', color='#2F52C4', line='solid', weight=1.8, marker='none', label_weight='600', label_size=1.0, layer='sector'),
    dict(type='RB', name='Resonance Beat', color='#22908C', line='dotted', weight=1.2, marker='none', label_weight='600', label_size=0.95, layer='resonance'),
    dict(type='PV', name='Pivot', color='#8B8D99', line='dashed', weight=1.1, marker='none', label_weight='400', label_size=0.85, layer='pivots'),
    dict(type='GT', name='Gate', color='#D0312D', line='dashed', weight=1.4, marker='none', label_weight='600', label_size=0.95, layer='gates'),
    dict(type='FT', name='First Test', color='#1E8A55', line='dashed', weight=1.4, marker='none', label_weight='600', label_size=0.95, layer='tests'),
    dict(type='END', name='End', color='#2B2B2B', line='solid', weight=2.0, marker='none', label_weight='800', label_size=1.1, layer='frame'),
]

layers = ['frame', 'acts', 'sectors', 'sector_lines', 'major', 'sector', 'resonance', 'pivots', 'gates', 'tests', 'sequences', 'minor_as_dots']
presets = [
    dict(name='full', title='Full Story Clock', on='frame acts sectors sector_lines major sector resonance pivots gates tests sequences'),
    dict(name='public', title='Public (no gated layers)', on='frame acts sectors sector_lines major sector resonance'),
    dict(name='major', title='Major Beats only (SM101)', on='frame acts major'),
    dict(name='major_dots', title='Major Beats + the rest as dots', on='frame acts major minor_as_dots'),
    dict(name='postures', title='Acts and postures', on='frame acts sectors sector_lines major'),
]

data = dict(acts=acts, sectors=sectors, beats=B, sequences=seqs, types=types, presets=presets)
json.dump(data, open(os.path.join(BASE, 'clock-data.json'), 'w'), indent=1, ensure_ascii=False)

# ---- xlsx
wb = Workbook()
hdr = Font(bold=True, color='FFFFFF'); fill = PatternFill('solid', fgColor='1F2A5C')
def sheet(title, rows, cols, widths=None, first=False):
    ws = wb.active if first else wb.create_sheet()
    ws.title = title
    ws.append(cols)
    for c in ws[1]:
        c.font = hdr; c.fill = fill
    for r in rows:
        ws.append([r.get(c, '') for c in cols])
    ws.freeze_panes = 'A2'
    for i, w in enumerate(widths or []):
        ws.column_dimensions[chr(65 + i)].width = w
    return ws

readme = wb.active; readme.title = 'README'
lines = [
    'Storymetrics™ Story Clock™ — data source (SOT for the clock graphic)',
    '',
    'Edit the values in the tabs; the renderer draws the clock from them. Percentages run clockwise from 0 at 12 o\'clock.',
    'Beats: one row per Universal Key Beat. pct = position. label = text drawn on the clock. type sets colour, line and marker (see Types).',
    'Sectors: start/end = where each posture begins and ends on the clock (the sector lines). Change the X/XI boundary here.',
    'Acts and Sequences: arcs drawn outside the clock.',
    'Presets: which layers a view switches on. Layers: ' + ', '.join(layers) + '.',
    'minor_as_dots shows every non-Major beat as a small dot/star with no label (for talks that reveal the Sector Beats without detail).',
    '',
    'Seeded Jan 1, 2027 from the website data (content.json) plus Luca\'s Jan 1 rulings: Gates ≈ MB − 2, First Tests ≈ MB + 2;',
    'Call to Adventure = Skeptic\'s First Test; Mentorship = Sector I Pivot; X/XI boundary at ~92%. Gate 5 / Wayfinder\'s First Test unresolved (notes column).',
    'Note: the website beat sheet still uses the older Gate positions (9/24/49/74). Sync after Luca approves.',
]
for l in lines:
    readme.append([l])
readme['A1'].font = Font(bold=True, size=13)
readme.column_dimensions['A'].width = 140

sheet('Beats', B, ['id', 'type', 'pct', 'label', 'sector', 'note'], [16, 7, 7, 34, 14, 70])
sheet('Sectors', sectors, ['id', 'roman', 'posture', 'subtitle', 'act', 'start', 'end', 'range_label', 'color'], [14, 11, 14, 12, 6, 7, 7, 13, 10])
sheet('Acts', acts, ['roman', 'name', 'start', 'end', 'range_label'], [8, 16, 7, 7, 16])
sheet('Sequences', seqs, ['name', 'start', 'end'], [16, 7, 7])
sheet('Types', types, ['type', 'name', 'color', 'line', 'weight', 'marker', 'label_weight', 'label_size', 'layer'], [7, 16, 10, 8, 8, 8, 12, 10, 12])
sheet('Presets', presets, ['name', 'title', 'on'], [12, 30, 100])
wb.save(os.path.join(BASE, 'Story-Clock-Data.xlsx'))
print(len(B), 'beats', len(sectors), 'sectors')
