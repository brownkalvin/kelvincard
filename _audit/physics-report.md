# GCSE and A-Level Physics question audit

## Scope and coverage

The audit includes every Physics record in the eight live banks and the two untiered GCSE archives in `questions/`. The archive banks are retained for older content and are outside the site's current subject list.

| Bank | Records | At least one result independently recalculated from the prompt | Questions with confirmed findings |
| --- | ---: | ---: | ---: |
| AQA Combined Science Physics Foundation | 626 | 101 | 10 |
| AQA Combined Science Physics Higher | 839 | 121 | 11 |
| AQA separate Physics Foundation | 370 | 76 | 13 |
| AQA separate Physics Higher | 533 | 85 | 1 |
| A-Level AQA | 510 | 8 | 9 |
| A-Level Edexcel | 402 | 7 | 6 |
| A-Level OCR A | 442 | 13 | 4 |
| A-Level OCR B | 410 | 11 | 8 |
| **Live total** | **4,132** | **422** | **62** |
| Two archived GCSE banks | 183 | 49 | 0 |

All 4,315 records were checked for required text, IDs, marks, asset references, curriculum flags where applicable, and targeted content checks. The browser parsed all 441 SVGs and rendered all 39 distinct TeX expressions without syntax errors. The mark totals stored in each question matched the explicit marks in its worked solution.

The physics checks had different depths. There were 471 questions with at least one calculation independently matched to inputs in the prompt, 1,393 numeric equalities checked in the working, and 34 questions examined individually in the editorial notes. These categories overlap. For 2,714 live records and 110 archive records, the available evidence was limited to structural and targeted checks. Those records have a ledger entry, but their full explanations and worked solutions have not been independently verified. A match for one part does not certify every part of a multipart question.

## Findings to address first

| Finding | Records | Evidence and proposed correction |
| --- | ---: | --- |
| A-Level final answer off by a factor of one million | 1 | Edexcel `phys-edx-gravitationa-014` gives **55 N** for Earth's gravitational force on Bennu. Using the question's stated masses and separation gives about **5.5 × 10⁷ N**. Correct the answer or change the distance if 55 N was intended. |
| A-Level questions missing inputs when served on their own | 9 | `phys-aqa-mechanicsand-014` asks whether a 100 m escape lane can stop “the lorry above”. Students are not given the speed or stopping time. The others omit data such as an ion's mass and charge, an experiment setup, the drag law, or Mercury's constants. A few prompts that say “above” are self-contained and were excluded from this count. |
| Higher-only material in Foundation banks | 18 | Five Combined Science and thirteen separate Physics records test content such as momentum, the motor or generator effect, seismic and ultrasound detection, or the area under a velocity–time graph. Compare each flagged question against the tier sections before moving it. [AQA separate Physics forces specification](https://www.aqa.org.uk/subjects/physics/gcse/physics-8463/specification/subject-content/forces) · [AQA Combined Science Physics specification](https://www.aqa.org.uk/subjects/science/gcse/science-8464/specification/physics-subject-content) · [AQA co-teaching guide](https://filestore.aqa.org.uk/resources/science/AQA-8464-8463-CO-TEACH.PDF) |
| Separate Physics material in Combined Science banks | 14 confirmed, 2 additional review items | Examples include calculating a turning moment about a pivot, static charging, and pressure–volume changes for a gas at constant temperature. General gas pressure at constant volume and the National Grid are part of Combined Science, so the screen does not flag those topics wholesale. [AQA co-teaching guide](https://filestore.aqa.org.uk/resources/science/AQA-8464-8463-CO-TEACH.PDF) · [AQA particle model specification](https://www.aqa.org.uk/subjects/physics/gcse/physics-8463/specification/subject-content/particle-model-of-matter) |
| Compression illustrated by a hanging mass stretching a spring | 3 | Replace the diagram or omit it where the information needed is in the prompt. |
| Worked solutions that are inconsistent or omit a step | 16 | Twelve use rounded intermediate values as if exact. Two more contain a wrong intermediate value. OCR B `phys-ocrb-wavesandquan-025` skips multiplication by the object height, and `phys-ocrb-scientificli-027` skips converting ions to moles. |
| Physically ambiguous prompts | 2 | AQA `phys-aqa-fieldsandthe-043` needs to specify who does the work on the electron or ask for magnitude. OCR A `phys-ocra-chargeandcur-013` needs to specify which transverse width is used for the Hall voltage. |

The rows overlap. For example, the missing launch data in `phys-aqa-mechanicsand-042` and an inaccurate height calculation are two issues on the same record.

## Secondary review and reuse

- Some schematic force diagrams show only weight and the normal force next to horizontal acceleration problems. The drawings are syntactically valid but could give the wrong impression about the resultant force.
- Two generic explanations call the area under any velocity–time graph “distance”. Signed area gives displacement. The shown examples have non-negative velocity, where the two agree.
- There are 967 exact prompt groups shared across live banks, covering 2,025 records. This includes ordinary sharing between tiers and courses. The script found no exact repeated visible question inside a single bank. Cross-bank reuse is not counted as a defect by itself.

For calculation references, see [AQA GCSE Physics equations](https://www.aqa.org.uk/subjects/physics/gcse/physics-8463/specification/appendix-a-physics-equations) and [OCR A-Level Physics A data and formulae](https://www.ocr.org.uk/Images/667298-data-booklet.pdf).

## Audit files

- [Per-question ledger](physics-ledger.jsonl) has one row for each active and archived record, with the evidence level, recalculations where supported, and its finding codes.
- [Findings by question ID](physics-findings.json) records the evidence and separates confirmed findings from review items.
- [Editorial notes](physics-editorial.json) contain the individually reviewed calculations and missing-context cases.
- [Rendering results](physics-rendering.json) record the Chromium and MathJax pass.
- [Audit script](physics.mjs) regenerates the ledger and findings with `node _audit/physics.mjs`. The findings include the bank checksums for the audited snapshot.
