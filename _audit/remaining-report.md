# Question audit for the rest of the revision site

The audit found issues in **30 live question records**. Each affected variant is counted once. The audit covers the banks outside the previous GCSE Foundation and Higher Maths and Physics audits.

| Subject | Live questions | Questions with confirmed issues |
| --- | ---: | ---: |
| Extended GCSE Maths, A-Level Maths and Further Maths | 2,124 | 21 |
| GCSE and A-Level Biology, including Combined Science | 6,960 | 1 |
| GCSE and A-Level Chemistry, including Combined Science | 3,501 | 4 |
| GCSE and A-Level Computer Science | 564 | 4 |
| Total across 31 banks | 13,149 | 30 |

The scan also included 408 records in four archived GCSE Biology and Chemistry banks. It found no confirmed issues in that sample of checks.

## Findings by question

| Bank | Question IDs | Issue and correction |
| --- | --- | --- |
| A-Level Maths Edexcel | `al-2023jun-p2-q02a`, `al-2023jun-p2-q02b`, `al-2023jun-p2-q02c` | The recurrence solutions use the wrong cosine values. The correct 25-term sums are **440, 702 and 378**. Part (b)(ii) also has unbalanced maths delimiters in all three variants. |
| A-Level Maths Edexcel | `al-2023jun-p1-q01a`, `al-2023jun-p1-q01b`, `al-2023jun-p1-q01c` | The integral-rule hint contains a form-feed character inside its fraction command. Restore the escaped TeX command. |
| A-Level Maths Edexcel | `al-2023jun-p1-q04a`, `al-2023jun-p1-q04b`, `al-2023jun-p1-q04c` | The cosine-approximation hint contains control characters in the approximation and fraction commands. Restore the escaped TeX commands. |
| A-Level Maths Edexcel | `al-2023jun-m-q03a` | The intermediate line squares a negative component without parentheses. Use `(-2)^2` to obtain the stated speed. |
| A-Level Maths OCR A | `math-ocra-prob-05` | The seven-mark probability question includes draft notes in both fields, stops at part (a), and has no marks in its worked solution. Finish the prompt and allocate the marks. Both roots are admissible if the completed question asks for the unknown probability. |
| Extended GCSE Maths | `emc-2025-p1-q01a`, `emc-2025-p1-q01b`, `emc-2025-p1-q01c` | The rationalisation examples omit the simplified results. Variant c gives an already-rational denominator since the square root of 9 is 3. |
| Extended GCSE Maths | `emc-2025-p1-q05a`, `emc-2025-p1-q05b`, `emc-2025-p1-q05c` | The solutions omit the angle requested in part (c). The values are approximately 73.14°, 68.27° and 64.31°. Variant a also needs 6.40 cm to show three significant figures. |
| Extended GCSE Maths | `emc-2025-p1-q09a`, `emc-2025-p1-q09b`, `emc-2025-p1-q09c` | Part (c) treats time as continuous in the prompt and as discrete in the solution. Ask for the first whole year that exceeds the threshold. In variant c, rounding the threshold gives year 2, which falls below the stated limit. |
| A-Level Further Maths OCR B MEI | `fmb-lp-05` | The five-mark linear-programming question has six marks in its worked breakdown. |
| A-Level Biology AQA | `bio-p2-2021-09.3-c` | The five-mark evaluation question has four marks in the worked breakdown. State explicitly how to earn the fifth mark. |
| A-Level Chemistry Edexcel | `chem-edx-2022-p3-09-c` | Part (vi) gives away the reaction type it asks students to name. |
| A-Level Chemistry AQA and Edexcel | `chem-aqa-2018-p1-08b-a`, `chem-edx-2019-p1-09-a` | The numerical lines show rounded inputs as exact equalities. Using the printed inputs yields different intermediate results. The stated final values follow from unrounded inputs. |
| A-Level Chemistry OCR A | `chem-ocra-2022-p1-16-c` | The denominator in the activation-energy calculation needs parentheses or a fraction bar. The rounded final result is reproducible from the original inputs. |
| A-Level Computer Science OCR | `cs-ocr-2022-p1-05a-a`, `cs-ocr-2022-p1-05a-c` | The examples lose the loop boundary when laid out on one line. The mark scheme for variant c also labels Python's built-in `print` as a keyword. |
| A-Level Computer Science OCR | `cs-ocr-2022-p1-05c-a` | The mark scheme conflates the 7-bit ASCII standard, byte storage, Unicode code points and encoding width. |
| A-Level Computer Science AQA | `cs-aqa-2022-p1-04-a` | The depth-first trace accepts one call order without specifying which neighbour to visit first. Specify a traversal order or accept both valid traces. |

## Verification

- Every selected record passed through the same structural scan. It compared record and part marks, checked IDs and duplicate prompts within a bank, and scanned prompts, solutions and hints for incomplete fields, broken delimiters and references to missing material.
- Headless Chrome exercised 20,040 distinct TeX expressions with the site's pinned MathJax version and parsed 679 inline SVG instances. The two malformed hint expressions account for six affected records. This checks the assets directly and does not exercise every question card or paper in a live session.
- Numerical rules matched at least one independently calculated value on 133 live and 42 archived records. The live scan compared 1,878 worked equalities and accepted 1,866 automatically. Manual review resolved the retained discrepancies and identified the published errors above. The scan excluded 217 excess tag counts where the scheme explicitly offered alternative or capped marks.
- All 27 Extended GCSE Maths records received a direct prompt and solution review. Most other records received structural checks and selected numerical or wording checks. Full independent solutions and exam-board syllabus alignment remain outside the verified coverage.
- Extended GCSE Maths has 41 named topics with no questions in this checkout. This is a content coverage gap outside the individual question count.

[Question-level findings](remaining-findings.json) · [Per-question ledger](remaining-ledger.jsonl) · [MathJax and SVG results](remaining-rendering.json)

Run `node _audit/remaining.mjs` from the repo root to regenerate the scan and apply the checked findings in [editorial decisions](remaining-editorial.json).
