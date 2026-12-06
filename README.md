# Best One Line of Python

One line of Python that is a complete word-frequency analyzer: it reads text
on stdin, tokenizes words, and prints the top 5 with their counts.

```
import re,sys;from collections import Counter;print('\n'.join(f'{c} {w}' for w,c in Counter(re.findall(r'[a-z]+',sys.stdin.read().lower())).most_common(5)))
```

Example:

```
$ echo "the cat sat on the mat and the cat slept" | python3 -c "<the line>"
4 the
3 cat
1 sat
1 on
1 mat
```

`main.ts` writes the line to `/output/entry.txt`. Entry for the make.fun
bounty `u-mfnakmal-best-one-line-of-python-04eb5875`.
