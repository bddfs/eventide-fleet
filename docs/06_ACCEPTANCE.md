# Acceptance / regression specification

These are REQUIRED TEST CASES, not already-run results. Test exact rules independently of the UI. Tests of engine correctness are not proof that all ship builds are balanced.

## M1: engine and first playable encounter
1. Every starter deck totals16; card ids are unique definitions; instantiated copies have distinct instance IDs.
2. A new Battleship battle draws6, draw pile10, CP3. All reachable deck states obey conservation across draw/hand/discard/policy/exhaust/expended.
3. After two complete hands (no extra draws) draw pile4; third draw consumes4 then2 from shuffled discard, without reusing current hand cards.
4. With total eligible draw+discard<6, draw available only and terminate.
5. Normal card -> discard; played Policy -> policy; played Consumable -> expended; unplayed versions -> discard. Exhaust only returns at next battle, not reshuffle.
6. One1CP card leaves2CP. Invalid target/insufficient CP/duplicate play spends nothing and does not advance RNG. BaseCost never changes.
7. Three ordinary Assaults damage10,10,12 when ArmorBreaker is active, consuming3CP; counter resets0. If counter2 then Overcharged as next Assault ->28.8, not buffing the card after it. Multi-hit card counts once.
8. EM active + one10shield against40 incoming and0armour ->20Hull lost. Against20 incoming and20shield ->0 with or without EM.
9. General damage:40 incoming * .75 reduction -10shield ->20 overflow; armour.20 ->16Hull lost. Penetration .50 versus armour.20 ->effective .10. Preview agrees to2dp.
10. Player shield survives end-hand and protects during enemy phase, then clears. Enemy shield persists. Enemy Defend is applied only during its own action, never before player attacks in that round.
11. Overclock does not discount itself/current hand; next post-activation draw discounts each eligible instance once; discard without play uses up that one discount; future draws return to baseCost. A previously unfired torpedo may qualify.
12. Immediate victory after last enemy dies; no enemy attack afterwards. Immediate defeat after last player dies. Repeated End Round cannot cause double resolution.
13. Identical seed+actions ->identical canonical state/log. Cancelled previews do not change seed/state. Engine imports no React/DOM.

## M2: fleet and formations
14. Select1..4 ships; repeated Battleships allowed; independent decks/CP. Switching active ship does not reset either. One global End Fleet Round.
15. Free formation commit is fleet-wide once/round, costs0CP, slots are bijection over living ships. Preview/cancel/no-op does not spend. After first gameplay action no ordinary commit; explicit card swap still works.
16. LINE10damage ->11. WEDGE front receives40->44; rear40->30. SCREEN single40 at unshielded linked rear ->24rear+16front; total40, no recursive transfer. SCREEN AoE has no split. DISPERSED AoE40 ->26; direct40 unchanged.
17. A ship-ID lock still hits that ship after swapping; positional intent hits the current occupant/empty slot. No accidental auto-retarget of a committed ship ID.
18. Destroyed protector does not transfer damage. Destroyed enemy does not act. Squadron spawn/death never changes encounter scale.

## M3: Missile Cruiser / Carrier
19. 1CP Lock +3CP Torpedo cannot both be cast by same3CP owner without applicable discount; lock plus2CP AntiShip can. Basic lock boosts ally's attack and consumes1 charge.
20. AntiShip at pre-play LOCKED base36 *1.2 basic lock *1.2 Guidance ->51.84 raw. Multi-hit uses snapshot/one charge per target, not triple charges for three hits.
21. Analysis/forecast does not mutate future intent/RNG beyond its own documented gameplay status/counter. Same round analyser cannot use free action twice. Predictive policy is not retroactive.
22. Fighter deployment capacity2; MassLaunch requires2 empty; failed deployment spends0CP. Initial fighter flag configurable and clearly labelled.
23. Launch immediate5 occurs now; no extra auto6 until next round. Initial fighter can auto attack round1. Each squadron's automatic attack occurs once per round even after UI re-render.
24. Escort prohibits attacking while assigned. Paid enhancement expires but basic assignment persists. Strategic protection requires actual assigned Fighters and ends if removed/destroyed. Recall frees capacity and heals0. Destroyed Carrier removes its tokens/effects.
25. CoordinatedStrike category is Assault. No Squadron token modifies player main-ship count. Repeated reductions in escort category take max; separate categories multiply and obey cap.

## M4: finite supply and economy ships
26. PREY exactly at30% qualifies. Teammate kill satisfies marks; no last-hit requirement; same enemy/passive/mark bonus paid once. Summoned zero-reward units cannot farm AC.
27. A healing command with no cargo cannot be paid/played. Heal14 at90/100 recovers10, never14. Two medical crates permit at most two unmodified MedicalDispatch uses before restock.
28. Bomb card/cargo is one item; firing consumes once. FieldResupply spends one actual ammo crate, exhausts itself and restores SAME allowed consumed card to discard without resetting overclock; cannot target itself or a crate.
29. Stabilisation is pre-cast. Lethal hit leaves1Hull once and adds15shield; second later lethal hit can destroy; no revival of destroyed ship.
30. RapidDeployment supporting base2CP saves ally1 while costing owner1; base3CP saves ally2 for cost1. Combined set-cost/-1 effects cannot reduce positive cards below1 or mutate baseCost.
31. Arsenal Logistics is once per fleet per round even with four Transports. PriorityDeployment cannot multiply CP/draw count/cargo/AC/percent reductions.

## M5: complete short run
32. Sequence loadout->battle->reward->port->boss->result->unlock->newrun is reachable by real player actions, not debug victory shortcuts.
33. Consumed missile stays absent next encounter unless replenished; ordinary/exhaust/policy reset correctly. Hull loss and finite cargo carry over.
34. Reward settlement repeated/refresh does not duplicate AC/chips. Newrun resets AC/run supplies but retains profile unlocks/chips. Debug/replay rewards never touch profile.
35. Shop capacity/stock/AC validations atomic. Same-port buy/sell cannot profit even with discounts. Cross-port intended profit is finite. Repair charges actual recoveredHull only.
36. Chip unlock deducts5 once; cannot rebuy; next run actually offers the replacement card and keeps16. No fake advanced-hull unlock UI.
37. Corrupted save recovery visible; profile reset explicit; loaded RNG/deck state continues identically.

## M6: build/UI review
38. Run declared test command, typecheck and production build; report actual logs/status. Check no console errors in browser when available.
39. 1440x900 and1280x720: cards readable, targeting and EndRound accessible, no modal trapping or crucial clipped text. Keyboard focus and non-colour threat cues present.
40. Reproduce one single-ship battle and one mixed-four-ship battle via seed+action replay. All functional buttons have effects and illegal actions have reasons; no placeholder claims of networking.
41. Build output can be served as a static web app; document actual start/build/preview commands. A local port is not a shareable public URL. Do not claim deployment without an actual authorized successful deployment.
