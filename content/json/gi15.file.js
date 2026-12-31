window.receiveLectureContent({
  "id": "gi15",
  "title": "Lecture #15: Heme Metabolism and Jaundice",
  "lecturer": "Dong Zhang, PhD",
  "pdf": "content/GI15_HighYield_Render.pdf",
  "content": `
# Lecture #15: Heme Metabolism and Jaundice

**Lecturer:** Dong Zhang, PhD
**Session:** Lecture #15

*The recording's automatic captions garble most enzyme names, so spellings here follow the slides. Slides 16 and 33 are full-page pathway figures with no text of their own.*

The lecture has two halves (Slide 2). The first builds heme and asks what happens when a building step fails: anemia, lead poisoning, porphyria. The second breaks heme down to bilirubin and asks what happens when bilirubin cannot be made, processed or removed at the normal rate: jaundice. For each pathway, use the lecturer's own checklist (Slide 3): **purpose, rate-limiting enzyme, featured reactions, regulation, clinical correlation**.

## Heme: Structure and Purpose (Slides 5-8)

Heme is a cofactor, not a protein. It is a large flat ring that holds one iron atom at its center, and that iron does the work: carrying oxygen in hemoglobin, passing electrons in the cytochromes, and oxidizing drugs in the liver. Because so many proteins need it, a defect in heme synthesis can show up in blood, liver, nerve or skin. The large ring also explains two later themes: porphyrin rings absorb light, and breaking the ring open produces colored pigments.

- **Porphyrin ring (Slide 5)**
  - A cyclic compound made of **four linked pyrrole rings** that binds iron; porphyrins are often colored.
  - Side chains (methyl, propionyl, vinyl) give each porphyrin its identity (Slide 6).
- **State of the iron**
  - **Fe2+ (ferrous):** can carry oxygen.
  - **Fe3+ (ferric, oxidized):** hemoglobin becomes **methemoglobin** and **cannot carry oxygen**.
- **Heme-containing proteins (Slide 7)**
  - Hemoglobin and myoglobin (oxygen), mitochondrial cytochromes (electron transport), **cytochrome P450 (CYP)** enzymes, catalase, nitric oxide synthase, peroxidase.
  - Hemoglobin is the largest source of heme turnover: **6-7 g of new hemoglobin per day** replaces aging red cells.
- **CYP system (Slide 8)**
  - Found in the liver; responsible for drug metabolism and detoxification.
  - **First-pass metabolism:** blood from the gut reaches the liver first, so absorbed drugs can be modified before they reach the rest of the body.

:::correlate
Methemoglobinemia

- **Pathophysiology:** heme iron is oxidized from Fe2+ to Fe3+, so hemoglobin loses the ability to carry oxygen.
- **Lecturer's Point:** mentioned as a reminder from the hemoglobin lectures; the takeaway is that heme iron must be ferrous.
:::

## Heme Synthesis: The Pathway (Slides 9-14)

Synthesis takes eight steps split between two compartments. It starts in the mitochondrion, where succinyl CoA is available, moves to the cytosol for the middle steps, and returns to the mitochondrion to finish. That geography has a direct consequence: a mature red cell has no mitochondria, so it can never replace its own heme. The heme it carries was made earlier, in the marrow.

- **Where (Slide 9)**
  - **Bone marrow** erythroid cells make about **85%** (for hemoglobin); the **liver** makes most of the rest (for CYP proteins).
  - **Mitochondria:** step 1 and steps 6, 7, 8. **Cytosol:** steps 2, 3, 4, 5.
  - **Mature red blood cells cannot synthesize heme** because they lack mitochondria.
- **Starting materials:** **glycine + succinyl CoA** (a TCA cycle intermediate).

| Step | Enzyme | What happens | Why it matters |
| --- | --- | --- | --- |
| **1** (mitochondria) | **ALA synthase (ALAS)** | Glycine + succinyl CoA -> ALA | **Committed and rate-limiting; needs PLP (vitamin B6)** |
| **2** (cytosol) | **ALA dehydratase** (porphobilinogen synthase) | ALA -> porphobilinogen (PBG) | **Contains Zn2+; blocked by lead** |
| **3** (cytosol) | **Porphobilinogen deaminase** (hydroxymethylbilane synthase) | 4 PBG -> linear hydroxymethylbilane | **Deficient in AIP** |
| **4** (cytosol) | Uroporphyrinogen III synthase (cosynthase) | Linear chain -> uroporphyrinogen III | **First ring compound** |
| **5** (cytosol) | **Uroporphyrinogen decarboxylase** | Uroporphyrinogen III -> coproporphyrinogen III, which enters the mitochondrion | **Deficient in PCT** |
| **6, 7** (mitochondria) | Coproporphyrinogen oxidase, then protoporphyrinogen oxidase | Coproporphyrinogen III -> protoporphyrin IX | On the figures only (Slides 9, 17); not discussed individually |
| **8** (mitochondria) | **Ferrochelatase** | Inserts **Fe2+** into protoporphyrin IX -> heme | **Blocked by lead; deficient in EPP** |

- **Names that help [Lecturer Emphasis]**
  - **Delta-aminolevulinic acid:** the amino group sits on the delta carbon of levulinic acid.
  - **Dehydratase:** removes water. **Chelatase:** binds a metal, here iron.
- **Step 4 nuance (Slide 14):** the enzymatic route gives uroporphyrinogen III, which continues to heme; non-enzymatic closure gives uroporphyrinogen I.

:::diagram gi15-synthesis:::

## Regulation of ALA Synthase (Slide 10)

A committed step should respond to the amount of end product, and this one does. When heme is plentiful, the excess is oxidized to **hemin (Fe3+)**, and hemin turns the first enzyme down. Remember this loop, because it explains porphyria: when a later enzyme fails, heme falls, the brake comes off, and the pathway pours more material into the blockage.

- **Two isozymes, two genes**
  - **ALAS1:** all tissues; inhibited by **hemin**.
  - **ALAS2:** erythroid cells only (fetal liver, adult bone marrow); controlled by **intracellular Fe2+**.
- **Hemin inhibits ALAS1 in three ways**
  - Represses its transcription.
  - Increases degradation of its mRNA.
  - Reduces import of the enzyme into mitochondria, where step 1 takes place.

:::highyield
**ALA synthase is the committed, rate-limiting step of heme synthesis.** It needs PLP from vitamin B6. High heme (as hemin) turns ALAS1 down; low heme turns ALAS1 up.
:::

## When Synthesis Fails in the Red Cell: Anemia and Lead (Slides 11-13)

If the marrow cannot make enough heme, red cells come out small and pale. Iron arrives normally but has no finished porphyrin to enter, so it is stranded in the mitochondria. This is why sideroblastic anemia combines **too little heme with too much iron**, the opposite of iron deficiency. Lead reaches a similar result by poisoning two enzymes, and it adds neurologic symptoms because the substrate that builds up resembles a neurotransmitter.

:::correlate
Vitamin B6 (Pyridoxine) Deficiency

- **Pathophysiology:** pyridoxine is the precursor of **PLP**, the coenzyme ALA synthase needs for its decarboxylation reaction (Slide 11). Less PLP means less heme.
- **Presentation:** **microcytic, sideroblastic anemia**.
- **Lecturer's Point:** PLP serves many other enzymes, especially decarboxylases, so the deficiency affects more than heme.
:::

:::correlate
X-linked Sideroblastic Anemia (ALAS2 Mutation)

- **Pathophysiology:** recessive loss of **ALAS2**, the erythroid isozyme. Iron cannot be incorporated into heme and accumulates in mitochondria.
- **Diagnosis:** **ringed sideroblasts**, immature red cells whose iron-loaded mitochondria surround the nucleus (Slide 11).
- **Lecturer's Point:** "sidero-" means iron; the name describes the finding.
:::

:::correlate
Lead Poisoning

- **Pathophysiology:** lead hits **two enzymes**.
  - **ALA dehydratase (step 2):** lead replaces the active-site **Zn2+**; **ALA accumulates** in plasma (Slide 12).
  - **Ferrochelatase (step 8):** Fe2+ cannot be placed into protoporphyrin IX (Slide 13).
- **Presentation:** impaired heme synthesis plus **neurologic side effects**.
- **Why the nerves are affected:** ALA is structurally similar to **GABA** and may interfere with its function. The slide adds that ALA autoxidation produces reactive oxygen species.
:::

:::mnemonic
**Lead's two targets**
**Lead hits the two metal-handling enzymes**

- **Zinc enzyme:** ALA dehydratase, step 2
- **Iron-inserting enzyme:** ferrochelatase, step 8
:::

## Porphyrias (Slides 15-21)

Porphyrias are rare inherited defects of the synthesis enzymes. They all share low heme and therefore high ALAS1 activity, which drives intermediates up to the block and makes them pile up. What the patient feels depends on **which** intermediate piles up. The lecturer draws a line across the pathway at ring formation. Above the line the intermediates are small molecules, and the symptoms are neuropsychiatric. Below it they are complete rings that absorb light, generate free radicals and injure skin.

- **Shared features (Slides 15, 17)**
  - **Heme decreased -> ALAS1 increased -> intermediates increased.**
  - Symptoms depend on the enzyme, the severity of the deficiency and the main site affected (liver or erythroid cells).
- **Block before the ring:** ALA and PBG accumulate -> **neuropsychiatric symptoms**, no photosensitivity.
- **Block after the ring:** porphyrinogens accumulate in skin and tissue and oxidize spontaneously to porphyrins -> **photosensitivity**.

| Porphyria | Defective enzyme | What accumulates | Key features |
| --- | --- | --- | --- |
| **Acute intermittent (AIP)** (Slide 18) | **Porphobilinogen deaminase** (step 3) | **ALA and PBG** | **5 P's; not photosensitive** |
| **Cutanea tarda (PCT)** (Slides 19, 21) | **Uroporphyrinogen decarboxylase** (step 5) | Up to **uroporphyrinogen III** | **Chronic, blistering, photosensitive** skin lesions; discolored urine |
| **Erythropoietic protoporphyria (EPP)** (Slide 20) | **Ferrochelatase** (step 8) | **Protoporphyrin IX** | Acute, **non-blistering** photosensitivity |

The comparison table on Slide 21 also lists treatments that were shown but not discussed: phlebotomy or low-dose hydroxychloroquine or chloroquine (PCT), hemin and glucose (AIP), beta-carotene (EPP).

:::mnemonic
**Acute intermittent porphyria (Slide 18)**
**5 P's**

- **P:** Painful abdomen
- **P:** Port wine-colored urine
- **P:** Polyneuropathy
- **P:** Psychological disturbances
- **P:** Precipitated by drugs (CYP inducers), alcohol, progesterone (oral contraceptives)
:::

:::correlate
Acute Intermittent Porphyria: why drugs trigger attacks

- **Pathophysiology:** CYP proteins contain heme, so a CYP inducer increases heme demand. Heme falls, ALAS1 rises, and ALA and PBG build up behind the deficient step 3 enzyme. The slides give the pieces (Slides 7, 10, 18); this sentence connects them.
- **Lecturer's Point:** step 3 lies above the ring line, so these patients do **not** show the severe photosensitivity seen in the other two.
:::

:::highyield
**Locate the block by the symptoms.** Abdominal pain, neuropathy and psychiatric change without skin disease = block before the ring (AIP). Light-sensitive skin = block after the ring (PCT, EPP).
:::

## Heme Degradation (Slides 23-26)

Red cells wear out, and their heme must be removed safely. Macrophages open the ring, which releases the iron and leaves a green pigment, then a red-orange one: bilirubin. Bilirubin is hydrophobic, so it needs a carrier (albumin) to reach the liver and a chemical makeover (glucuronic acid) to leave it. Follow the molecule through its four locations: **macrophage, blood, liver, intestine**. Every type of jaundice is a problem at one of these stops.

- **Source (Slide 23):** about **80%** of degraded heme comes from **senescent red blood cells**.
- **1. Macrophage: heme to bilirubin**
  - **Heme oxygenase** opens the ring using oxygen -> **biliverdin (green)**. This is the **rate-limiting step of bilirubin production**.
  - Biliverdin is reduced to **bilirubin (red-orange)**. Bilirubin and its derivatives are the bile pigments.
- **2. Blood: transport**
  - **Unconjugated bilirubin (UCB)** is poorly soluble and travels **bound to albumin** (Slide 24).
- **3. Liver: conjugation and secretion**
  - **Bilirubin UGT** (UDP-glucuronosyltransferase) adds **two glucuronic acids** -> **bilirubin diglucuronide**, or **conjugated bilirubin (CB)**, which is much more soluble.
  - UDP activates the glucuronic acid before transfer, just as it activates glucose for glycogen synthesis [Lecturer Emphasis].
  - **Secretion of CB into bile is the rate-limiting step of bilirubin degradation.**
- **4. Intestine: bacterial conversion (Slide 25)**
  - Gut bacteria remove the glucuronic acid and form **urobilinogen (colorless)**.
  - Colon: urobilinogen -> **stercobilin**, which makes **stool brown**.
  - Kidney: reabsorbed urobilinogen -> **urobilin**, which makes **urine yellow**.

:::highyield
**Two rate limits, two enzymes, do not mix them up.** Heme synthesis: **ALA synthase**. Bilirubin production: **heme oxygenase**. For bilirubin degradation, the slow step is **secretion of conjugated bilirubin into bile**.
:::

| Pigment | Where it forms | Color |
| --- | --- | --- |
| Biliverdin | Macrophage | Green |
| Bilirubin | Macrophage | Red-orange (yellow in tissue) |
| Urobilinogen | Intestine | Colorless |
| Urobilin | Kidney | Yellow (urine) |
| Stercobilin | Colon | Brown (stool) |

:::diagram gi15-bilirubin:::

## Hyperbilirubinemia and the Three Types of Jaundice (Slides 27-30)

Jaundice is a sign, not a diagnosis. The lecturer's first question is always whether the extra bilirubin is **conjugated or unconjugated**, because conjugation happens in the liver and therefore divides the pathway in two. Mostly unconjugated points to a problem before or at conjugation; mostly conjugated points to a problem after it. The second question is whether the cause is **acquired or hereditary**.

- **Jaundice (Slide 28):** yellow skin, mucous membranes and sclerae from bilirubin deposited in tissue, with serum bilirubin **above 1.0 mg/dL**.
- **Mechanisms (Slide 27)**
  - Overproduction of bilirubin (accelerated red cell lysis).
  - Dyserythropoiesis (defective red cell development).
  - Impaired uptake by hepatocytes.
  - Defective hepatic metabolism.

| | **Hemolytic** (Slide 28) | **Hepatocellular** (Slide 29) | **Obstructive** (Slide 30) |
| --- | --- | --- | --- |
| **Cause** | Extensive hemolysis (sickle cell anemia) | Damaged liver (cirrhosis, hepatitis) | Blocked common bile duct (stone, tumor) |
| **Problem** | Overproduction | Reduced conjugation | CB cannot reach the intestine |
| **Blood** | **UCB up** | **UCB up** (see note) | **CB up** |
| **Urine** | **Urobilinogen up** | Urobilinogen up; dark urine | **CB up (dark); urobilinogen absent** |
| **Stool / bile** | CB in bile up | Pale, clay-colored | **Pale, clay-colored** |

- **Why hemolytic urine has more urobilinogen:** the healthy liver conjugates more, so more CB reaches the gut bacteria.
- **Why hepatocellular urine has more urobilinogen:** the damaged liver recycles less of what the gut reabsorbs (reduced enterohepatic circulation).
- **Why obstructive urine has none:** no CB in the intestine means no urobilinogen can form.
- **Note on hepatocellular jaundice:** the slide lists UCB only. The deck's summary figure (Slide 33) shows **both** bilirubin and bilirubin glucuronide raised, which matches the standard "mixed" teaching, because injured hepatocytes also secrete CB poorly.

:::highyield
**Read the urine and the stool.** Dark urine with **no urobilinogen** and clay-colored stool = obstruction. **High urobilinogen** with unconjugated bilirubin in the blood and a healthy liver = hemolysis.
:::

## Hereditary Hyperbilirubinemias (Slide 31)

These four syndromes are the genetic versions of the same story. Two impair conjugation, so unconjugated bilirubin rises. The other two impair handling around the conjugation step, and conjugated bilirubin dominates. Severity depends on how much function is lost: a partial loss of UGT is harmless, but a near-complete loss is not.

| Syndrome | Defect | Bilirubin | Severity |
| --- | --- | --- | --- |
| **Gilbert** | Bilirubin UGT activity about **30% of normal** | Mild UCB rise | Common, usually harmless |
| **Crigler-Najjar I and II** | *UGT1A1* mutation; UGT **absent or severely reduced** | **High UCB** | Rare, serious |
| **Dubin-Johnson** | ***ABCC2*** transporter; bilirubin cannot leave hepatocytes into bile | CB (standard teaching; the slide does not state it) | Relatively benign |
| **Rotor** | Defective hepatocyte uptake of bilirubin from blood | Both, **mostly conjugated** | Relatively benign |

- **Rotor caution:** the recording is unclear on which form rises. Follow the slide: both forms are present and **the majority is conjugated**.

## Newborn Jaundice (Slide 32)

This one is not hereditary. The conjugating enzyme is not yet fully active at birth, so the problem is temporary.

:::correlate
Jaundice in the Newborn

- **Pathophysiology:** hepatic **bilirubin UGT is low at birth** and reaches adult level in about **4 weeks**. Most newborns therefore show a rise in UCB in the first postnatal week.
- **Complications:** persistently high UCB can diffuse into the **basal ganglia** and cause toxic encephalopathy (**kernicterus**).
- **Treatment:** **phototherapy**. Light alters the bilirubin molecule so that it can be eliminated.
- **Lecturer's Point:** this usually corrects itself as the enzyme catches up; treat when the level is too high.
:::
`,
  "flashcards": [
    {"front": "What are the starting materials of heme synthesis?", "back": "Glycine and succinyl CoA (a TCA cycle intermediate).", "tag": "Concept"},
    {"front": "What is the committed, rate-limiting enzyme of heme synthesis, and its cofactor?", "back": "ALA synthase (ALAS); it needs PLP, made from vitamin B6.", "tag": "Concept"},
    {"front": "Why can't mature red blood cells make heme?", "back": "They lack mitochondria, where step 1 and steps 6-8 take place.", "tag": "Concept"},
    {"front": "How does hemin inhibit ALAS1?", "back": "It represses transcription, increases mRNA degradation and reduces import of the enzyme into mitochondria.", "tag": "Concept"},
    {"front": "What is a ringed sideroblast, and which mutation causes it?", "back": "An immature red cell with iron-loaded mitochondria around the nucleus; ALAS2 mutation (X-linked sideroblastic anemia).", "tag": "Clinical"},
    {"front": "Which two heme synthesis enzymes does lead inhibit?", "back": "ALA dehydratase (replaces Zn2+) and ferrochelatase.", "tag": "Clinical"},
    {"front": "Why does ALA accumulation cause neurologic effects?", "back": "ALA resembles GABA and may interfere with its function.", "tag": "Concept"},
    {"front": "What enzyme is deficient in acute intermittent porphyria, and what are the 5 P's?", "back": "Porphobilinogen deaminase. Painful abdomen, port wine urine, polyneuropathy, psychological disturbances, precipitated by drugs, alcohol or progesterone.", "tag": "Clinical"},
    {"front": "Which two common porphyrias are photosensitive, which enzyme is deficient in each, and why the skin?", "back": "PCT (uroporphyrinogen decarboxylase) and EPP (ferrochelatase). Their block lies after ring formation, so light-reactive ring compounds accumulate in skin.", "tag": "Clinical"},
    {"front": "What is the rate-limiting step of bilirubin production?", "back": "Heme oxygenase opening the heme ring to form biliverdin, in macrophages.", "tag": "Concept"},
    {"front": "What does bilirubin UGT do?", "back": "In hepatocytes it adds two glucuronic acids to bilirubin, making soluble conjugated bilirubin.", "tag": "Glossary"},
    {"front": "What are the blood, urine and stool findings in obstructive jaundice?", "back": "Conjugated bilirubin up in blood and urine (dark), urinary urobilinogen absent, stool pale and clay-colored.", "tag": "Clinical"},
    {"front": "Which two hereditary syndromes impair bilirubin UGT, and how do they differ?", "back": "Gilbert: activity about 30% of normal, mild unconjugated rise, usually harmless. Crigler-Najjar: UGT1A1 mutation with absent or severely reduced activity, high unconjugated bilirubin, serious.", "tag": "Clinical"},
    {"front": "What is defective in Dubin-Johnson and Rotor syndromes?", "back": "Dubin-Johnson: the ABCC2 transporter that moves bilirubin from hepatocytes into bile. Rotor: hepatocyte uptake of bilirubin from blood, with mostly conjugated bilirubin raised. Both are relatively benign.", "tag": "Clinical"},
    {"front": "Why do newborns become jaundiced, and what is the danger?", "back": "Bilirubin UGT is low at birth. Very high unconjugated bilirubin can enter the basal ganglia (kernicterus). Treat with phototherapy.", "tag": "Clinical"}
  ],
  "questions": [
    {"question": "A 45-year-old woman taking isoniazid without supplements develops vitamin B6 deficiency and microcytic anemia with ringed sideroblasts. Which enzyme is most directly impaired?", "options": ["A. Ferrochelatase", "B. ALA dehydratase", "C. Heme oxygenase", "D. ALA synthase", "E. Porphobilinogen deaminase"], "answer": "D", "rationale": "ALA synthase needs PLP, which is made from vitamin B6. Isoniazid depletes vitamin B6, so the committed step slows, heme falls and iron is stranded in mitochondria.", "hidden": true},
    {"question": "A 25-year-old woman has severe abdominal pain, leg weakness and hallucinations after starting a CYP-inducing drug. Her urine is port wine-colored and her skin is normal. Which substance accumulates?", "options": ["A. Protoporphyrin IX", "B. Porphobilinogen", "C. Uroporphyrinogen III", "D. Biliverdin", "E. Bilirubin diglucuronide"], "answer": "B", "rationale": "This is acute intermittent porphyria from porphobilinogen deaminase deficiency. ALA and porphobilinogen accumulate before the ring forms, so there is no photosensitivity.", "hidden": true},
    {"question": "A battery worker has microcytic anemia and wrist weakness. Which pair of enzymes is inhibited by the responsible metal?", "options": ["A. ALA dehydratase and ferrochelatase", "B. ALA synthase and heme oxygenase", "C. Porphobilinogen deaminase and ALA synthase", "D. Bilirubin UGT and ferrochelatase", "E. Heme oxygenase and biliverdin reductase"], "answer": "A", "rationale": "Lead displaces zinc from ALA dehydratase and also blocks ferrochelatase, the last step of heme synthesis.", "hidden": true},
    {"question": "A 60-year-old man has jaundice, dark urine and clay-colored stool. Imaging shows a stone in the common bile duct. Which urine finding is expected?", "options": ["A. Urobilinogen increased, bilirubin absent", "B. Porphobilinogen increased", "C. Urobilinogen and bilirubin both absent", "D. Uroporphyrin increased", "E. Bilirubin increased, urobilinogen absent"], "answer": "E", "rationale": "Conjugated bilirubin is water-soluble and spills into urine. None reaches the gut, so bacteria cannot make urobilinogen.", "hidden": true},
    {"question": "A 20-year-old man has mild scleral icterus when he is fasting. Bilirubin is mostly unconjugated; hemoglobin, reticulocytes and liver enzymes are normal. What is the most likely cause?", "options": ["A. ABCC2 transporter mutation", "B. Complete absence of bilirubin UGT", "C. Bilirubin UGT activity about 30% of normal", "D. Common bile duct stone", "E. Accelerated hemolysis"], "answer": "C", "rationale": "This is Gilbert syndrome, a common and harmless partial reduction in UGT activity. Normal counts exclude hemolysis, and ABCC2 mutation (Dubin-Johnson) raises conjugated bilirubin.", "hidden": true}
  ],
  "anking": [
    {"match": "Heme synthesis and ALA synthase regulation", "resources": "Rate-limiting step, glycine and succinyl CoA, vitamin B6 cofactor, inhibited by heme"},
    {"match": "Sideroblastic anemia", "resources": "ALAS2 mutation, vitamin B6 deficiency, ringed sideroblasts, high iron"},
    {"match": "Lead poisoning", "resources": "ALA dehydratase and ferrochelatase inhibition, basophilic stippling"},
    {"match": "Porphyrias", "resources": "Acute intermittent porphyria, porphyria cutanea tarda, 5 P's, photosensitivity"},
    {"match": "Bilirubin metabolism", "resources": "Heme oxygenase, UDP-glucuronosyltransferase, urobilinogen, stercobilin"},
    {"match": "Jaundice patterns", "resources": "Conjugated vs unconjugated hyperbilirubinemia, urine urobilinogen"},
    {"match": "Hereditary hyperbilirubinemias", "resources": "Gilbert, Crigler-Najjar, Dubin-Johnson, Rotor"},
    {"match": "Neonatal jaundice", "resources": "Low UGT at birth, kernicterus, phototherapy"}
  ],
  "ankingResource": {
  "primarySource": "BandB",
  "chapter": "Hematology > Heme Synthesis and Porphyrias; Gastroenterology > Bilirubin and Jaundice",
  "alternatives": [
    {
      "resource": "FirstAid",
      "chapter": "Hematology > Heme Synthesis, Porphyrias, and Lead Poisoning; Gastrointestinal > Jaundice and Hereditary Hyperbilirubinemias"
    },
    {
      "resource": "Pathoma",
      "chapter": "Red Blood Cell Disorders > Microcytic Anemia; Exocrine Pancreas, Gallbladder, and Liver Pathology > Jaundice"
    },
    {
      "resource": "Pixorize",
      "chapter": "Biochemistry > Heme Synthesis and Porphyrias"
    },
    {
      "resource": "Bootcamp",
      "chapter": "Gastroenterology > Bilirubin Metabolism and Jaundice"
    }
  ]
},
  "pearls": [
    {"title": "Two rate-limiting enzymes", "content": "ALA synthase limits heme synthesis; heme oxygenase limits bilirubin production."},
    {"title": "Ring rule for porphyrias", "content": "Block before the ring: belly, nerves and mind. Block after the ring: light-sensitive skin."},
    {"title": "Low heme drives porphyria", "content": "When heme falls, ALAS1 loses its brake and pushes more precursors into the block."},
    {"title": "Lead hits twice", "content": "Lead inhibits ALA dehydratase (step 2) and ferrochelatase (step 8)."},
    {"title": "Sideroblastic is not iron deficient", "content": "Iron is plentiful but trapped in mitochondria because porphyrin is lacking."},
    {"title": "Conjugated or unconjugated first", "content": "Conjugation happens in the liver, so the type of bilirubin tells you which side of that step has failed."},
    {"title": "Bilirubin in urine is conjugated", "content": "Unconjugated bilirubin is poorly soluble and bound to albumin, so it stays out of urine."},
    {"title": "Pale stool, dark urine", "content": "Bile is not reaching the gut. Absent urinary urobilinogen confirms obstruction."},
    {"title": "PCT blisters, EPP does not", "content": "Both are photosensitive, but erythropoietic protoporphyria is acute and non-blistering."},
    {"title": "Newborn jaundice", "content": "UGT takes about 4 weeks to mature; phototherapy prevents kernicterus when bilirubin is too high."}
  ],
  "mindmap": `## Heme Structure and Use
### Porphyrin
* **Ring**: four pyrroles binding iron
* **Fe2+**: carries oxygen
* **Fe3+**: methemoglobin, cannot carry oxygen
### Heme Proteins
* **Hemoglobin and myoglobin**: oxygen; 6-7 g new Hb/day
* **CYP enzymes**: liver drug metabolism, first pass
* **Others**: cytochromes, catalase, NOS, peroxidase

## Heme Synthesis
### Location and Substrates
* **Sites**: bone marrow 85%, liver
* **Mitochondria**: steps 1, 6, 7, 8
* **Cytosol**: steps 2-5
* **Substrates**: glycine + succinyl CoA
### Key Enzymes
* **ALA synthase**: rate-limiting, PLP
* **ALA dehydratase**: zinc enzyme
* **PBG deaminase**: makes hydroxymethylbilane
* **Ferrochelatase**: inserts Fe2+
### Regulation
* **ALAS1**: inhibited by hemin
* **ALAS2**: erythroid, controlled by Fe2+

## Synthesis Disorders
### Anemia and Lead
* **B6 deficiency**: microcytic sideroblastic anemia
* **ALAS2 mutation**: X-linked, ringed sideroblasts
* **Lead**: blocks ALA dehydratase and ferrochelatase; ALA mimics GABA
### Porphyrias
* **Shared**: heme down, ALAS1 up
* **AIP**: PBG deaminase, 5 P's, not photosensitive
* **PCT**: uroporphyrinogen decarboxylase, skin disease
* **EPP**: ferrochelatase, non-blistering photosensitivity

## Heme Degradation
### Macrophage
* **Heme oxygenase**: rate-limiting, makes biliverdin (green)
* **Reduction**: biliverdin to bilirubin
### Blood and Liver
* **UCB**: bound to albumin
* **Bilirubin UGT**: adds 2 glucuronic acids
* **Bile secretion**: rate-limiting for degradation
### Intestine and Kidney
* **Urobilinogen**: colorless
* **Stercobilin**: brown stool
* **Urobilin**: yellow urine

## Jaundice
### Acquired Types
* **Hemolytic**: UCB up, urine urobilinogen up
* **Hepatocellular**: reduced conjugation, UCB up; figure shows both forms up
* **Obstructive**: CB up, dark urine, no urobilinogen, pale stool
### Hereditary Types
* **Gilbert**: UGT about 30%, harmless
* **Crigler-Najjar**: UGT absent or severely reduced, high UCB
* **Dubin-Johnson**: ABCC2 export defect
* **Rotor**: uptake defect, mostly conjugated
### Newborn
* **Cause**: low UGT until about 4 weeks
* **Kernicterus**: UCB in basal ganglia
* **Treatment**: phototherapy
`
});
