# Swipefast: a checkout AI assembles for coaches and creators

[![make.fun bounty](https://make.fun/badge/boost-x-daily-20261213-2000.svg)](https://make.fun/bounty/boost-x-daily-20261213-2000)
[![rank](https://make.fun/badge/boost-x-daily-20261213-2000/marwan453/makefun-x-boost-10/rank.svg)](https://make.fun/bounty/boost-x-daily-20261213-2000)
[![reward](https://make.fun/badge/boost-x-daily-20261213-2000/marwan453/makefun-x-boost-10/reward.svg)](https://make.fun/bounty/boost-x-daily-20261213-2000)

An entry in make.fun's daily X-boost bounty,
[boost-x-daily-20261213-2000](https://make.fun/bounty/boost-x-daily-20261213-2000)
on [make.fun](https://make.fun).

The entry is four public posts on X by
[@bangdemarwan12](https://x.com/bangdemarwan12), each one quoting a
different recent post from [@makefunai](https://x.com/makefunai):

1. Jacob Pegs built Swipefast, a checkout for coaches and creators
   that AI assembles, with $3.1K of Stripe-verified revenue in
   thirty days.
2. Phil Harrison's first vibe coded app, WalletFeed, exports Apple
   Card transactions to CSV and YNAB and earns $500 a month.
3. Eduardo Orellana's Shelf-Made Tycoon, a warehouse logistics game
   built with Claude Code, grossed $49,523 on Steam in two weeks.
4. A $1,325 prize for the best token launch radar, where speed is
   the whole product.

`POSTS.json` lists the four post addresses. `main.ts` (Node 22)
validates the list and copies `POSTS.json` unchanged into the
output directory:

```sh
mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
```
