"""Merge the GI Block OMM fragments into one matching-game dataset.

    python merge.py

One fragment per category. Fills in the lecture badge, gives every item a stable
id, and writes matching_data.json. Run qa.py on the result before building.
"""
import json
import os
import sys

HERE = os.path.dirname(os.path.abspath(__file__))
# Category order is the order of the category picker in the game.
CATS = {
    'nerves': {'prefix': 'n', 'fields': ['name', 'exit', 'deficit', 'treat']},
    'levels': {'prefix': 'l', 'fields': ['name', 'sympathetic', 'parasympathetic', 'clue']},
    'techniques': {'prefix': 't', 'fields': ['name', 'family', 'move', 'use', 'caution']},
    'concepts': {'prefix': 'k', 'fields': ['name', 'kind', 'fact', 'why']},
    'models': {'prefix': 'm', 'fields': ['name', 'dizzy', 'headache', 'ear', 'gut']},
    'correlates': {'prefix': 'c', 'fields': ['name', 'presentation', 'exam', 'omt']},
}

sys.stdout.reconfigure(encoding='utf-8')
out = {}
for cat, spec in CATS.items():
    with open(os.path.join(HERE, 'fragments', cat + '.json'), encoding='utf-8') as fh:
        items = json.load(fh)[cat]
    rows = []
    for i, it in enumerate(items, 1):
        unknown = set(it) - set(spec['fields']) - {'lecture', 'lectures', 'avoid'}
        if unknown:
            raise SystemExit(f'{cat}/{it.get("name")}: unknown fields {sorted(unknown)}')
        row = {f: it[f] for f in spec['fields'] if it.get(f)}
        row['lecture'] = it.get('lecture') or spec['lecture']
        row['lectures'] = it.get('lectures') or [row['lecture']]
        if it.get('avoid'):
            row['avoid'] = it['avoid']
        row['id'] = f"{spec['prefix']}{i}"
        rows.append(row)
    out[cat] = rows

with open(os.path.join(HERE, 'matching_data.json'), 'w', encoding='utf-8') as fh:
    json.dump(out, fh, ensure_ascii=False, indent=1)
print('wrote matching_data.json - ' + ' · '.join(f'{k} {len(v)}' for k, v in out.items()))
