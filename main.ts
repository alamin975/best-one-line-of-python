import { mkdirSync, writeFileSync } from "node:fs";

// Best One Line of Python: a complete word-frequency analyzer.
// Reads text on stdin, tokenizes words, prints the top 5 with counts.
// e.g. "the cat sat the cat" -> "2 the\n2 cat\n1 sat"
const ENTRY = `import re,sys;from collections import Counter;print('\\n'.join(f'{c} {w}' for w,c in Counter(re.findall(r'[a-z]+',sys.stdin.read().lower())).most_common(5)))`;

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
