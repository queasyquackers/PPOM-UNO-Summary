"""Gate the CPR Block 3 OMM matching-game dataset.

    python qa.py                 # checks matching_data.json
    python qa.py <file.json>

FAIL lines must be fixed. WARN lines are for a human read. NOTE lines list cards
that are deliberately identical or nested (several organs share a level): the
game never deals such cards onto one board, so they are safe - but check that
each group really is the same fact.
"""
import importlib.util
import json
import os
import re
import sys

HERE = os.path.dirname(os.path.abspath(__file__))

# Reuse the CPR3 buzzword list so both games hold the same line.
_spec = importlib.util.spec_from_file_location('cpr3qa', os.path.join(HERE, '..', 'cpr3', 'qa.py'))
_cpr3 = importlib.util.module_from_spec(_spec)
_spec.loader.exec_module(_cpr3)
BUZZ_RE = _cpr3.BUZZ_RE

SCHEMA = {
    'organs': {'required': ['name', 'region'], 'cards': ['autonomic', 'lymph', 'anterior', 'posterior'],
               'filter': ('region', ['Heart & chest', 'Abdomen', 'Urinary', 'Reproductive'])},
    'techniques': {'required': ['name', 'family'], 'cards': ['move', 'use', 'caution'],
                   'filter': ('family', ['Lymph pumps', 'MFR, BLT & articulatory', 'Rib FPR', 'Counterstrain',
                                         'Autonomic & cranial', 'OB/GYN & GU'])},
    'concepts': {'required': ['name', 'kind'], 'cards': ['fact', 'why'],
                 'filter': ('kind', ['Lymph & inflammation', 'Reflexes & HPA axis', 'Work of breathing',
                                     'Respiratory muscles', 'Lungs & ARDS', 'Cardiac', 'Pelvis & GU'])},
    'models': {'required': ['name', 'pulm', 'cardiac', 'gu'], 'cards': ['pulm', 'cardiac', 'gu']},
    'pregnancy': {'required': ['name', 'kind', 'fact'], 'cards': ['fact', 'clinical'],
                  'filter': ('kind', ['Body changes', 'Hormones & blood', 'Labor & delivery', 'Drugs & safety'])},
    'research': {'required': ['name', 'design', 'result'], 'cards': ['design', 'result']},
    'correlates': {'required': ['name', 'presentation'], 'cards': ['presentation', 'exam', 'omt'],
                   'recognition': ['presentation']},
}
MAXLEN = {'presentation': 280}
DEFAULT_MAX = 240
# The block's OMM lectures. 125 is left out: no slide deck.
LECTURES = {'CV113', 'CV114', 'CV115', 'CV122', 'CV123', 'CV124', 'CV133', 'CV134', 'CV135', 'CV154'}
# Short location/level cards differ by design in one number or word, so word
# overlap says nothing about them.
STRUCTURED = {('organs', f) for f in ('autonomic', 'lymph', 'anterior', 'posterior')}

GENERIC = set('''
a an the and or of in on with to for from by at as is are be its into via
syndrome disease upper lower anterior posterior middle inner outer lateral medial
right left first second deep major minor test space transverse process spinous
point points part general side pump release treatment technique rib ribs high low
lymph lymphatic lymphatics tone study trial series labor mainly acute chronic
position back late early after
'''.split())


def tokens(s):
    return set(t for t in re.findall(r'[a-z][a-z0-9]+', s.lower()) if t not in GENERIC and len(t) > 3)


def jaccard(a, b):
    ta, tb = tokens(a), tokens(b)
    return len(ta & tb) / len(ta | tb) if ta and tb else 0.0


def avoided(a, b, field):
    for x, y in ((a, b), (b, a)):
        av = x.get('avoid')
        if isinstance(av, list) and y['name'] in av:
            return True
        if isinstance(av, dict) and y['name'] in av.get(field, []):
            return True
    return False


def check(data):
    fails, warns, notes = [], [], []
    for cat, spec in SCHEMA.items():
        items = data.get(cat)
        if not items:
            fails.append(f'missing category "{cat}"')
            continue
        names = {it.get('name', '?').lower() for it in items}
        if len(names) != len(items):
            fails.append(f'{cat}: duplicate names')
        for it in items:
            nm = it.get('name', '?')
            for r in spec['required']:
                if not it.get(r):
                    fails.append(f'{cat}/{nm}: missing {r}')
            if not any(it.get(f) for f in spec['cards']):
                fails.append(f'{cat}/{nm}: has no cards at all')
            bad = ({it.get('lecture')} | set(it.get('lectures', []))) - LECTURES
            if bad:
                fails.append(f'{cat}/{nm}: out-of-scope lecture {sorted(map(str, bad))}')
            if it.get('lecture') not in it.get('lectures', []):
                fails.append(f'{cat}/{nm}: lectures list omits the primary lecture')
            if 'filter' in spec:
                f, allowed = spec['filter']
                if it.get(f) not in allowed:
                    fails.append(f'{cat}/{nm}: {f} "{it.get(f)}" not in {allowed}')
            av = it.get('avoid') or {}
            lists = [av] if isinstance(av, list) else list(av.values())
            for who in (w for l in lists for w in l):
                if who.lower() not in names:
                    fails.append(f'{cat}/{nm}: avoid names unknown item "{who}"')
            own = tokens(re.sub(r'[()/&-]', ' ', nm))
            for f in spec['cards']:
                v = it.get(f)
                if not v:
                    continue
                if len(v) > MAXLEN.get(f, DEFAULT_MAX):
                    fails.append(f'{cat}/{nm}: {f} is {len(v)} chars (max {MAXLEN.get(f, DEFAULT_MAX)})')
                # Long words match on a 7-letter stem (scalenes ~ scalene); short ones whole.
                leak = sorted(t for t in own if re.search(
                    r'\b' + (re.escape(t[:7]) if len(t) > 7 else re.escape(t) + r's?\b'), v.lower()))
                if leak:
                    fails.append(f'{cat}/{nm}: {f} contains its own name {leak}')
                if f in spec.get('recognition', []):
                    b = sorted(set(m.group(0).lower() for m in BUZZ_RE.finditer(v)))
                    if b:
                        fails.append(f'{cat}/{nm}: {f} uses buzzword/named sign {b}')
        for f in spec['cards']:
            vals = [(it, it[f].strip()) for it in items if it.get(f)]
            groups = {}
            for i in range(len(vals)):
                for j in range(i + 1, len(vals)):
                    (a, va), (b, vb) = vals[i], vals[j]
                    na, nb = va.lower(), vb.lower()
                    if na == nb or na in nb or nb in na:
                        groups.setdefault(min(na, nb, key=len), set()).update([a['name'], b['name']])
                        continue
                    if (cat, f) in STRUCTURED:
                        continue
                    jac = jaccard(va, vb)
                    if jac >= 0.4 and not avoided(a, b, f):
                        warns.append(f'{cat}.{f}: "{a["name"]}" ~ "{b["name"]}" (overlap {jac:.2f})')
            for card, who in groups.items():
                notes.append(f'{cat}.{f}: never share a board - {", ".join(sorted(who))}  [{card[:50]}]')
    return fails, warns, notes


def main():
    sys.stdout.reconfigure(encoding='utf-8')
    path = sys.argv[1] if len(sys.argv) > 1 else os.path.join(HERE, 'matching_data.json')
    with open(path, encoding='utf-8') as fh:
        data = json.load(fh)
    fails, warns, notes = check(data)
    print('== ' + ' · '.join(f'{k} {len(v)}' for k, v in data.items()))
    cards = sum(1 for k, v in data.items() for it in v for f in SCHEMA[k]['cards'] if it.get(f))
    print(f'  {cards} cards')
    for n in notes:
        print('  NOTE ' + n)
    for w in warns:
        print('  WARN ' + w)
    for f in fails:
        print('  FAIL ' + f)
    print(f'  {len(fails)} FAIL, {len(warns)} WARN, {len(notes)} NOTE')
    sys.exit(1 if fails else 0)


if __name__ == '__main__':
    main()
