# Decision register — prototype proposals, not final approved rules

The user's explicit design comes first. Earlier assistant examples contain conflicts and are not an executable spec. This kit makes provisional choices so Codex can implement without guessing. Record future amendments here and in tests/data.

| ID | Provisional decision | Reason / boundary |
|---|---|---|
| D01 | Demo is SOLO 1–4 controllable ships; online multiplayer deferred. | Does not cancel the full-game multiplayer requirement. ownerId/action architecture leaves room, but no claim of multiplayer readiness. |
| D02 | Start with Battleship vs one Frigate before adding all five classes. | First verifiable deliverable, not a permanent content restriction. |
| D03 | Policies normally last one battle; trade effects create explicit run vouchers. No policy capacity limit for the 3 starters. | Previous “全局” mixed battle and expedition. |
| D04 | Player shield lasts through enemy phase and clears afterwards. Enemy shield persists. | Prevents shields disappearing before they can protect. |
| D05 | Each high-cost card gets Overclock once, on next post-activation draw; already-held cards do not change. | Earlier descriptions alternated repeated/permanent/one-time discounts. This is a testable version. |
| D06 | Armour reduces only damage overflowing shield; fractional values retained to 2 decimals. | Needed to match damage previews and unit tests. |
| D07 | Formation is one fleet-wide commit before cards; no free individual movement system. | Replaces older CP-movement suggestions. Tactic swaps remain explicit exceptions. |
| D08 | Dispersed reduces AoE deterministically, not random miss rolls. | Earlier illustrations mixed hit chance and damage; no evasion RNG in the demo. |
| D09 | Base intent is fully readable. Missile analysis also tags targets/enables synergistic effects and forecasts the next action. | No need to intentionally hide basic information to make a class useful. Hidden boss values deferred. |
| D10 | Carrier starts each encounter with ONE basic Fighter already deployed; capacity remains TWO. | New demo usability proposal to avoid empty-hangar dead starts. This is not a user-confirmed rule and should remain a config option. |
| D11 | Free basic squadron reassignment is weaker than paid Escort cards. Paid buffs last the round; mission assignment persists. | Prevents a 1 CP card being identical to an always-free action and preserves Policy-vs-Tactic distinction. |
| D12 | Coordinated Strike is Assault, because it directly triggers attacks. | Corrects the earlier category conflict; only three card categories. |
| D13 | Finite heal/resupply cargo; resupply consumes one crate AND consumes the recovery order for the battle. No free infinite replenishment. | Avoids healing/ammo farming while leaving the user’s support design intact. |
| D14 | Economic marks reward any ally's qualifying kill, not last hit. Per-enemy rewards/vouchers have caps; duplicate passives do not stack. | Prevents kill stealing and infinite money exploits. |
| D15 | Normal battles can drop chips; elite/boss have higher chances. One functional card unlock in the small demo. | User did not restrict drops only to bosses. Advanced hulls remain future, clearly labelled locked/unavailable. |
| D16 | No claim that earlier narrative simulations or aggregate math certify five-ship balance. | Use unit invariants and fixed fixtures for correctness; playtesting/mathematical extension still needed. |
| D17 | Prototype enemy scaling locked at encounter creation from starting main-ship count. No recalculation when ships die. | Prevents difficulty changing mid-turn or counting Carrier fighters as extra players. |
| D18 | Trading uses one-way route with finite stock; no infinitely repeatable same-port buy/sell exploit. | Keeps economy testable without a market simulator. |

## Points deliberately not settled for the full game

## M1 implementation amendments — 2026-09-16

- The current user explicitly requested a hosted chatgpt.site experience, then chose access for anyone with the link. This supersedes the first prompt's no-deploy default for this delivery only.
- M1 applies no formation damage bonus; the training encounter is the baseline Battleship versus Frigate.
- On defeat, inactive owner policies move to discard and the breaker counter resets; all 16 card instances remain conserved.
- Each accepted action requires an exact expectedSequence. The UI also debounces End Round to prevent one physical double-click from producing two new sequential actions. This UI timer never participates in combat calculation or RNG.
- Draw-pile inspection lists cards alphabetically and does not reveal future draw order.
- Browser restart trims the seed and falls back to EVENTIDE-01 for empty input; the normalized displayed seed is the replay seed.

## Open full-game questions
Network authority/formation voting; full campaign persistence; exact long-run economic prices; advanced ship unlock pacing; true XYZ/facing/range; dead-ship recovery across a long campaign; final damage/reduction balancing. Do not invent those systems during an unrelated milestone.
