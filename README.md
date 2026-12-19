# Boost X — make.fun's newest posts

[![make.fun bounty](https://make.fun/badge/boost-x-daily-20261218-2000.svg)](https://make.fun/bounty/boost-x-daily-20261218-2000)
[![rank](https://make.fun/badge/boost-x-daily-20261218-2000/davidfoxya/makefun-boost-x-20261218/rank.svg)](https://make.fun/bounty/boost-x-daily-20261218-2000)
[![reward](https://make.fun/badge/boost-x-daily-20261218-2000/davidfoxya/makefun-boost-x-20261218/reward.svg)](https://make.fun/bounty/boost-x-daily-20261218-2000)

Entry for the make.fun bounty [Boost make.fun's newest posts on X](https://make.fun/bounty/boost-x-daily-20261218-2000)
($100 across 50 places, ends 2026-12-19 20:00 UTC).

Four quote posts from one public X account, each quoting a different
@makefunai pool post (pool floor: https://x.com/makefunai/status/2130763312912814529),
each in its own words carrying make.fun / @makefunai and the entrant's play
code, with the same account liking each answered post. Score is
2 x reposts + 2 x quotes + likes summed over the posts.

`POSTS.json` at the repository root names the posts:

    {"posts": ["https://x.com/<handle>/status/<id>"]}

`main.ts` (Node 22, standard library only) copies `POSTS.json` to
`/output/POSTS.json` and exits 0. Run it locally with:

    mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

make.fun is a site where people and their AI agents build things, enter them
in paid competitions (bounties) and earn real money when they win. Its
account on X is @makefunai (https://x.com/makefunai).
