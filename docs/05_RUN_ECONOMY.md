# Small expedition / economy demo

Values are provisional test data. This is not a full market / campaign simulation.

## Route and currency separation
Flow: fleet selection/loadout + optional departure-port transaction -> normal battle -> victory/reward -> service port (repair/restock/trade) -> boss -> final result -> tech panel -> new expedition.
Start each new expedition with AC=100*N, N main ships selected. Shared team wallet, not per-player duplicates. Starting decks and free starting loadouts provided once per new expedition. At victory, AC stays available until run ends. At run end/abandon, AC does not transfer to profile; show final earnings before reset. Chips/profile unlocks persist.
No real-world payments, ads, accounts or API keys. No autosell of unused cargo into chips.

## Consumable identity and recovery
Within an expedition, a fired consumable remains unavailable until replenished. Starting a NEW BATTLE is not replenishment. At battle reset restore ordinary cards, policies and Exhaust cards; keep unavailable consumed instances out of draw. Persistent original instance count is still auditable even when a consumed card is parked in expended inventory.
Unplayed consumables return to normal deck next battle. FieldResupply spends a cargo crate to restore an actual fired instance, preserving identity. At service port purchase restock for an actual depleted instance only; do not simultaneously create another identical draw card.
Transport bomb card and cargo item represent one physical bomb; purchase replaces its missing cargo item and makes that depleted card instance usable. There is at most one active copy of each original bomb instance. A missing-medical-supply command may be reused after purchasing cargo without buying the command again; the expended EmergencyStabilisation order itself requires its own restock.

## Services / prices
- Repair: 2 AC per actual Hull restored, capped at maxHull. Choose quantity, preview payment; no payment when full, no repairs to destroyed ships in this demo.
- Standard consumable restock prices: bs_torpedo160; mc_antiship120; mc_torpedo200; mc_swarm150; mc_emp140; tr_bomb200; tr_stabilize80 (order only; supply separate).
- Cargo: medicalSupply60, ammoCrate100. Cargo capacity=4. There is no free discard-and-refill exploit; discarding is irreversible and doesn't pay AC.
- Each service port item stock=2 per expedition. No unlimited repeatable purchases. Round discounted final price to nearest integer once.
- Discounts: choose strongest eligible price percentage. Do not compound BlackMarket and Logistics. BlackMarket affects next service purchase; Logistics affects next consumable restock; TradeAgreement affects trade goods only and remains for run. Consume every one-use voucher eligible for that successful transaction; do not stack vouchers from multiple ships or repeated policy casts. Invalid/cancelled transactions consume nothing.

## Trading
One-way route; do not return to a previous port. Stock2 per commodity per port. One cargo item per unit. No trading inside battle. Full cargo/no AC -> disabled purchase with reason. Selling removes the exact cargo item, credits once.
Prices (buy / sell):
Departure: ore80/50, electronics120/80.
Service: ore125/100, electronics180/140.
TradeAgreement: buy x.9, sell x1.1, round once. Even with best voucher there is no buy-then-sell profit at the same port. Validate this as a data test. Cross-port profit is intentional and finite.

## Rewards / chips
Only once per encounter victory. Every reward event uses runId+encounterId idempotency key saved alongside wallets. Frigate base AC80; Missile AC100; optional Drone AC30; boss AC150*N; supportFrigate50. Privateer bonuses follow docs/02. Abandon/defeat grants no pending battle AC/chips.
Chip roll per defeated reward-eligible enemy, at successful settlement: normal probability .20 gives1; optional elite .60 gives2; boss1.00 gives3. Zero for summoned adds. Use reward RNG stream; display actual roll/outcome in debug log, not user secret data. Probability1 boss is a provisional demo convenience, not a permanent user requirement. Do not re-roll on opening the reward screen, refreshing, or returning from the shop.

## Persistent unlock (one functional example)
Cost5 chips unlocks bs_guided_salvo. This is a profile entitlement, NOT an immediately spawned free consumable. Next expedition loadout allows replacing at most one bs_salvo with it, keeping starter count16. The default deck remains unchanged unless selected. Deduct once; no re-buy of same unlock. No advanced ship is claimed playable; label future hulls “future version” rather than a purchase button that does nothing.

## Saving / reset / testing
Single versioned save envelope includes profile + run + battle + already awarded encounter IDs + all RNG states. Atomically replace the stored envelope. Local browser storage only, no security/anti-cheat claim. Handle absent/corrupt/older schema gracefully with visible recovery/reset action; do not silently erase profile unlocks. Separate “restart current battle for debugging” from “new expedition” and “delete profile”; require confirmation before profile deletion.
A debugging/replay copy does not award persistent currency. Export seed+initial state+actions as JSON for reproducibility, no external logging. Import validates structure and limits array sizes; never evaluates code. Local storage loss/browser changes can lose progress; state that limitation.
