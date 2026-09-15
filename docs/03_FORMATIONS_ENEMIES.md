# Formations and enemy fixtures v0.2

All percentages, stats and patterns here are TEST VALUES, not claimed final balance. This version removes hit/miss RNG and free XYZ movement. Four presets determine slots and mitigation deterministically.

## Formation commit
Exactly one allowance per FLEET per round, not per ship/player. A commit includes formation ID and a permutation of surviving ships into its slots; changing only assignments also counts. Validate that every living ship appears once. Unlimited preview and cancellation; no CP payment. Commit must occur before the first gameplay action in player phase (cards, analyses, squadron orders count). Exception Tactic swaps can occur later but do not grant another formation commit. Clicking the same unchanged layout is a no-op, not a spent charge.

## Slot coordinates (normalized tabletop coordinates)
Coordinates are visual; deterministic adjacency/protection lists are gameplay data. Own side faces increasing y. Slots are listed in assignment order.
LINE: N=1 [(0,0)]; N=2 [(-.3,0),(.3,0)]; N=3 [(-.5,0),(0,0),(.5,0)]; N=4 [(-.6,0),(-.2,0),(.2,0),(.6,0)]. Every slot FRONT. Adjacent pairs are neighbours in this list.
WEDGE: N=1 [(0,.3)] (VANGUARD only); N=2 [(0,.3),(0,-.3)] (VANGUARD,REAR); N=3 [(0,.3),(-.3,0),(0,-.3)] (VANGUARD,WING,REAR); N=4 [(0,.3),(-.3,0),(.3,0),(0,-.3)] (VANGUARD,WING,WING,REAR). Adjacent = one level away; Vanguard connects wings; wings connect rear; N=2 connects Vanguard and rear.
SCREEN: N=1 [(0,0)] no linked protection; N=2 [(0,.2),(0,-.2)] link front0->rear1; N=3 [(-.3,.2),(.3,.2),(0,-.2)] link front0->rear2 only, front1 unlinked; N=4 [(-.3,.2),(.3,.2),(-.3,-.2),(.3,-.2)] links front0->rear2, front1->rear3. Horizontal neighbours and linked front/rear pairs are adjacent.
DISPERSED: N=1 [(0,0)]; N=2 [(-.6,.2),(.6,-.2)]; N=3 [(-.6,.3),(.6,.3),(0,-.5)]; N=4 [(-.6,.4),(.6,.4),(-.6,-.4),(.6,-.4)]. No adjacency or protected slots.

## Effects
- LINE: +10% outgoing damage from each player main ship and its squadrons. No defensive advantage.
- WEDGE: Vanguard receives 10% MORE attack damage; REAR receives 25% LESS. WING neutral. From the SECOND friendly Assault card damaging the same enemy in this round, that card's damage to that enemy +10%; one counter per enemy per fleet, cards not hits, automatic squadron ticks neither increment nor benefit. Applies independent of which ship cast the card. No separate accuracy bonuses.
- SCREEN: only on an explicitly SINGLE-target attack hitting a linked REAR ship: transfer 40% of incoming pre-recipient-mitigation damage to its living front protector. No transfer on fleet-wide AoE, direct damage to the protector, repeated transfer, absent/dead protector. EACH part then uses recipient mitigation/shield/armour. Not a free flat 40% damage reduction.
- DISPERSED: fleet-AoE attack damage per recipient x0.65. It does not dodge direct single-target attacks. Direct shield/heal GRANTS received from a different allied ship x0.8; own grants unchanged. This affects numeric grants, not CP discounts, targets, persistent escort or squadron count. Carrier Fleet Coverage has no adjacent slot targets in this formation.
- Dead ships are removed from assignments; do not secretly move another ship into a vacated protector/Vanguard slot mid-phase. Empty slots remain until next legal change, and have no effects. Positional enemy attacks at an empty slot fizzle.

## Enemy intent contract
Each intent contains actionId, damageType (direct/missile/torpedo/fighter/flak), timing (THIS_ENEMY_PHASE or CHARGE_FOR_NEXT), targetMode (shipId/slot/allShips/squadronId/self), target and base values. UI distinguishes “Target: ship X” from “Target: FRONT slot”. A locked shipId is retained across formation changes. Forecast describes conditional next target selection rather than promising a ship that might be destroyed.
All intent numbers visible in demo. Enemy AI is scripted; no deck, CP or live model call.

## M1 Frigate (single-ship training fixture)
80 Hull, 20 persistent Shield, armour .10. Pattern repeats:
1. Main Battery: 18 direct at player shipId selected when intent is committed.
2. Defend: gain 20 shield during enemy phase only.
3. Charge: no damage; explicitly announces 32 direct next round.
4. Heavy Battery: 32 direct at selected living shipId.
Highest current Hull target at intent commit, tie smallest shipId. Player may destroy it before actions resolve. Shield grant cannot absorb hits in the player phase BEFORE the enemy actually grants it.

## M2 normal encounter scaling
N = main ships selected at start of run, or at training encounter creation. Lock N; do not count squadron tokens or lower it after a casualty.
N1: one Frigate above.
N2: one Frigate + one Missile enemy.
N3: two Frigates + one Missile enemy.
N4: two Frigates + two Missile enemies.
Missile enemy: 60 Hull, 10 Shield, armour .10. Pattern: (1) LOCK one living player's shipId, no damage; (2) TORPEDO 28 at that same id if alive, otherwise fizzles; (3) BARRAGE 10 to every living main ship. Repeat. Lock target highest maxHull, ties smallest id. These per-target values are NOT additionally multiplied by N.
Phase offset for second duplicate enemy =1 pattern step; store it in fixture data, never change mid-battle. Missile enemy that begins at torpedo without an existing lock first executes LOCK instead and resumes the cycle normally.

## M3+ counterplay fixture
For testing Carrier, optionally add a Drone battery with 30 Hull /0 Shield /0 armour and fixed FLak 6 targeting the lowest-HP deployed squadron (tie smallest id), or DIRECT 6 against the front living ship if no squadron exists. A real encounter spawn is rewardEligible=true; summoned replacements are false. This is a test fixture, not added to every standard encounter.

## M5 boss fixture
One Siege Flagship with Hull=120*N, Shield=20*N, armour .15. Add one support Frigate (40 Hull,0 shield,.10 armour) only when N>=3. Flagship pattern:
1. Defend: gain 10*N shield during enemy phase.
2. Charge: no damage, reveal next round's fleet missile barrage.
3. BARRAGE: Missile 24 to each living main ship.
4. Heavy Battery: Direct 36 to current Vanguard/first living FRONT slot; if that slot becomes vacant before execution, fizzle.
5. FLak: 8 damage to up to two deployed squadrons (lowest HP/ID); if none, gain 10 shield. Repeat.
No infinite summons, hidden evasion or changing target after player commitment. Support enemy alternates direct12 / shield10. Boss never scales its damage by squadrons.
