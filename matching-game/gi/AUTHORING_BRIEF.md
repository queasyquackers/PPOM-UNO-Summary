# Matching-game authoring brief (GI Block, lectures GI4-GI53, no OMM)

This is the prompt for writing matching-game data. Each agent owns a slice listed in
`ASSIGNMENTS.md` and writes ONE fragment file. The game shows a column of answers
(condition, bug, drug or gene names) and a column of cards (a vignette, a lab pattern, a
mechanism...) and the student pairs them. Every card you write is one of those cards.

Root folder: `C:\Users\quazi\Downloads\PPOM-UNO-Summary`. Everything below is relative to it.

## The one rule that matters: no buzzwords

Boards have moved away from buzzwords. The student wants to practise recognising a
condition from the kind of data a modern NBME/COMLEX stem actually gives - demographics,
timeline, vitals, exam findings in plain words, numbers - **not** from a stock phrase that
only one disease ever gets. A card that can be solved by spotting one famous phrase has
failed even if it is accurate.

On every **Presentation** and **Labs & Workup** card (correlates), every bug
**Presentation** card, and every metabolism **Presentation** and **Labs** card:

1. **No named signs, eponyms or labels for a finding.** Describe the raw observation.
   - not "Murphy sign" -> "stops breathing in when the right upper quadrant is pressed"
   - not "Charcot triad" -> "T 39.2 C, icteric sclerae, right upper quadrant tenderness"
   - not "Courvoisier sign" -> "smooth, nontender mass below the right costal margin" plus other data
   - not "asterixis" -> "hands flap when held out with wrists extended"
   - not "Kayser-Fleischer rings" -> "slit lamp: brown pigment at the corneal edge"
   - not "Mallory bodies / Councilman bodies" -> "ropy pink cytoplasmic clumps" / "shrunken
     pink hepatocytes with fragmented nuclei"
2. **No stock metaphors.** No bird's beak, corkscrew, olive, double bubble, currant jelly,
   sausage mass, coffee bean, apple core, string sign, lead pipe, cobblestoning, skip lesions,
   creeping fat, signet ring, leather bottle, watermelon stomach, chicken wire, cherry-red
   spot, crumpled tissue paper, maple syrup or mousy odor, port-wine urine, bronze diabetes,
   rice-water, porcelain, bull neck, thumbprinting, "classic", "pathognomonic". Describe it
   plainly or leave it out.
3. **Describe the job, not the agent.** For occupational and environmental exposures give
   the occupation or activity as a stem would ("drank from an
   unlabelled drain-cleaner bottle", "ate raw oysters on holiday", "strips paint in old
   houses") rather than the telltale agent. Geography and
   exposures are legitimate stem content; use them as ONE piece of the card.
4. **Never let one finding carry the card.** Build each vignette from at least three
   independent pieces: who (age, sex, setting, risk factor or exposure), what and when
   (symptoms with a timeline), and what you find (vitals with numbers, exam in plain words,
   one or two labs). The famous sign may be *omitted* entirely - the constellation should
   still point to one answer, the way a well-written board stem does.
5. **Never name the answer.** The condition's name, its eponym, its abbreviation, or the
   drug/bug in its name must not appear on its own cards. "Biopsy shows celiac
   disease" names it; "flattened villi, deep crypts, many lymphocytes among the surface cells" does not. Do not name a *different* diagnosis as a
   finding either ("has cirrhosis" -> "small nodular liver on ultrasound, platelets 74,000").
6. **Prefer numbers to adjectives.** "ALT 1,900, AST 1,400, alkaline phosphatase 140" beats "hepatocellular
   pattern". "Lipase 1,240 U/L" beats "raised lipase". Use realistic values with units.
7. **Labs & Workup** = the result pattern: CBC/BMP/ABG/UA/PFTs/cultures, imaging described
   as what is seen, biopsy/histology described rather than labelled. One specific
   confirmatory result is allowed if phrased as the result ("IgA against tissue
   transglutaminase raised"; "urea breath test positive"), never as the label that
   names the disease. Leave the field out if the lecture gives no workup for that condition.
8. **Management** = concrete next steps in order, with the discriminating step first
   (e.g. "Fluids and antibiotics, then ERCP to drain the duct within 24 h").
   Procedure and drug names are fine here. Do not name the condition. Leave it out if the
   lecture does not cover management and no standard step is clear.

The checker (`matching-game\gi\qa.py`) blocks a long list of these phrases automatically.
It cannot judge rules 3, 4 or 7 - you must.

## Uniqueness: one card, one answer

A round draws 4-10 items at random from everything the student has selected, so any card
must point to exactly ONE answer in the whole category - not just among your own items.
Before writing a card, name its nearest differential (another item in `ASSIGNMENTS.md`)
and include the feature that separates them. Examples for this block: achalasia vs
esophageal spasm vs stricture (solids only or both, course, manometry), gastric vs duodenal
ulcer (pain with meals), gallstones vs cholecystitis vs common duct stone vs cholangitis
(duration, fever, jaundice), PBC vs PSC (sex, antibody, ducts), Crohn vs ulcerative colitis,
celiac vs tropical sprue, embolus vs thrombus vs venous clot vs low-flow ischemia,
indirect vs direct vs femoral hernia, hepatitis A-E (route, course, serology).
If two items genuinely cannot be separated on one attribute, say so in `"avoid"` (below) so
the game never puts them on the same board. The game already refuses to deal two cards with
identical text onto one board, so exact repeats are safe but waste a card - keep them rare.

## Schemas (exact field names)

Correlate (the answer is the condition):
```json
{"name": "Ascending cholangitis", "presentation": "...", "workup": "...", "management": "...",
 "lecture": "GI22", "lectures": ["GI22", "GI21"], "avoid": {"management": ["Choledocholithiasis"]}}
```
- `name`: the diagnosis as a student would write it, <= 60 chars, no "Case 3" etc.
- `presentation` required (<= 280 chars). `workup`, `management` when applicable (<= 240).
- `lecture`: the primary lecture (badge on the card). `lectures`: every non-OMM GI
  lecture that teaches it (include the primary). The student filters by lecture, so list
  them all - check `ASSIGNMENTS.md`, which gives the known overlaps.
- `avoid` (optional): names of items in the SAME category this one must never share a board
  with - a list (all attributes) or `{"attr": [names]}`. Use sparingly.

Bug (the answer is the organism; each item is ONE organism-disease pairing):
```json
{"name": "Helicobacter pylori", "disease": "Duodenal ulcer and antral gastritis",
 "micro": "...", "presentation": "...", "lecture": "GI11", "lectures": ["GI11", "GI9", "GI12"]}
```
- The same organism may appear in several items with different `disease` values; its
  `micro` card may repeat word for word. `disease` must be unique across ALL bug items,
  <= 70 chars, and should not contain the organism's name.
- `micro` = microbiology/lab ID: Gram stain and shape, arrangement, key biochemical tests,
  culture medium and colony appearance, acid-fast/modified acid-fast, fungal form at 25 C vs
  37 C and tissue form, viral genome/envelope/segmentation/family, serology, antigen tests,
  PCR, toxin and its action, vector or reservoir. Specific lab names (BCYE, Bordet-Gengou,
  Loeffler, tellurite, Sabouraud, India ink, quellung, KOH) are allowed here - this is the
  lab card. Never the genus/species/virus name.
- `presentation` follows the no-buzzword rules above.

Drug (the answer is the drug, or a tight class):
```json
{"name": "Vonoprazan", "groups": ["Acid & ulcer"], "mechanism": "...", "adverseEffects": "...",
 "use": "...", "lecture": "GI12", "lectures": ["GI12"]}
```
- `groups`: any of "Acid & ulcer", "Antiemetics", "Pancreas & bile", "IBD", "Motility & diarrhea",
  "Constipation & IBS", "Metabolic" (nitrogen scavengers, hemin, omega-3...), "Poisoning &
  antidotes". The student filters drugs by these, not by lecture. A drug taught in two
  contexts is ONE item with both groups.
- At least TWO of the three cards: `mechanism` (target and downstream effect, plus the
  detail that separates it from classmates - activation, resistance mechanism, kinetics),
  `adverseEffects` (2-4 effects, the most distinctive first, plus a key interaction or
  contraindication the lecture stresses), `use` (the indication or setting the lecture
  teaches it for - "first-line for ...", "added when ...", "avoid in ..."; <= 200 chars).
  Each card must be attributable to ONE drug among every item that shares a group with it.
  Never the drug's name, stem or brand on its own cards.
- Only drugs a lecture actually teaches (mechanism, AE or a specific indication). A drug
  mentioned once in a list does not get an item.

Metabolism (inborn errors, deficiencies and toxicities of pathways; the answer is the disorder):
```json
{"name": "Ornithine transcarbamylase deficiency", "pathway": "Urea cycle",
 "defect": "...", "presentation": "...", "labs": "...", "treatment": "...",
 "lecture": "GI53", "lectures": ["GI53"]}
```
- `pathway`: one of "Heme & bilirubin", "Fatty acids & ketones", "Complex lipids",
  "Amino acids", "Urea cycle", "Vitamins & nutrition".
- `defect` (<= 200, required): the enzyme/transporter/cofactor that fails and the step it
  blocks, plus inheritance if taught. `presentation` (<= 280, no-buzzword rules). `labs`
  (<= 220): what builds up, what is missing, test results. `treatment` (<= 200). Give at
  least two cards, as far as the lecture goes.

Player (normal physiology, histology and biochemistry; the answer is the hormone, cell or enzyme):
```json
{"name": "Secretin", "kind": "Hormones & signals", "source": "...", "control": "...", "action": "...",
 "lecture": "GI16", "lectures": ["GI16", "GI33"]}
```
- `kind`: one of "Hormones & signals", "Cells & glands", "Digestive enzymes & transporters",
  "Metabolic enzymes".
- `source` (<= 160): where it is made or sits (cell, organ, membrane, compartment; for a cell,
  its location and microscopic look). `control` (<= 200): what turns it on and off. `action`
  (<= 220, required): what it does. At least two cards. Each must fit ONE item of the category.

Gene (the answer is the disease; each item is ONE disease-gene pairing):
```json
{"name": "Familial adenomatous polyposis", "gene": "APC", "chromosome": "5q21",
 "role": "...", "lecture": "GI42", "lectures": ["GI42", "GI9"]}
```
- `gene` (<= 70) is the card text. `chromosome` is the locus: use the lecture's; if the lecture is
  silent, confirm it with NCBI Gene E-utilities from Bash (curl esearch/esummary, db=gene); never from
  memory. Do not repeat the locus inside `gene`. Include a gene only if a lecture names it or its
  protein as the cause of a disease. `role` (<= 160, optional) = what the gene does or
  why it matters in this disease (targetable driver, screening, inheritance). `role` must not
  name the disease.

## Accuracy

- Sources per lecture N: `content\json\giN.file.js` (the curated summary - start here; its
  `:::correlate` blocks are your seed list), then `_pipeline\GIN\slides.txt` and
  `_pipeline\GIN\transcript.txt` to confirm specifics (values, first-line drugs, what the
  lecturer stressed).
- **The lecture is the authority, not board review sources.** Where the lecturer simplifies
  or departs from board convention, write what the lecture teaches if it is not plainly
  wrong; if it is wrong or dated, phrase the card so both agree, and log it in `notes.md`.
  Do not add content the lectures do not teach.
- Use standard US units; mEq/L, mg/dL, mmHg.

## How to work (agents die after 10 silent minutes)

- Your work folder is `matching-game\gi\work\<ID>\` (ID is in your task). Keep every
  scratch file and helper script there.
- Plan on disk first: `plan.md` lists each item you will write with its nearest
  differential and the separating feature. Append ~10 rows at a time.
- Write items ~5 at a time into `part01.json`, `part02.json`, ... in your work folder, each
  a JSON object like `{"correlates": [...]}`. Never more than ~6 items per tool call, never
  think about more than ~5 items before writing.
- Join the parts into `matching-game\gi\fragments\<ID>.json` with a small python script
  in your work folder (one object; keys `correlates` / `drugs` / `bugs` / `metabolism` /
  `players` / `genes`, only the ones you own).
- Run `python matching-game\gi\qa.py matching-game\gi\fragments\<ID>.json` and fix every
  FAIL. Read every WARN: a near-duplicate pair is either fine (they differ in the separating
  feature) or needs rewording / an `avoid`. Re-run until 0 FAIL.
- Then do a self-review pass: re-read every card as if you were the student, cover the
  answer column, and ask "could this card be any other item in ASSIGNMENTS.md?" and "is
  there a single phrase here that gives it away?" Fix what fails.
- Do not touch any other file, do not run build.py or merge.py, do not use git.

Final reply (read by the orchestrator, keep it short): your ID, item counts per category,
qa.py's final FAIL/WARN counts, items you added or dropped versus `ASSIGNMENTS.md` and why,
and any lecture conflicts from notes.md.
