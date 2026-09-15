# Card catalog / class edge cases

The complete starter library is `data/decks.v0_2.json`: exactly FIVE decks, each 16 card instances. Category is only assault/tactic/policy. “special”, “consumable”, “missile” etc. are tags, not fourth categories. Implement each effectId with typed code; never parse prose at runtime, never use eval.

## Generic action payload
A play-card action identifies ownerShipId, cardInstanceId, target IDs, optionally squadron IDs, per-hit target IDs, and a supply instance ID. Validate all selections before deduction. Offer one unambiguous target workflow rather than requiring manual JSON entry.

## Targeting / intelligence
- ANALYSED is a round-scoped enemy status shared with the team. Each Missile Cruiser has one independent free analysis per round; analysing an already analysed target does not retrigger fleet bonuses from a second copy (a no-op is invalid). Base intent already includes numbers. Analysis flags weapon/system details and unlocks conditional cards.
- LOCKED is one non-stacking record per enemy: charges + multiplier + expiration + source. A basic lock = 1 charge, 1.2x. Networked Fire Control lock = 3 charges, 1.15x. Reapplying replaces the record; never adds charges; warn if replacing stronger useful effects. Both allies and self can use it, including solo Missile Cruiser.
- Each friendly Assault card that successfully deals positive damage to a LOCKED target consumes at most one charge for that target after the card resolves. Automatic squadron ticks do not consume or receive LOCKED, because they are not played Assault cards. Immediate squadron attacks triggered by an Assault are part of that card and do qualify.
- Snapshot locks at card start: all three swarm hits at one target use the same snapshot. Guidance Network and the Anti-Ship Missile conditional bonus also use the pre-play snapshot. A consumed final lock does not erase bonuses retroactively.
- Forecast displays the next entry of a scripted enemy pattern, not an invented AI guess. Next-round ship-ID selection can be conditional on who survives; display that condition. It must not advance the pattern or RNG.
- No live attack reaction is assumed. A 1-CP lock plus a 3-CP torpedo costs 4; without prior/shared lock or discount, the same ship cannot do both in one round.

## Privateer / money safety
- PREY means pre-effect Hull <=30% of maxHull, and alive; temporary shield does not alter this threshold.
- “Flanking” is a temporary next-Assault status, not a new range/heading engine. Consume it when the next valid Assault resolves. It grants the printed conditional bonus and penetration; no extra movement.
- Marks record exact source / enemy / round / claim type. BOUNTY persists for this battle; Salvage and Boarding eligibility expire at round cleanup.
- No last-hit requirement: any friendly kill can satisfy eligible marks. No payout for summoned adds (rewardEligible=false), repeated mark casts, abandoned/lost battle, already-settled encounter, or simply damaging shield without eventually winning.
- Per defeated reward-eligible enemy: base reward + at most one 20% privateer passive + one 40 bounty + one 30 salvage + one 60 boarding. Prize Law adds 25 to the first qualifying bounty enemy only per fleet per battle. Different marks can combine intentionally; duplicated same marks/policies/passives cannot.
- Do not turn enemies with zero base reward into money farms. Round each final AC reward to nearest integer, once. Display the reward breakdown.

## Carrier / squadron lifecycle
Prototype values: Fighter HP 12, automatic STRIKE damage 6. Bomber HP 8, automatic STRIKE damage 10. No squadron armour/shield. Carrier capacity =2 deployed tokens. One basic Fighter starts each battle by demo default; show this choice in settings/rules.
Mission: STRIKE attacks its assigned enemy; ESCORT follows one allied ship; INTERCEPT covers one allied ship against Missile/Torpedo/Fighter. Switching selected ship is never a squadron order. One free basic reassignment per Carrier per round; do not reset on repeated selection.
Basic ESCORT reductions: 10% general /20% Missile/Torpedo/Fighter. Basic INTERCEPT:20% Missile/Torpedo/Fighter only. Basic orders persist until changed, recalled or destroyed. An assigned Fighter cannot STRIKE that round while protecting. If an attack target dies, at the squadron phase select lowest enemyId among survivors; if a protected ally dies, the squadron holds and supplies no protection until reassigned.
Paid EscortAssignment improves a single Fighter's protection to 20/35 for this round, while changing its mission to ESCORT. StrategicEscort improves to 25/40 for the round and temporarily assigns 1–2 available Fighters to distinct allies. Number of targets cannot exceed number of assigned Fighters. No Bomber escort.
A Fighter may be reassigned again, but doing so immediately removes all protection it supplied. Its paid bonus cannot remain as a detached free buff. StrategicEscort/ EmergencyCAP committed Fighters cannot be ordered to attack until next round. EmergencyCAP requires and commits at least one Fighter; its fleet protection disappears if no committed Fighter remains alive.
Carrier-specific defence abilities share the escort reduction category with base escort. Use strongest applicable effect, not 20%+35% etc. Air Superiority / Patrol multiply INTERCEPT strength; record values as proportions and apply the global cap.
New deployments immediately deliver the printed launch attack and become eligible for first automatic STRIKE on NEXT round. The initial Fighter is eligible on round 1. CoordinatedStrike / Sweep are immediate card-triggered attacks and do not consume the scheduled automatic attack; paid or assigned escort prohibits both. Strike Doctrine's per-squadron first-attack flag resets each round and can be consumed by launch/card-triggered/automatic attack (whichever comes first).
Recall removes an actual token to the hangar; no cancellation of attacks already resolved. Redeploy a surviving recalled token of the same type with its remaining HP when a deployment card is played. If no recalled token exists, deploy a new one. Destroyed tokens are gone. Capacity checks apply before paying; MassLaunch needs TWO empty slots and cannot replace existing tokens for free. Deck deployment cards still cycle normally.
Enemy flak can damage a deployed squadron directly. A destroyed Carrier removes its squadrons immediately; they do not persist as orphan attackers or grant escort. The demo does not model finite aircraft purchase stocks between battles; make this limitation clear.

## Transport / physical inventory
Capacity=4 cargo ITEMS, each with a unique cargoItemId and kind. Cargo persists through encounters until used/sold. Supplies are not a fourth currency; they are finite inventory.
Suggested free starting presets (provisional):
- mixed: guidedBomb x1, medicalSupply x2, ammoCrate x1.
- combat: guidedBomb x1, ammoCrate x3.
- medical: medicalSupply x4.
- trade: tradeOre x2, tradeElectronics x2.
Keep the SAME 16-card deck for these demo presets so card counts remain auditable. A card requiring missing cargo is shown as unavailable, with reason; never silently replace it. Merchant/medical presets can still shield/buff/fire; guidedBomb is unavailable without a matching cargo item.
The Transport bomb is one physical weapon represented by a card AND cargo item. On valid firing consume that cargo item and move its card to expended, but do not subtract a second copy from another magazine. More than one bomb of the same card is NOT added in this demo; service port can replenish its depleted instance.
MedicalDispatch consumes a medical item but the command card discards and remains reusable if supplies remain. Stabilisation consumes a medical item and its command card expends; protection must be cast during player phase, before the lethal hit. One rescue per ally per round; same rescue buff refreshes, never stacks extra lives. If lethal damage occurs after shield/armour, stop that hit at 1 Hull and grant 15 shield for later hits. No rescue after terminal destruction.
FieldResupply consumes one ammo crate and is exhausted this battle. Allowed IDs only: bs_torpedo, mc_antiship, mc_torpedo, mc_swarm, mc_emp. Recover an actual expended instance with the same id and used-overclock flags to discard; do not copy or reset its one-use modifiers. Mark its inventory available again. This replenishment is paid by the crate, not free currency creation.
Buff/discount Tactics may target self or another living ally, so solo support remains possible. Active Arsenal Logistics copies share ONE fleet-wide discount charge per round.
Trade vouchers only affect trade goods; Black Market only service purchases; Logistics only consumable restock. At purchase, use highest eligible price discount, not sum/multiply vouchers. Consume every eligible one-use voucher for that purchase (no saving a weaker eligible voucher to generate another discounted transaction). TradeAgreement is a persistent run entitlement, not a one-use voucher.

## New card unlock in M5
One EXAMPLE only, not part of the five default 16-card decks:
`bs_guided_salvo` / 制導炮擊, Assault, 1 CP, 10 damage, +4 base if pre-play target LOCKED; discard. Cost 5 chips to unlock. Subsequent expedition loadout may replace ONE bs_salvo with this card, keeping 16. It is a conditional option, not a claimed final balance improvement.
