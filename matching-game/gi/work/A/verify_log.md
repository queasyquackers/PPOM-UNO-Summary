# Verify log - fragment A

Every item (102 drugs, 29 bugs, 33 correlates) was read against the lecture summaries: GI12, 29, 39, 46, 51 and 11 in full, the others by
targeted search (GI7-10, 14, 15, 20-24, 31, 33, 34, 36, 38, 40, 47, 50, 53), with slides/transcript searched for doubtful points. Items not listed are unchanged.

## Changes
- **Resmetirom** `adverseEffects`
  - before: Gallstones and GI upset; CYP2C8 interaction, so cut the dose with a fibrate such as gemfibrozil
  - after: Gallstones and GI upset; level rises with CYP2C8 inhibitors, so a fibrate such as gemfibrozil is a problem
  - why: Lecture (GI29 [56:21]) says lower the dose with a fibrate; US labeling advises against strong CYP2C8 inhibitors such as gemfibrozil altogether. Dose advice was unsafe; new wording fits both.
- **Sucralfate** `mechanism`
  - before: Sucrose-aluminum polymer that turns viscous and coats the ulcer crater; barely changes gastric pH and is not absorbed
  - after: Sugar-aluminum polymer that turns viscous and coats the ulcer crater; barely changes gastric pH and is not absorbed
  - why: "Sucr-" is the stem of the drug name.
- **Pancrelipase** `lectures`
  - before: ['GI29']
  - after: ['GI29', 'GI24']
  - why: GI24 teaches long-term pancreatic enzyme replacement in chronic pancreatitis.
- **Helicobacter pylori / Gastric marginal zone B-cell lymphoma** `presentation`
  - before: 61-year-old woman with a year of dyspepsia and 3 kg weight loss. Endoscopy: thickened, eroded antral mucosa. Biopsy: small B cells invading the gastric glands. The mass regresses after 14 days of four oral drugs.
  - after: 61-year-old woman with a year of dyspepsia and 3 kg weight loss. Endoscopy: thickened, eroded antral mucosa. Biopsy: small B cells invading the gastric glands. The lesion regresses after 14 days of four oral drugs.
  - why: Endoscopy shows thickened, eroded mucosa; no mass had been described.
- **Clonorchis sinensis** `lectures`
  - before: ['GI22', 'GI21', 'GI20']
  - after: ['GI22', 'GI21']
  - why: GI20 lists the fluke only as an obstructive cause of pancreatitis, not of bile duct cancer.
- **Ascaris lumbricoides** `lectures`
  - before: ['GI20', 'GI24', 'GI21']
  - after: ['GI20', 'GI24']
  - why: GI21 names it only for pigment stones, not pancreatitis.
- **Clostridium perfringens** `presentation`
  - before: 71-year-old man with diabetes (A1c 10.2%) has 3 days of right upper quadrant pain, T 39.1 C, BP 94/56, WBC 24,000. CT shows gas outlining the wall of a distended gallbladder.
  - after: 71-year-old man with diabetes (A1c 10.2%) has 3 days of right upper quadrant pain, T 39.1 C, BP 94/56, WBC 24,000. CT shows gas outlining the wall of a distended gallbladder; drained bile shows gram-positive rods.
  - why: Gas-forming E. coli can give the same picture, and E. coli is in the pool; Gram stain separates them.
- **Salicylate toxicity** `lectures`
  - before: ['GI12', 'GI46']
  - after: ['GI12']
  - why: GI46 covers salicylate absorption and Reye risk but never salicylate toxicity (no tinnitus or acid-base in slides or transcript).

## Checked and kept (not from the lecture, standard facts)
- Bug culture/stain/toxin details; PPAR-gamma for thiazolidinediones; glutathione for N-acetylcysteine; benztropine, cyproheptadine, 3-day alcohol rule.
- Avoid entries resolve to existing items in fragments B, C and E.
- qa WARNs: palonosetron/rolapitant (receptor and half-life differ), cimetidine myopathy/NMS workup (WBC, CSF, TSH differ).
