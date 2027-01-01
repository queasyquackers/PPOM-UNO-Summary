# GI Block OMM matching game - authoring and checking brief

Root: `C:\Users\quazi\Downloads\PPOM-UNO-Summary`. The game pairs a column of names with a column of
cards. One fragment per category in `matching-game\giomm\fragments\<category>.json`, each
`{"<category>": [items]}`. `matching-game\cpr3omm\fragments\` is a finished example: match its tone and length.

Lectures: GI1 cranial nerve entrapment, GI2 dizziness, GI17 headaches, GI18 newborn, GI19 venous sinus drainage
and sacrum (lab prep), GI26 otitis media, GI27 TMJ, GI43 early childhood, GI44 GI issues in children and adults,
GI45 pelvic and sacral techniques (lab prep). Sources: `content\json\giN.file.js` (start here; keep its accuracy
notes), then `_pipeline\GIN\slides.txt` and `transcript.txt`. The lecture is the authority; do not add what it does not teach.
If a lecture departs from standard anatomy, write the card so it is true both ways.

Every item: `name` (<= 60), `lecture` ("GI44"), `lectures` (all that teach it), cards (strings, <= 240; `presentation` <= 280),
optional `avoid` ({"attr": [names]} - same-category items it must never share a board with on that attribute). Plain "&".

| category | filter field and allowed values | cards (give those the lecture supports) | aim |
|---|---|---|---|
| `nerves` | - | `exit` (where it leaves / gets caught), `deficit` (what goes wrong), `treat` (what OMT addresses) | 12-20: the 12 cranial nerves, split by division where taught, plus occipital nerves, vagus/glossopharyngeal/hypoglossal in the newborn |
| `levels` | - | `sympathetic`, `parasympathetic`, `clue` (reflex finding, Chapman point, or what it can / cannot separate) | 12-22 organs or regions |
| `techniques` | `family`: "Head & neck", "Jaw & ear", "Pelvis & sacrum", "Diaphragm, ribs & lymph", "Newborn & child" | `move`, `use`, `caution` | 35-50 |
| `concepts` | `kind`: "Cranial & dura", "Headache & dizziness", "Jaw & ear", "Newborn & child", "Gut reflexes & lymph", "Pelvis & sacrum" | `fact`, `why` | 50-70: muscles, joints, ligaments, mechanisms, skull bones, diaphragm openings, fascia |
| `models` | - | `dizzy`, `headache`, `ear`, `gut` (each: what that one of the five models targets in that patient; only where a lecture gives it) | 5 |
| `correlates` | - | `presentation`, `exam` (findings & mechanism), `omt` (osteopathic plan, incl. what to rule out or refer) | 30-45 |

Rules
1. `correlates.presentation` is a modern board stem: who, timeline, findings in plain words, numbers. No named signs, no stock phrases, no
   diagnosis names. A single phrase must not give it away.
2. A card never contains its own answer's name or a close form of it. For nerves that includes the nerve's number and name.
3. Each card fits exactly one item of its category. Name the nearest neighbour and include what separates it. Deliberately identical
   cards (shared levels) must be word-for-word identical: the game never deals equal or nested text on one board. Near-identical but
   not equal cards need rewording or `avoid`.
4. `move` says hands, position, force and endpoint, without the technique's name.
5. Short and concrete. No filler.

How to work: scratch in `matching-game\giomm\work\`. Plan to `plan.md` first. Write about 6 items per tool call; never think
silently for long. Gate with `python matching-game\giomm\merge.py` then `python matching-game\giomm\qa.py`; fix every FAIL, read every WARN and NOTE. Do not
run build.py, do not use git, touch nothing outside `matching-game\giomm\`.
