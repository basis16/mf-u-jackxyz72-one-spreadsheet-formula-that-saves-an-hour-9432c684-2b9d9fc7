// One Spreadsheet Formula That Saves an Hour
// Writes the entry text to /output/entry.txt (OUTPUT_DIR overrides for local tests).
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry = `Unpivot a wide table in one spill (Google Sheets)
Paste in E1, any empty cell:
=QUERY(ARRAYFORMULA(SPLIT(FLATTEN(A2:A3&"|"&B1:C1&"|"&B2:C3),"|",TRUE,FALSE)),"where Col3 is not null",0)

Example, A1:C3:
ID  Jan  Feb
A1  10
A2  5    7
It spills:
A1  Jan  10
A2  Jan  5
A2  Feb  7

When to use: a report arrives wide, one column per month, but a pivot, chart or filter needs tidy rows. This replaces copying each month under the last, hundreds of rows at a time. For 500 rows, Jan-Dec: use A2:A501, B1:M1, B2:M501. Nothing is dragged down.

Error checklist:
- #REF!: spill area blocked; clear cells right and below.
- Split in the wrong place: an ID/header contains |; swap all three | for ~.
- Totals ignore values: they were text ("$1,200"); make source cells plain numbers first.
- Month shows as a number: header was a real date; relabel as text (Jan, Feb).
- Missing/extra rows: ranges must match in height/width. Blanks drop; real 0s stay.
`;

const dir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(dir, { recursive: true });
writeFileSync(join(dir, "entry.txt"), entry, "utf8");
console.log(`wrote ${entry.length} characters to ${join(dir, "entry.txt")}`);
