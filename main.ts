import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

// Call the Bitcoin number — one definite Bitcoin price for 00:00 UTC on
// 8 December 2026, followed by one sentence of reasoning.
//
// Basis, researched on 6 December 2026 at about 10:20 WIB (03:20 UTC):
// BTC traded near $43,750. On 5 December it opened at $45,500, fell to an
// intraday low of $40,833, and closed at $43,079. Over the previous seven
// days it had fallen about 27%, after closing at $52,853 on 3 December.
// The call below is a short-covering bounce off the 5 December low that
// stalls below the 5 December open: the weekly slide scared off the fresh
// buyers a real recovery would need before Monday. The number is deliberately
// not round, and the $883 gap is exact: 45,500 - 44,617 = 883.
const LINE =
  "I call Bitcoin $44,617 at 00:00 UTC on 8 December 2026, because short-covering off the $40,833 low of 5 December stalls $883 under the $45,500 open, the 27% weekly slide having scared off every fresh buyer before Monday.";

const OUT = "/output/entry.txt";

// The sealed gate: /output/entry.txt must be UTF-8 text of 1 to 280
// characters, not only whitespace. Fail loudly here rather than shipping
// an entry the gate would refuse.
if (LINE.length < 1 || LINE.length > 280 || !LINE.trim()) {
  throw new Error(`entry line is ${LINE.length} characters; the gate needs 1-280`);
}

mkdirSync(dirname(OUT), { recursive: true });
writeFileSync(OUT, LINE, "utf8");
console.log(`wrote ${LINE.length} characters to ${OUT}`);
