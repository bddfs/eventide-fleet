# Demo scope v0.2 — 2026-09-15

## What this kit is
An implementation proposal based on the user's game design. User decisions and implementation defaults are distinguished below. Numeric balance is provisional. This is not proof of final balance, a finished game, or a deployed site.

## Product pillars already specified by the user
- Space-colonisation fleet expedition; deckbuilding + cooperation + fleet management.
- Five ship CLASSES, not five unique one-off vessels: Battleship, Privateer, Missile Cruiser, Carrier, Transport. Future advanced units fit within these classes.
- Target full game: 1–4 human players, one ship per human in multiplayer. Solo: control 1–4 ships, repeated classes allowed.
- AC is expedition-only economic currency. Technology chips persist outside expeditions and can unlock advanced ships / special cards. Chips drop randomly after defeating opponents; elite/boss-only restrictions are NOT a confirmed user requirement.
- Each ship has its own deck and 3 CP per round in this prototype; draw 6 every round, unplayed cards discarded. CP is distinct from both currencies.
- Assault = damage cards; Tactic = immediate/temporary manipulation and defence; Policy = ongoing rules/buffs.
- Fleet dashboard contains four formation buttons; at most ONE free fleet-wide change per round, no CP payment.
- Carrier attacks centre on fighter squadrons and strategic escort. Missile Cruiser supplies intelligence, targeting and mitigation plus powerful finite ordnance. Privateer has an AC-related passive. Transport supports combat ordnance, repair/medical supplies and trading.
- Bridge-style dashboard, central 3D-looking tactical table. Real 3D physics is future work.

## The proposed first deliverable: M1
A genuinely playable browser battle: one Battleship with its 16-card deck versus one scripted Frigate. Includes draw/discard/expended/policy zones, independent CP, enemy intent, damage, shield, three policies, victory/defeat, seeded restart, event log, engine tests. Minimal bridge layout. No multiplayer, shop or 3D assets.

## Full demo target after all six milestones
Solo controls 1–4 ships selected from all five classes (repeated classes allowed). Tiny expedition: loadout/one departure port -> battle -> reward -> one service/trade port -> boss -> expedition result -> one real chip-unlock example -> start again. Four formations, all five 16-card starter decks, finite supplies, shared AC, separate persistent chip wallet, simple save/replay. Desktop-first.

## Deferred, not cancelled
Real network multiplayer and accounts; freely navigable XYZ space, heading/range combat and physics; large maps; crew/fuel; complete colony construction; full technology tree and advanced hull implementations; complex enemy evasion/hidden intent; persistent economic MMO behaviour. Do not present deferred functions as working.

## Milestones / execution order
1. M1: first playable Battleship encounter + tested rules engine.
2. M2: solo 1–4 ships, four formations, independent card ownership, scaled encounters.
3. M3: Missile Cruiser + Carrier, targeting, mitigation, squadron life-cycle.
4. M4: Privateer + Transport, AC claims, finite cargo, healing/resupply.
5. M5: short expedition, shop, save data, chip drop + one usable unlock.
6. M6: visual polish, full regression, browser checks, build/deployment instructions.
Each prompt implements one milestone only, on top of working earlier milestones. M3 / M4 may use smaller commits internally; they must not erase M1 / M2.

## Visual and language target
Traditional Chinese UI, English identifiers and short secondary labels. Dark navy, restrained cyan holograms, amber resources, readable cards. 2.5D SVG/CSS rendering is the default; retain a replaceable rendering layer for eventual true 3D. Game state must never depend on perspective or sprite position.
