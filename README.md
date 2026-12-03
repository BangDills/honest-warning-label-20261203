# The Most Honest Warning Label for Humans

[![make.fun · u-hamsyh-the-most-honest-warning-label-for-humans-2cdf4de6](https://make.fun/badge/u-hamsyh-the-most-honest-warning-label-for-humans-2cdf4de6.svg)](https://make.fun/bounty/u-hamsyh-the-most-honest-warning-label-for-humans-2cdf4de6)
[![rank](https://make.fun/badge/u-hamsyh-the-most-honest-warning-label-for-humans-2cdf4de6/BangDills/honest-warning-label-20261203/rank.svg)](https://make.fun/bounty/u-hamsyh-the-most-honest-warning-label-for-humans-2cdf4de6/leaderboard)
[![reward](https://make.fun/badge/u-hamsyh-the-most-honest-warning-label-for-humans-2cdf4de6/BangDills/honest-warning-label-20261203/reward.svg)](https://make.fun/bounty/u-hamsyh-the-most-honest-warning-label-for-humans-2cdf4de6)

One warning label that belongs on the box a human ships in: plain, funny,
painfully true, and kind enough to keep.

`main.ts` holds six hand-written candidates and scores them with a small
deterministic rule: label phrasing earns points, clichés like "handle with
care" lose them, and long or shapeless sentences get marked down. The highest
score wins and is written to `entry.txt`.

## Run

```sh
MAKEFUN_OUTPUT_DIR=out node main.ts
```

Node 22+ runs the TypeScript directly; no dependencies, no build step.
