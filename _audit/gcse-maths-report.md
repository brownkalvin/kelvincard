# GCSE Maths question audit

Scope covers all 2,442 Foundation questions and all 1,694 Higher questions. The two banks and application were left as found for this audit. Extended tier is outside scope.

## Coverage

| Check | Foundation | Higher |
| --- | ---: | ---: |
| Question records audited | 2,442 | 1,694 |
| Independently recomputed answer matches | 2,420 | 1,681 |
| Independent editorial checks | 21 | 12 |
| Result differs from stored answer | 0 | 1 |
| Recomputed result needs a wording or rounding decision | 1 | 0 |
| Explicit final values in worked solutions matched to recalculation | 1,567 | 1,135 |
| Questions with confirmed defects or exact visible duplicates | 267 | 151 |
| Questions with any finding, including review items | 344 | 252 |

The audit exercised the site's actual answer checker for all 4,070 records with typed responses. Every stored answer and listed alternative was accepted by its configured checker. The boundary checks below show where the checker also accepts an incorrect response or rejects an equivalent one. Every record was checked for IDs, required fields, calculator metadata, mark totals, hints, and question assets. Chromium with the site's pinned MathJax parsed all 720 SVGs and rendered 4,999 distinct TeX expressions from prompts, hints, and solutions without reporting markup or TeX errors.

The independent solution checks use the values in each prompt or its diagram data. Numerical expressions, equations, tables, and repeated question templates were evaluated programmatically. For algebra, the script also checks equivalence at multiple values for the expressions it recognises. Proofs and other questions without a reliable automated method have individual editorial notes. A matching final answer does not certify every line of prose in a solution, and successful SVG parsing does not establish that a drawing is mathematically accurate.

## Confirmed findings

| Finding | Foundation | Higher | Example or action |
| --- | ---: | ---: | --- |
| Right angle shown in a diagram that contradicts the question | 78 | 59 | `gcse-f-2017jun-p2-q18a` asks about a triangle with angles 55°, 78°, and 47°. The SVG draws a right angle. Remove or replace the misleading triangles. |
| Correct ASCII inequality rejected | 63 | 50 | The grader rejects a correct interval with `<=` in place of `≤`. Normalise the two forms before comparing. |
| Incorrect ordering accepted | 81 | 0 | A reversed number list passes Foundation questions that explicitly ask for ascending order. Set the questions to ordered and keep ordered lists distinct from roots or sets. |
| Typed scoring can award all marks while omitting a part | 15 | 15 | `gcse-h-2024nov-p1-q03a` accepts part (a) for a five-mark question whose part (b) is a three-mark proof. Give the ungraded part a self-marking step or score the checked part on its own. |
| Exact visible duplicate records | 20 | 20 | Ten duplicate pairs per tier. These have matching displayed prompts, tables, and diagrams. Keep published IDs if consolidating them for saved progress. |
| Simplified equivalent expression rejected | 5 | 2 | The grader can insist on a term such as `4n + 0` and reject `4n`. |
| Worked arithmetic equates an operation on rounded inputs to a result based on unrounded inputs | 2 | 2 | `gcse-h-2024nov-p2-q06a` writes 15.79 ÷ 2.67 = 5.92. The displayed numbers give about 5.91. Use the exact percentages in the ratio. The yes/no conclusions are correct. |
| A bearing with the leading zero omitted passes a three-figure question | 2 | 0 | The grader accepts `35` where the required answer is `035`. |
| Worked gradient method divides by zero at a valid solution | 0 | 2 | For `gcse-h-2024nov-p2-q21a`, `k = 2` gives a vertical QR and horizontal PR. The stored answer is valid, but multiplying gradients cannot establish it. Use perpendicular vectors and a zero dot product. |
| Bounds prompt and answer precision conflict | 0 | 1 | `gcse-h-2024nov-p2-q19b` says 10.5 is given to two significant figures. It has three, and the worked interval uses three. Changing the prompt to three significant figures preserves the intended solution and 120. |
| Wrong sign in worked gradient | 1 | 0 | `gcse-f-2024nov-p1-q24c` gives the fuel-consumption magnitude as the gradient. The signed gradient is −0.08 L/km. |

Counts can overlap when a question has more than one finding.

## Editorial review

- **134 systematic sampling questions** give a non-integer step rounded to one decimal place. A fractional systematic design needs a rule for converting the successive positions to student indices. For a question asking for an “every kth student” interval, use suitable integer data or define the rounding and selection method. One additional question, `gcse-f-2019nov-p2-q08a`, gives 6.2 from 550 ÷ 88 = 6.25 without specifying how to round a halfway value.
- **36 Higher circle questions** illustrate only a radius when the prompt describes angles on a common arc. The written problem is solvable, but the diagram does not show the relationship being tested.
- **Seven Higher algebraic fraction solutions** omit the original denominator's excluded value after cancellation.
- **One Foundation graph question**, `gcse-f-2024nov-p3-q11c`, requires conversion at 64 km, beyond the plotted 40 km. The expected total of 49 miles is correct if the linear relationship is extrapolated.

## Files

- [Question ledger](gcse-maths-ledger.jsonl) contains one row per question, with the verification method, expected result when calculated, and finding codes.
- [Findings by question](gcse-maths-findings.json) contains IDs, evidence, and confirmed or review status.
- [Editorial checks](gcse-maths-editorial.json) records the conclusions of the manual checks.
- [Rendering results](gcse-maths-rendering.json) records the browser pass.
- [Audit script](gcse-maths.mjs) regenerates the ledger and findings. Run `node _audit/gcse-maths.mjs` from the repository root.
