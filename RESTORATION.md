# Restoration record

The starting point is commit `148e4336c1bbc3848c1047193895dba2913becd6`. Line references below refer to the unchanged [2701.txt](2701.txt).

## Text and presentation

- Preserved the fork’s title and Hawthorne dedication. The dedication does not appear in this Gutenberg file. The textual comparison begins with Etymology. Publisher notices and transcriber notes remain in the source file outside the reading text.
- Restored the 26 words between “individuality, and” and “creature identical” in [Chapter 32](chapter/032-cetology.md) from lines 5469–5471.
- Repaired the orphan emphasis mark in Chapter 3, nested dialogue in Chapter 54 and the missing opening quote before “Hands off!” in Chapter 90 (line 15316). Corrected reversed quote marks and finished the typography pass on Chapter 91.
- Converted Chapters 92–135 and the epilogue from the bundled text. Retained authorial notes, verse lines, stage directions and the epilogue’s Job quotation. Applied smart punctuation, typographic emphasis and italics for ship names. New prose uses a single line per paragraph. Earlier soft wrapping remains.
- Standardized headings, corrected filenames in Chapters 36, 81 and 91, and archived the old web template and README under history. The historic editing notes describe the earlier workflow.
- Kept the four pound signs in Chapters 24, 89 and 90. The source transcription explains its use of L for pounds. Chapters 26 and 27 retain the fork’s ampersands. Accent and case differences such as Señor and Dürer are editorial typography.

## Open readings

These are review candidates, not established errors. No conjectural spelling changes have been made.

| Location | Source reading | Reason to retain for review |
| --- | --- | --- |
| Extracts, line 443 | blows--bowes--bo-o-os! | May be a deliberate rendering of a diminishing cry. |
| Chapter 1, line 709 | AFFGHANISTAN | Historical spelling in a mock headline. |
| Chapter 24, lines 4607–4617 | Two asterisk references, one note | Both markers are in the source. Their relationship is ambiguous. |
| Chapter 135, line 21264 | The Chase.--Third Day. | The period before the dash differs from the two preceding titles. |

## What the test establishes

The build checks the SHA-256 of the original bytes, section order, headings, rendered word sequence, and counts of asterisks, question marks, exclamation marks and pound signs. It uses Marked to render the Markdown, then compares each section to its source. Comparison folds case and diacritics, treats A.D. and AD alike, normalizes currency and ampersands, and compares alphanumeric tokens in order.

A passing check does not certify punctuation, case, emphasis, paragraph boundaries or source accuracy. The text has not been collated against a first edition. Read sensitive passages in context before making editorial decisions.
