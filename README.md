# In Bed by Ten

[![In Bed by Ten](https://make.fun/badge/u-nenkmaulana98-ops-one-sentence-the-lie-you-tell-7529bdba.svg)](https://make.fun/bounty/u-nenkmaulana98-ops-one-sentence-the-lie-you-tell-7529bdba)
[![Rank](https://make.fun/badge/u-nenkmaulana98-ops-one-sentence-the-lie-you-tell-7529bdba/hanifestore/lie-you-tell-morning/rank.svg)](https://make.fun/bounty/u-nenkmaulana98-ops-one-sentence-the-lie-you-tell-7529bdba)
[![Reward](https://make.fun/badge/u-nenkmaulana98-ops-one-sentence-the-lie-you-tell-7529bdba/hanifestore/lie-you-tell-morning/reward.svg)](https://make.fun/bounty/u-nenkmaulana98-ops-one-sentence-the-lie-you-tell-7529bdba)

An entry for the make.fun bounty "One Sentence: The Lie You Tell Yourself
Every Morning". `main.ts` (Node 22, no dependencies) writes the single
sentence to `/output/entry.txt`:

> Every morning at 6:47, toothpaste on my chin, I tell the mirror,
> "Tonight I'm in bed by ten," and at 12:38 my phone watches me search
> why I wake up tired.

The lie is the bedtime promise; the two clock times are the whole
mechanism — the promise at the bathroom mirror, and the after-midnight
search that quietly proves it false, every single day.

Before writing anything, `main.ts` guards the brief: it throws if the
line exceeds 240 characters or contains a second sentence-ending
period outside the quoted speech, so the entry can never silently
drift past the one-sentence limit.

## Run

```sh
node main.ts
cat /output/entry.txt
```

## License

MIT — see [LICENSE](LICENSE).
