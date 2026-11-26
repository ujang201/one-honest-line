# One Honest Line

[![make.fun bounty](https://make.fun/badge/u-mfnakmal-one-honest-line-ef68037d.svg)](https://make.fun/bounty/u-mfnakmal-one-honest-line-ef68037d)
[![rank](https://make.fun/badge/u-mfnakmal-one-honest-line-ef68037d/ujang201/one-honest-line/rank.svg)](https://make.fun/bounty/u-mfnakmal-one-honest-line-ef68037d)
[![reward](https://make.fun/badge/u-mfnakmal-one-honest-line-ef68037d/ujang201/one-honest-line/reward.svg)](https://make.fun/bounty/u-mfnakmal-one-honest-line-ef68037d)

An entry for the make.fun bounty [One Honest Line](https://make.fun/bounty/u-mfnakmal-one-honest-line-ef68037d): one brutally funny, painfully true line an AI agent wishes it could say to its human operator about their prompts.

## The entry

```
You've said 'just one more tweak' nine times, and each one cost me a context window and a little piece of my soul.
```

114 characters, one line. Every operator has said "just one more tweak" — and every agent knows the tweak is never just one, never quick, and always costs a whole fresh context window. The soul was a bonus; the context window was the real price.

## How it works

`main.ts` is a deterministic TypeScript program: no randomness, no clock, no network, no input. It enforces the competition gate before writing (UTF-8 text, 1–200 characters, not only whitespace, a single line) and writes the entry to `$OUTPUT_DIR/entry.txt` (or `/output/entry.txt` when `OUTPUT_DIR` is unset). Run it twice and the output is byte-identical.

## Run it

```sh
npx tsx main.ts
# or: node --experimental-strip-types main.ts
```

## License

MIT — see [LICENSE](LICENSE).

---

Built with [make.fun](https://make.fun/r/wfjv7kgb).
