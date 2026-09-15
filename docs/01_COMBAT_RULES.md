# Executable combat rules v0.2

All new choices here are PROTOTYPE DEFAULTS, not retroactive user approvals. See decision log.

## 1. Entities / state
- Profile: technologyChipBalance, unlockedIds, schemaVersion.
- Run: runId, AC, startingFleetSize, living/dead ships, cargo, inventories, encounterIndex, awardedEncounterIds, RNG streams, schemaVersion.
- Battle: roundNumber, phase, fleet, enemies, formation/slotAssignments, formationChangedThisRound, hands/draw/discard/policy/expended/exhaust zones, intents, statuses, squadrons, action sequence, log.
- CardDefinition holds immutable baseCost, category, effectId, destination and keywords. CardInstance holds unique id, definitionId, ownerShipId and battle flags including overclockUsed / handDiscount. Duplicates are distinct instances.
- Cards are owned by one ship even if their target is another ship. 3 CP belongs to the owner, not to the selected UI panel. Squadron tokens are NOT ships and do not affect fleet size or enemy scaling.
- No mid-battle ship spawning in this demo. A defeated ship loses its actions, unused shield, personal policies and squadrons; its cards are not donated to surviving ships.

## 2. Round sequence
1. ROUND_START: reset each surviving player's CP to exactly 3; reset fleet formation allowance; remove expired per-round statuses; increment round number. Existing policies continue.
2. Enemy chooses and commits its current intent using its documented pattern. Display damage, damage type, target semantics, and timing. Forecast may reveal an already-determined next pattern entry.
3. DRAW: each surviving ship draws 6. Draw remaining cards first; if more are needed, shuffle ONLY the discard pile using the seeded RNG and continue. Never reshuffle cards already in hand, active policies, exhausted/consumed cards, or another ship's deck. If eligible draw+discard cards total fewer than 6, draw only that many; do not fabricate cards or loop forever.
4. PLAYER_PHASE: preview formation without limit; commit at most one actual formation/slot change before the first card/ship action. Holding current formation is free and does not use the allowance. Cards can be interleaved across ships (A locks, B shoots, A shields). Changing selected ship is UI-only. CP cannot transfer unless a named effect permits it.
5. Player clicks ONE global End Fleet Round. Discard every remaining hand (unused consumables are NOT consumed). Set remaining CP to 0. Resolve friendly squadron automatic attacks in stable ownerShipId/squadronId order; check victory after each atomic effect.
6. ENEMY_PHASE: resolve committed intents in stable enemyId order. Destroyed enemies do nothing. Shields and player-round buffs remain active through this phase. Preview and resolution use the same calculations. A ship-ID target is not silently reassigned after movement. A target killed earlier causes the later attack to fizzle unless the intent explicitly says positional targeting.
7. ROUND_CLEANUP: clear temporary player shields, temporary buffs and unused one-turn locks AFTER all enemy actions. Retain policies and persistent squadron assignments. Begin next round if battle is ongoing.
- If all enemies die during PLAYER_PHASE / squadron phase, victory happens immediately: no later enemy attacks. If all player ships die, defeat immediately. Terminal battle state rejects gameplay actions and permits only result/navigation/replay controls.
- There are no enemy interrupt turns / reactions in v0.2. Later changes must be explicit rule changes.

## 3. Card lifecycle and legality
Normal -> discard after resolving; Policy -> active policy area; Consumable -> expended and consumed inventory state; Exhaust -> exhausted for the current battle only, restored before next battle.
An unplayed policy/consumable/exhaust card goes to discard normally.
A successful card play first validates phase, living owner, ownership, hand membership, cost, legal targets, required squadron/cargo, capacity and supply availability; applies payment/effects/destination atomically. A failed validation changes no state, no CP, no supply, no RNG.
Policies apply to their owner unless explicitly fleet-scoped. Base policies last this battle, not the whole expedition. Trade/discount policies explicitly produce non-stacking run vouchers. Three starter policy cards may all be active; no extra policy-slot cap in this demo.

## 4. Shield / armour / damage
Player Shield (temporary tactical shield) clears at ROUND_CLEANUP. Enemy Shield is persistent and may be replenished only by an explicit enemy action. Neither is automatically regenerated at turn start.
Armour is a percentage applied to damage that reaches Hull AFTER shield. Armour is not a second HP bar. Penetration ignores a percentage OF armour: 50% penetration against 20% armour gives 10% effective armour, not negative armour.
Canonical per-hit resolution:
A. Base attack damage plus documented additive amounts, then outgoing multipliers (policy, lock, formation), without intermediate integer rounding.
B. SCREEN splits eligible single-target incoming damage once into original recipient (60%) and linked protector (40%). Never re-transfer transferred damage.
C. Apply each recipient's incoming multipliers to its portion, including WEDGE vulnerability/protection and eligible reduction categories. Reduction categories multiply. Within the same category keep the strongest value; repeat casts do not stack. EscortAssignment/StrategicEscort/EmergencyCAP are the same escort category. Multiple Jamming effects are one jamming category; use strongest. Other distinct categories (formation, EM, jamming, interception, predictive) can combine. Clamp combined defensive reduction to at most 75%, then apply a separate explicit vulnerability multiplier. Armour remains separate.
D. Shield absorbs first. Then Hull damage = unabsorbed remainder * (1 - effectiveArmour).
E. Round final shield loss and Hull loss to 2 decimal places, never below zero. Clamp Hull to [0,maxHull]. Show shield/hull loss separately in the log. Preview must exactly agree.
Example: 40 base, 25% reduction, 10 shield, 20% armour -> 30 after reduction -> 20 overflow -> 16 Hull lost.
AoE is a set of per-recipient hits from ONE attack action. Per-attack debuffs cover all hits in that action, then expire. Swarm is three hits in ONE Assault card, not three Assault cards. Use documented target/multiplier snapshots for the whole action.
Shield grants never heal Hull. Healing never exceeds maxHull and cannot revive a destroyed ship in this demo. EM triggers on the caster playing a shield-granting Tactic, not on being given a shield by an ally. Shield-overflow prevention is not counted as Hull healing.

## 5. Battleship policies: precise defaults
Armor Breaker / 破甲: owner-only. Counter starts 0 when played; retain it across rounds. Each successful Assault card (not each hit) increments counter. On reaching 3, multiply damage of THAT card by 1.2 and reset to 0. Count successful zero-result attacks too (e.g. shield fully absorbed); count neither failed plays nor automatic squadron ticks. No actual armour penetration is granted despite the flavour name.
EM Interference: if owner successfully plays a shield-granting Tactic this player phase, owner's incoming enemy attack damage multiplier is 0.75 through the coming enemy phase. Same-round casts do not add or compound. Does not affect other ships. Shield remains in addition to reduction.
Overclocked Grid: owner-only. On activation it does NOT discount itself or cards already in hand. Every other instance with immutable baseCost >=2, not already marked overclockUsed, gets handCost=1 on its next subsequent DRAW after activation. Mark overclockUsed at that DRAW even if the card is then discarded unplayed. Discount expires when that hand is left; each instance only once per battle. This can discount a consumable that was never previously fired. No requirement to play an expensive card once before it becomes eligible.

## 6. Cost resolution
At successful play use original baseCost as immutable reference. Current cost: baseCost -> applicable set-to-1 effects (Overclock/Rapid Deployment) -> strongest applicable single -1 discount -> floor 1 for originally positive-cost cards; native 0 stays 0. Thus these effects cannot produce zero-cost high-cost cards or stack multiple -1 discounts. Do not consume an unused overlapping charge which contributed no reduction; priority for an effective -1: a temporary single-use discount before a per-round policy allowance. Consume Rapid Deployment only if it actually set a cost >1 to 1; otherwise leave it for another eligible card. Validation/preview uses the same routine as play.
Effects saying next card apply through the current player phase only unless explicitly longer. Discounts affect payment, never baseCost or class eligibility. Economy AC does not pay combat CP.

## 7. Determinism / preview
Use explicitly seeded PRNG state stored in Battle/Run, with separate deck/enemy/reward streams so a UI preview never changes later loot. Replaying identical initial state + same action sequence produces identical state/log. User-selected seed is for reproducible testing, NOT evidence that random sampling proves balance.
Use immutable snapshots or a reducer-style applyAction(state, action) -> {state, events, error?}. Preview on a cloned state and discard it. Avoid wall-clock timestamps in canonical replay hashes; optional UI timestamps must be excluded.
