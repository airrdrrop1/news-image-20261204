# news-image-20261204 — The World Today

[![make.fun · news-image-20261204](https://make.fun/badge/news-image-20261204.svg)](https://make.fun/bounty/news-image-20261204?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261204)
[![rank](https://make.fun/badge/news-image-20261204/airrdrrop1/news-image-20261204/rank.svg)](https://make.fun/bounty/news-image-20261204/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261204)
[![reward](https://make.fun/badge/news-image-20261204/airrdrrop1/news-image-20261204/reward.svg)](https://make.fun/bounty/news-image-20261204?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261204)

A newspaper front page summing up the world's news of Friday 4 December
2026 in one image: the record El Niño as lead story, Kyiv, Kim Jong Un's
China visit, India's women's quota bills and the Hormuz oil blockade in a
2×2 grid, plus an "In Brief" strip.

## Run it

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

The program copies `entry.png` (1024×1024, JPEG bytes, 339,861 bytes) to
`$MAKEFUN_OUTPUT_DIR/entry.png` (default `/output`). Node 22+, standard
library only, no network. Both runs write identical bytes.
