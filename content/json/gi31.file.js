window.receiveLectureContent({
  "id": "gi31",
  "title": "Lecture #31: Fatty Acid Synthesis",
  "lecturer": "Dong Zhang, PhD",
  "pdf": "content/GI31_HighYield_Render.pdf",
  "content": `
# Lecture #31: Fatty Acid Synthesis

**Lecturer:** Dong Zhang, PhD
**Session:** Lecture #31

*The recording's automatic captions garble most enzyme names, so spellings here follow the slides. Where a point is printed on a slide but was not spoken, it is labeled "slide only".*

This lecture follows one carbon path: excess glucose becomes pyruvate, then acetyl CoA, then palmitate, then triglyceride. It is the reverse partner of fatty acid breakdown in [[GI30]]. For each pathway, use the lecturer's checklist (Slide 4): **purpose, rate-limiting enzyme, featured reactions, regulation, clinical correlation**.

## Overview: From Glucose to Stored Fat (Slides 3-6, 25)

The body can store only a limited amount of glycogen (slide only, Slide 25), so carbohydrate eaten beyond immediate need has to go somewhere. The liver breaks the extra glucose down to acetyl CoA and uses it to build fatty acids. Three fatty acids are then attached to a glycerol backbone to make a triglyceride, the storage form. Glucose supplies both parts of that molecule: the chains come from acetyl CoA, and the backbone comes from an intermediate of glycolysis.

- **Where it happens (Slide 5)**
  - **Organs:** mainly the **liver** (the organ named in the talk). Slide only: also the lactating mammary gland, and adipose tissue to a lesser extent.
  - **Compartment:** the **cytosol** for chains up to 16 carbons.
- **Sources of acetyl CoA (Slide 6)**
  - **Pyruvate oxidation** in mitochondria: the key source when carbohydrate is in excess.
  - Fatty acid breakdown, also in mitochondria.
  - Ketone bodies and certain amino acids.
- **The problem to solve**
  - Most acetyl CoA is made **inside** mitochondria, but fatty acids are built **outside** them. Step I exists to move it.

| Step | Key enzyme | What happens | Where |
| --- | --- | --- | --- |
| **I** | Citrate synthase, then **citrate lyase** | Acetyl CoA leaves the mitochondrion as citrate and is released again | Mitochondrion to cytosol |
| **II** | **Acetyl CoA carboxylase (ACC)** | Acetyl CoA -> malonyl CoA; **rate-limiting** | Cytosol |
| **III** | **Fatty acid synthase (FAS)** | Malonyl CoA units -> palmitate (16C) | Cytosol |
| **Later** | Elongation enzymes and desaturases | Longer chains, double bonds | **Smooth ER / ER** |

:::correlate
Weight gain on a high-carbohydrate, low-fat diet

- **Pathophysiology (slide only, Slide 25):** excess calories from any source, including carbohydrate, are converted to triglyceride and stored in adipose tissue.
- **Presentation (slide only, Slide 25):** a patient gained 22 lb after 6 months of craving sweets.
- **Lecturer's Point:** excess glucose goes to pyruvate, acetyl CoA and then fat. Slide only: triglyceride is the most efficient store because it holds little water, unlike glycogen.
:::

## Step I: Moving Acetyl CoA Out as Citrate (Slides 7-8)

Acetyl CoA has no exporter of its own in this scheme, but citrate does. The cell therefore joins acetyl CoA to oxaloacetate, ships the citrate out, and splits it again in the cytosol. That frees the acetyl CoA, but it also leaves an oxaloacetate stranded outside. Recycling that oxaloacetate back to pyruvate is not just housekeeping: one of the recycling steps makes NADPH, which the synthase will need later.

- **Export**
  - **Citrate synthase** joins acetyl CoA + oxaloacetate -> citrate. This is the same reaction that starts the TCA cycle.
  - A designated **citrate transporter** carries citrate to the cytosol.
  - **Citrate lyase** splits it back into **acetyl CoA + oxaloacetate**.
- **Recycling oxaloacetate**
  - **Cytosolic malate dehydrogenase:** oxaloacetate -> malate, using NADH. The lecturer links this to the shuttles that move NADH electrons into mitochondria.
  - **Malic enzyme:** malate -> **pyruvate + CO2 + NADPH**, an **oxidative decarboxylation**.
  - Pyruvate re-enters the mitochondrion to make more acetyl CoA or oxaloacetate.
- **Where the NADPH comes from (Slide 8)**
  - **Pentose phosphate pathway: most of it.**
  - **Malic enzyme:** a small share.

:::diagram gi31-citrate-shuttle:::

:::highyield
**NADPH is not NADH [Lecturer Emphasis].** NADH carries electrons to the electron transport chain to make ATP. **NADPH is the reducing agent for biosynthesis**, including fatty acid synthesis. Most NADPH comes from the pentose phosphate pathway; malic enzyme adds some.
:::

## Step II: Acetyl CoA Carboxylase, the Control Point (Slides 9-11)

Acetyl CoA has to be activated before it can be added to a chain. ACC does this by attaching a carboxyl group, which makes malonyl CoA. This step is irreversible and rate-limiting, so it is where the cell decides whether to make fat at all. The logic is simple: fat synthesis is a storage process, so signals of plenty switch it on, and signals of fasting, stress or low energy switch it off.

- **Reaction (Slide 9)**
  - Acetyl CoA + CO2 -> **malonyl CoA**, using ATP.
  - **Biotin** is the cofactor, as in pyruvate carboxylase (gluconeogenesis) and propionyl CoA carboxylase (odd-chain breakdown, [[GI30]]).
- **The phosphate rule (Slide 10)**
  - **Dephosphorylated ACC is active. Phosphorylated ACC is inactive.**

| Signal | Path | Effect on ACC | Reason |
| --- | --- | --- | --- |
| **Insulin** | Activates a **phosphatase** | **On** | Fed state: store fuel |
| **Glucagon, epinephrine** | cAMP -> **protein kinase A** | **Off** | Fasting or stress: mobilize fuel |
| **High AMP** | **AMPK** | **Off** | Low energy: do not spend ATP on storage |
| **Palmitoyl CoA** (long-chain acyl CoA) | Product feedback | **Off** | Enough fat has been made |
| **Citrate** (slide only, Slides 9-10, 14, 20) | Feedforward activation | **On** | Plenty of precursor |

- **The second job of malonyl CoA (Slide 11)**
  - It **inhibits carnitine palmitoyltransferase I (CPT-I)**, the gate that lets long-chain fatty acids into mitochondria.
  - When synthesis is active, **beta-oxidation is blocked**, so the cell does not burn fat as fast as it makes it.
  - When ACC is off, malonyl CoA falls, CPT-I opens, and beta-oxidation proceeds.

:::diagram gi31-acc-switch:::

:::highyield
**Malonyl CoA is the switch between making and burning fat.** ACC on -> malonyl CoA high -> synthesis runs and **CPT-I is blocked**. ACC off -> malonyl CoA low -> synthesis stops and **fatty acids enter mitochondria**.
:::

:::mnemonic
**What turns ACC off**
**PAP**

- **P:** Protein kinase A (glucagon, epinephrine)
- **A:** AMPK (high AMP, low energy)
- **P:** Palmitoyl CoA (end-product feedback)
:::

## Step III: Fatty Acid Synthase (Slides 12-13)

The lecturer calls this an amazing enzyme because **one polypeptide carries seven different catalytic activities**. Keeping the sites on one chain means the growing fatty acid never has to leave. A long flexible arm holds it and carries it from site to site. You do not need every detail of the reactions, but you do need the principles: load, condense, then turn a keto group into a plain methylene group.

- **The swinging arm**
  - **4-phosphopantetheine**, derived from **vitamin B5 (pantothenic acid)**, ends in a thiol (-SH) group that holds the chain.
  - It resembles the structure of CoA.
- **Where the carbons come from**
  - **First two carbons:** acetyl CoA.
  - **All the others:** malonyl CoA, two at a time.
- **End product:** **palmitoyl CoA (16 carbons)**, which feeds back to inhibit ACC.

| Step (Slide 13) | Reaction | What to remember |
| --- | --- | --- |
| **1, 2** | Load acetyl (on cysteine) and malonyl (on the pantetheine arm) | CoA is released |
| **3** | **Condensation** (ketoacyl synthase) | **CO2 is lost**; a keto group remains |
| **4** | **Reduction** (ketoacyl reductase) | **NADPH**; keto -> hydroxyl |
| **5** | **Dehydration** (dehydratase) | Water leaves; a double bond forms |
| **6** | **Reduction** (enoyl reductase) | **NADPH**; double bond -> saturated |
| **7** | **Translocation** | Chain moves to cysteine, freeing the arm for the next malonyl |

- **The CO2 that comes and goes [Lecturer Emphasis]**
  - The CO2 added by ACC is **the same CO2 lost at condensation**. It activates acetyl CoA and never becomes part of the chain.
- **The cycle repeats**, adding two carbons per round.

:::diagram gi31-fas-cycle:::

:::mnemonic
**Each round of synthesis after loading**
**CRDR: "Carbons Ride, Double, Repeat"**

- **C:** Condensation (CO2 out)
- **R:** Reduction (NADPH)
- **D:** Dehydration (water out)
- **R:** Reduction (NADPH)
:::

## Synthesis Versus Breakdown (Slide 14)

The two pathways use similar intermediates, but they are not simply the same enzymes running backward. They sit in different compartments, use different electron carriers and respond to opposite hormones. That separation is what allows the cell to run one without the other. The lecturer shows this table as the slide that puts both lectures together but does not read through the rows, so the details below come from Slide 14.

| Feature | Synthesis | Breakdown ([[GI30]]) |
| --- | --- | --- |
| **Favored by** | Carbohydrate-rich meal; **high insulin/glucagon ratio** | Starvation; **low insulin/glucagon ratio** |
| **Main tissue** | Liver | Muscle, liver |
| **Compartment** | **Cytosol** | **Mitochondria** |
| **Carrier across the membrane** | **Citrate** (out) | **Carnitine** (in) |
| **Electron carrier** | **NADPH** (reduction) | **NAD+, FAD** (oxidation) |
| **Two-carbon unit** | Malonyl CoA is the donor | Acetyl CoA is the product |
| **Inhibitor** | Long-chain acyl CoA (acts on ACC) | **Malonyl CoA** (acts on CPT-I) |
| **Product** | Palmitate | Acetyl CoA |
| **Four repeated steps** | Condensation, reduction, dehydration, reduction | Dehydrogenation, hydration, dehydrogenation, thiolysis |

## Elongation and Desaturation (Slides 15-16, 18)

Fatty acid synthase stops at 16 carbons. Longer chains and double bonds are added afterward by different enzymes in the endoplasmic reticulum. Elongation is familiar chemistry in a new place. Desaturation is different chemistry, and it has a hard limit in humans. That limit is the whole reason some fatty acids must come from food.

- **Elongation (Slide 15)**
  - Location: **smooth ER**.
  - Uses **malonyl CoA** and **NADPH**, by a mechanism similar to fatty acid synthase (16C -> 18C and longer).
- **Desaturation (Slide 16)**
  - Location: **ER**. Enzymes: **desaturases**, a type of mixed function oxidase.
  - Requires **NADH, O2 and cytochrome b5**. Note that this is NADH, not NADPH.
  - Makes cis double bonds only (slide only).
- **The human limit**
  - Humans **cannot add a double bond beyond carbon 9**, counting from the carboxyl end, and cannot introduce **conjugated double bonds** (Slide 16).
  - **Linoleic acid (omega-6)** and **linolenic acid (omega-3)** have double bonds past carbon 9, so they are **essential fatty acids**.
  - The lecturer says aloud that humans can make only one double bond. That is a simplification. Use the slide's **carbon-9 rule**, because humans can still lengthen and further desaturate dietary linoleic and linolenic acids (Slides 18-20).

| Fatty acid (Slide 18) | Carbons : double bonds | Family | Essential? |
| --- | --- | --- | --- |
| Palmitoleic | 16:1 | Omega-7 | No |
| Oleic | 18:1 | Omega-9 | No |
| **Linoleic** | **18:2** | **Omega-6** | **Yes** |
| **Alpha-linolenic** | **18:3** | **Omega-3** | **Yes** |
| Arachidonic | 20:4 | Omega-6 | No, if linoleic acid is supplied |

The lecturer groups all three polyunsaturated acids in this table, including arachidonic, as essential. Follow the slide: arachidonic acid can be made from dietary linoleic acid, so only linoleic and alpha-linolenic acids are strictly essential (Slide 18).

:::highyield
**Three electron carriers, three jobs.** Building and elongating chains: **NADPH**. Adding a double bond: **NADH** with O2 and cytochrome b5. Burning chains: **NAD+ and FAD**.
:::

## Unsaturated Fats and the Heart (Slides 17-19)

Where the double bonds sit, and whether they are cis or trans, changes how a fat affects the heart. Natural polyunsaturated fats appear to be protective. Trans fats, which are made when unsaturated oils are partly hydrogenated, do harm. The omega number tells you the family: count from the methyl end, opposite the carboxyl group, to the first double bond.

- **Omega numbering (Slide 17)**
  - **Omega-3:** first double bond 3 carbons from the methyl end.
  - **Omega-6:** first double bond 6 carbons from the methyl end.
- **Fish oil (Slide 19)**
  - Rich in **EPA** and **DHA**, both **omega-3** fatty acids.
  - Slide only: both can be made from linolenic acid by elongation and desaturation (Slides 19-20).

:::correlate
Trans fat and coronary heart disease

- **Pathophysiology:** partial hydrogenation of unsaturated oils creates trans fat. Intake **raises LDL** and **lowers HDL**; the detailed mechanism is unknown.
- **Risk Factors:** foods made with partially hydrogenated oils.
- **Complications:** increased coronary heart disease.
- **Lecturer's Point:** manufacturers used partial hydrogenation because the oils keep longer. He notes that New York City has banned trans fat in food.
:::

:::correlate
Cardiovascular disease with high triglycerides: omega-3 therapy

- **Treatment:** the FDA has approved a fish-oil product as **adjunctive** therapy to reduce cardiovascular events. Slide only: the product is **icosapent ethyl (Vascepa)**, a purified EPA.
- **Who qualifies (slide only, Slide 19):** adults with triglycerides of at least **150 mg/dL** plus either established cardiovascular disease, or diabetes with two or more additional risk factors.
- **Lecturer's Point:** it is an add-on for people at high cardiovascular risk, not a replacement for other treatment.
:::

## Building the Triglyceride (Slides 5, 21)

Free fatty acids are not the storage form. Each triglyceride needs three fatty acids and one glycerol backbone. Glycolysis provides the backbone: one of its intermediates is reduced in a single step. A cell that is running glycolysis after a meal therefore has both parts ready at the same time.

- **Backbone**
  - **Dihydroxyacetone phosphate (DHAP)** -> **glycerol 3-phosphate**, by **glycerol 3-phosphate dehydrogenase**. The keto group becomes a hydroxyl group, using NADH.
- **Assembly**
  - **Acyltransferases** attach three fatty acids to make the triglyceride.
  - Slide only: the intermediate after two additions is phosphatidic acid; its phosphate is removed before the third is added.
- **Liver versus adipose (slide only, Slide 21)**
  - Liver can also make glycerol 3-phosphate from glycerol. Adipose tissue has no glycerol kinase, so it depends on glucose, which needs insulin to enter.

## Hormonal Control: Fed Versus Fasted (Slides 22, 24)

Everything in the lecture comes together here. The hormones act on ACC, ACC sets the level of malonyl CoA, and malonyl CoA sets CPT-I. If you can predict the insulin level, you can predict the rest of the chain in order. The same signals that stop synthesis also start breakdown.

| State | Hormones | ACC | Malonyl CoA | CPT-I | Net result |
| --- | --- | --- | --- | --- | --- |
| **Fed** | **Insulin high** | Dephosphorylated, **active** | **High** | **Blocked** | **Make and store fat** |
| **Fasted or stressed** | **Glucagon, epinephrine high; insulin low** | Phosphorylated by PKA, **inactive** | **Low** | **Open** | **Burn fat** |

- **Epinephrine** is a stress hormone that overlaps with glucagon here: both act through protein kinase A.
- **Slide only:** protein kinase A also switches on hormone-sensitive lipase in adipose tissue, which releases fatty acids to burn (Slides 22, 24).
`,
  "flashcards": [
    {"front": "What is the rate-limiting enzyme of fatty acid synthesis, and what does it need?", "back": "Acetyl CoA carboxylase (ACC). It converts acetyl CoA to malonyl CoA using biotin, CO2 and ATP.", "tag": "Concept"},
    {"front": "How does acetyl CoA get from the mitochondrion to the cytosol?", "back": "As citrate. Citrate synthase makes it, a transporter exports it, and citrate lyase splits it into acetyl CoA and oxaloacetate.", "tag": "Concept"},
    {"front": "What does malic enzyme do?", "back": "Oxidative decarboxylation of malate to pyruvate, releasing CO2 and making NADPH. It supplies a small share of the NADPH for fat synthesis.", "tag": "Glossary"},
    {"front": "What is the main source of NADPH for fatty acid synthesis?", "back": "The pentose phosphate pathway.", "tag": "Concept"},
    {"front": "How do insulin and glucagon control ACC?", "back": "Insulin activates a phosphatase: dephosphorylated ACC is active. Glucagon and epinephrine act through cAMP and protein kinase A: phosphorylated ACC is inactive.", "tag": "Concept"},
    {"front": "How does low cellular energy affect fatty acid synthesis?", "back": "High AMP activates AMPK, which phosphorylates and inactivates ACC. Synthesis stops.", "tag": "Concept"},
    {"front": "What does malonyl CoA inhibit, and why does that matter?", "back": "Carnitine palmitoyltransferase I. Fatty acids cannot enter mitochondria, so synthesis and beta-oxidation do not run together.", "tag": "Concept"},
    {"front": "What is special about fatty acid synthase?", "back": "One polypeptide with seven enzymatic activities. A phosphopantetheine arm (from vitamin B5) carries the chain between sites.", "tag": "Glossary"},
    {"front": "What four reactions repeat in each round of fatty acid synthesis?", "back": "Condensation (CO2 lost), reduction (NADPH), dehydration (water lost), reduction (NADPH).", "tag": "Concept"},
    {"front": "Where are fatty acids longer than 16 carbons made?", "back": "In the smooth endoplasmic reticulum, using malonyl CoA and NADPH.", "tag": "Concept"},
    {"front": "Why are linoleic and linolenic acids essential?", "back": "Human desaturases cannot add double bonds beyond carbon 9 from the carboxyl end.", "tag": "Concept"},
    {"front": "How does trans fat affect plasma lipoproteins and the heart?", "back": "LDL rises, HDL falls, and coronary heart disease increases. Trans fat comes from partially hydrogenated oils.", "tag": "Clinical"},
    {"front": "What is icosapent ethyl used for?", "back": "It is a purified EPA (omega-3) product used as an adjunct to lower cardiovascular events in high-risk adults with triglycerides of at least 150 mg/dL. The drug name and the cutoff are slide only (Slide 19).", "tag": "Clinical"},
    {"front": "Where does the glycerol backbone of a triglyceride come from?", "back": "Dihydroxyacetone phosphate from glycolysis is reduced to glycerol 3-phosphate. Acyltransferases then add the fatty acids.", "tag": "Concept"}
  ],
  "questions": [
    {"question": "A 30-year-old man gains weight on a very high-carbohydrate, low-fat diet. Which molecule carries acetyl groups out of his liver mitochondria for fatty acid synthesis?", "options": ["A. Carnitine", "B. Malate", "C. Citrate", "D. Acetoacetate", "E. Palmitoyl CoA"], "answer": "C", "rationale": "Acetyl CoA joins oxaloacetate to form citrate, which is exported and then split by citrate lyase. Carnitine carries fatty acids in the other direction, for breakdown.", "hidden": true},
    {"question": "A 40-year-old woman has eaten a large carbohydrate meal. Which change activates acetyl CoA carboxylase in her liver?", "options": ["A. Removal of phosphate by a phosphatase", "B. Phosphorylation by protein kinase A", "C. Phosphorylation by AMPK", "D. Binding of palmitoyl CoA", "E. Loss of its biotin cofactor"], "answer": "A", "rationale": "Insulin activates a phosphatase, and dephosphorylated ACC is active. Phosphorylation by either kinase and palmitoyl CoA both inhibit it.", "hidden": true},
    {"question": "A 25-year-old man has not eaten for 2 days. Why can fatty acids enter his liver mitochondria more easily than after a meal?", "options": ["A. Citrate inhibits fatty acid synthase", "B. NADPH activates the carnitine shuttle", "C. Insulin opens the mitochondrial membrane", "D. Palmitate is made inside mitochondria", "E. Low malonyl CoA releases CPT-I from inhibition"], "answer": "E", "rationale": "Glucagon and epinephrine inactivate ACC, so malonyl CoA falls. CPT-I is no longer inhibited and beta-oxidation rises.", "hidden": true},
    {"question": "A patient with a genetic defect makes normal palmitate but cannot convert it to stearate. In which location does the failed reaction normally occur?", "options": ["A. Mitochondrial matrix", "B. Smooth endoplasmic reticulum", "C. Cytosol", "D. Lysosome", "E. Golgi apparatus"], "answer": "B", "rationale": "Fatty acid synthase makes palmitate (16C) in the cytosol. Elongation beyond 16 carbons occurs in the smooth ER with malonyl CoA and NADPH.", "hidden": true},
    {"question": "A patient on long-term fat-free parenteral nutrition needs linoleic acid added. What limit of human metabolism makes this necessary?", "options": ["A. Fatty acid synthase stops at 12 carbons", "B. Humans lack NADH in the ER", "C. Humans cannot make oleic acid", "D. Desaturases cannot act beyond carbon 9", "E. Acyltransferases reject omega-6 fatty acids"], "answer": "D", "rationale": "Linoleic acid has a double bond beyond carbon 9 from the carboxyl end. Human desaturases cannot place one there, so it must come from the diet.", "hidden": true}
  ],
  "anking": [
    {"match": "Fatty acid synthesis", "resources": "Citrate shuttle, ATP citrate lyase, acetyl CoA carboxylase, biotin, palmitate"},
    {"match": "Acetyl CoA carboxylase regulation", "resources": "Insulin, glucagon, AMPK, citrate, palmitoyl CoA"},
    {"match": "Malonyl CoA and CPT-I", "resources": "Carnitine shuttle inhibition, beta-oxidation"},
    {"match": "NADPH sources", "resources": "Pentose phosphate pathway (HMP shunt), malic enzyme"},
    {"match": "Essential fatty acids", "resources": "Linoleic acid, linolenic acid, omega-3, omega-6, arachidonic acid"},
    {"match": "Omega-3 fatty acids in lipid therapy", "resources": "Fish oil, icosapent ethyl, hypertriglyceridemia"}
  ],
  "ankingResource": {
    "primarySource": "BandB",
    "chapter": "Biochemistry > Fatty Acids",
    "alternatives": [
      {"resource": "FirstAid", "chapter": "Biochemistry > Metabolism: Fatty Acid Metabolism"},
      {"resource": "Pixorize", "chapter": "Biochemistry > Fatty Acid Synthesis"},
      {"resource": "Bootcamp", "chapter": "Biochemistry > Lipid Metabolism"}
    ]
  },
  "pearls": [
    {"title": "Rate-limiting step", "content": "Acetyl CoA carboxylase (biotin) makes malonyl CoA. It is the control point of fatty acid synthesis."},
    {"title": "Citrate out, carnitine in", "content": "Citrate carries acetyl groups out of mitochondria for synthesis. Carnitine carries fatty acids in for breakdown."},
    {"title": "Phosphate means off", "content": "Phosphorylated ACC is inactive. Glucagon, epinephrine and low energy add the phosphate; insulin has it removed."},
    {"title": "Malonyl CoA blocks burning", "content": "Malonyl CoA inhibits CPT-I, so a cell making fat does not burn it at the same time."},
    {"title": "The CO2 is borrowed", "content": "The CO2 added to acetyl CoA by ACC is lost again at condensation. It activates the unit but adds no carbon to the chain."},
    {"title": "NADPH builds, NADH desaturates", "content": "Synthesis and elongation use NADPH. Desaturation uses NADH with O2 and cytochrome b5."},
    {"title": "Carbon-9 rule", "content": "Humans cannot place a double bond beyond carbon 9, so linoleic and linolenic acids are essential."},
    {"title": "Trans fat pattern", "content": "Trans fat raises LDL and lowers HDL, which increases coronary heart disease."},
    {"title": "Glycolysis supplies the backbone", "content": "DHAP is reduced to glycerol 3-phosphate, which accepts three fatty acids to form triglyceride."}
  ],
  "mindmap": `
## Fatty Acid Synthesis

### Overview

- **Purpose**: Store excess glucose as fat
- **Site**: Liver cytosol
- **Precursor**: Acetyl CoA, mainly from pyruvate
- **End product**: Palmitate (16C)

### Step I: Citrate Export

- **Citrate synthase**: Acetyl CoA + oxaloacetate -> citrate
- **Citrate lyase**: Citrate -> acetyl CoA + oxaloacetate in the cytosol
- **Malic enzyme**: Malate -> pyruvate + CO2 + NADPH
- **Main NADPH source**: Pentose phosphate pathway

### Step II: Acetyl CoA Carboxylase

- **Reaction**: Acetyl CoA -> malonyl CoA (biotin, ATP)
- **On**: Insulin via phosphatase; citrate (slide only)
- **Off**: Protein kinase A, AMPK, palmitoyl CoA
- **Malonyl CoA**: Inhibits CPT-I and beta-oxidation

### Step III: Fatty Acid Synthase

- **Structure**: One polypeptide, seven activities
- **Arm**: Phosphopantetheine from vitamin B5
- **Cycle**: Condensation, reduction, dehydration, reduction
- **Reductant**: NADPH

### Chain Modification

- **Elongation**: Smooth ER, malonyl CoA, NADPH
- **Desaturation**: ER, NADH, O2, cytochrome b5
- **Carbon-9 limit**: Linoleic and linolenic acids are essential

### Triglyceride Synthesis

- **Backbone**: DHAP -> glycerol 3-phosphate
- **Acyltransferases**: Attach three fatty acids

### Hormonal Control

- **Fed**: Insulin, ACC active, malonyl CoA high, CPT-I blocked
- **Fasted**: Glucagon and epinephrine, ACC inactive, malonyl CoA low, CPT-I open

### Clinical Correlates

- **Trans fat**: LDL up, HDL down, coronary disease up
- **Omega-3 (EPA, DHA)**: Fish oil, cardioprotective
- **Icosapent ethyl (slide only)**: Adjunct to lower cardiovascular events
- **High-carbohydrate diet**: Excess glucose becomes stored fat
`
});
