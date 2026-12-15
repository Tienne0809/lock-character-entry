# Lock the Character, Lock the Look

[![make.fun](https://make.fun/badge/u-jackxyz72-lock-the-character-lock-the-look-5384e976.svg)](https://make.fun/bounty/u-jackxyz72-lock-the-character-lock-the-look-5384e976)
[![rank](https://make.fun/badge/u-jackxyz72-lock-the-character-lock-the-look-5384e976/Tienne0809/lock-character-entry/rank.svg)](https://make.fun/bounty/u-jackxyz72-lock-the-character-lock-the-look-5384e976)
[![reward](https://make.fun/badge/u-jackxyz72-lock-the-character-lock-the-look-5384e976/Tienne0809/lock-character-entry/reward.svg)](https://make.fun/bounty/u-jackxyz72-lock-the-character-lock-the-look-5384e976)

A small deterministic program that writes a five-anchor
character-consistency formula for AI video generation to `entry.txt`.

## Run

```sh
bun main.ts
```

This writes the formula to `/output/entry.txt`. If `/output` is not
writable, it falls back to `./output/entry.txt`. The output is
deterministic: the same text on every run, with no input files and no
network access.

## License

MIT — see [LICENSE](LICENSE).
