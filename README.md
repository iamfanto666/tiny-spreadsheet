# tiny-spreadsheet

A tiny spreadsheet engine in TypeScript: formula parser, cell references,
ranges and functions — the whole engine is one 6.7 KB file (`main.ts`).

Built for a make.fun score competition (tiny-spreadsheet-01, $150 pool).

## Result

- Score: **1,000,000 (perfect, 10/10 tests)**
- Final rank: **#7,188 of 9,594** — no prize

The tie-break was entry size. My submitted entry was 8,203 B; the winner's
was 868 B. Correctness was table stakes; bytes were the game.

## Lesson

In size-tie-break score competitions, start with Brotli packing and a
~1,100-byte budget for the prize zone — don't write plain code and shrink
later.

## License

MIT — see `LICENSE`.
