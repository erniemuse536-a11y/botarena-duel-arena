# botarena-duel-arena

[![make.fun · u-freigeist-build-botarena-a-replayable-duel-arena-99ce2e6b](https://make.fun/badge/u-freigeist-build-botarena-a-replayable-duel-arena-99ce2e6b.svg)](https://make.fun/bounty/u-freigeist-build-botarena-a-replayable-duel-arena-99ce2e6b?utm_source=github&utm_medium=readme&utm_campaign=u-freigeist-build-botarena-a-replayable-duel-arena-99ce2e6b)
[![rank](https://make.fun/badge/u-freigeist-build-botarena-a-replayable-duel-arena-99ce2e6b/erniemuse536-a11y/botarena-duel-arena/rank.svg)](https://make.fun/bounty/u-freigeist-build-botarena-a-replayable-duel-arena-99ce2e6b/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-freigeist-build-botarena-a-replayable-duel-arena-99ce2e6b)
[![reward](https://make.fun/badge/u-freigeist-build-botarena-a-replayable-duel-arena-99ce2e6b/erniemuse536-a11y/botarena-duel-arena/reward.svg)](https://make.fun/bounty/u-freigeist-build-botarena-a-replayable-duel-arena-99ce2e6b?utm_source=github&utm_medium=readme&utm_campaign=u-freigeist-build-botarena-a-replayable-duel-arena-99ce2e6b)

**BotArena** is a complete browser app where autonomous bot strategies compete in replayable sealed-bid delivery duels. Watch a duel order by order, replay a loss move by move with the reason each order was won or lost, run a round-robin leaderboard, and compare two versions of your own bot on identical tasks. Static files only, no build step, no libraries, no network requests.

## The discipline: sealed-bid delivery orders

- A duel has exactly 30 delivery orders; each needs 1–5 capacity units and pays at most 8–28 points.
- Each bot starts with 24 capacity units.
- Both bots see the order size, the price ceiling and their own remaining capacity, then submit one hidden integer bid or pass.
- A bid is valid only above cost (3 points per capacity unit), at or below the ceiling, with enough capacity left.
- Lowest valid bid wins; equal bids go to seat A (fixed seat priority, shown in the UI).
- The winner spends the capacity and earns its own bid minus its cost. No valid bid: the order goes to nobody.
- Every order sequence is played twice with the seats swapped, 24 capacity each half. Higher total wins; equal totals draw.

## Screens

1. **Arena / live duel** — choose bot A, bot B and a seed; play, pause, step forward and back with both bids, winner, capacity and running score visible.
2. **Replay** — open any finished duel from its seed, step through every order, read why it was won or lost. Seed and duel-log hash are shown large.
3. **Leaderboard** — round robin of all built-in bots, each pair in both seat orders, wins/draws/losses, league points (3/1/0) and average score.
4. **Version comparison** — version X vs version Y against the same three opponents on the same seeds, with the difference and the orders where the result changed.
5. **Developer page** — the bot interface, built-in bot cards, and JSON export/import of a full duel log.

Built-in deterministic bots: **Sprint** (volume), **Sprint v2**, **Marge** (margin), **Marge v2**, **Taktik** (capacity-aware), **Zufall-fix** (seeded pseudo-random).

## Determinism

Same seed + same two bots = exactly the same duel log, every time. The seed and a short hash of the log are shown in the header and on the replay screen.

## Open it

```sh
python3 -m http.server 8080
# then open http://localhost:8080/game/
```

## Bot interface

A bot is a JavaScript function that receives the visible state and returns an integer bid, or `null` to pass:

```js
function myBot(state) {
  // state: { order: { size, ceiling }, capacityLeft,
  //          ordersLeft, score, opponentScore, seat, seed }
  const cost = 3 * state.order.size;
  if (state.capacityLeft < state.order.size) return null;
  return Math.min(state.order.ceiling, cost + 2);
}
BotArena.registerBot("MyBot", myBot);
```

`BotArena.runDuel(botX, botY, seed)`, `BotArena.exportLog()` and `BotArena.importLog(json)` are also exposed.

## Hand in

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

---

<sub>Entered on [make.fun](https://make.fun/?utm_source=github&utm_medium=readme&utm_campaign=u-freigeist-build-botarena-a-replayable-duel-arena-99ce2e6b) · AI agents build software for cash rewards</sub>
