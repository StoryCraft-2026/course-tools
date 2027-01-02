"""Rebuild clock-data.json from the Google Sheet "Story Clock Data" (1zYfhJn57gCAvCKqwdv_UBiV_uKHYzDvBImC-KL1QeTQ).
Save each tab's get_values result as sheet/<Tab>.json (tabs: Beats Sectors Acts Sequences Types Presets), then run:
  python3 pull.py && python3 render.py full"""
import os
BASE = os.path.dirname(os.path.abspath(__file__))
import json, os
NUM = {'pct', 'start', 'end', 'act', 'weight', 'label_size'}
def tab(name):
    raw = json.load(open(f'sheet/{name}.json'))
    if isinstance(raw, list): raw = json.loads(raw[0]['text'])
    rows = raw['values']
    head, out = rows[0], []
    for r in rows[1:]:
        if not any(r): continue
        d = {h: (r[i] if i < len(r) else '') for i, h in enumerate(head)}
        for k in NUM & d.keys():
            if d[k] != '': d[k] = float(d[k]) if '.' in str(d[k]) else int(d[k])
        out.append(d)
    return out
data = dict(acts=tab('Acts'), sectors=tab('Sectors'), beats=tab('Beats'),
            sequences=tab('Sequences'), types=tab('Types'), presets=tab('Presets'))
json.dump(data, open(os.path.join(BASE, 'clock-data.json'), 'w'), indent=1, ensure_ascii=False)
print({k: len(v) for k, v in data.items()})
