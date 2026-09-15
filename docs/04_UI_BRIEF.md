# Bridge UI brief

## Intent
A playable fleet bridge, not a scrolling promotional landing page or poster made of buttons. The central tactical table should dominate; cards and targeting must remain legible. Existing AI-generated poster is a visual mood reference, not a source of rules, exact words or card data.

## Desktop layout
Top compact status strip: encounter/round, selected ship, team AC, separate persistent chips, optional seed.
Left: fleet roster with selected highlight, Hull/Shield, independent CP, role icon, destroyed state.
Centre: 2.5D holographic tactical table with ally/enemy tokens, intent labels, targeting paths, formation slots, lock/analysis/squadron indicators. Isometric SVG/CSS is sufficient. Never put core game text into a raster image.
Right: enemy intent details, selected unit details, active policies/counters, collapsible event log.
Bottom: selected ship's 6 readable cards, costs and availability reason. Below/above cards: formation buttons with AVAILABLE/USED, draw/discard/expended/policy counts, one clearly labelled End Fleet Round button.

## Interactions
Click a card -> engine-validated legal targets highlighted -> choose targets -> preview CP spend / damage / shield loss / Hull loss / supply spend -> confirm or cancel. Self-only no-target cards may use one explicit confirm. No hidden payment on hover or first click. Multi-target cards need a simple target assignment UI and clear hit count.
Formation buttons preview ships moving to named slots and the numbers changing; confirmation commits once. Do not make a visual animation promise damage prevention that engine does not implement. Target arrows differentiate shipId and positional targeting.
Card details show immutable original cost and actual discounted cost, life-cycle (discard/exhaust/expended/policy), effect duration and unavailable reason. All code-generated status text in Traditional Chinese; concise English subtitles okay.
Policy UI shows Armor Breaker counter 0/3,1/3,2/3; Overclock per-instance flag in pile inspector; EM active this round indicator. Squad tokens show mission, target, HP and first-auto-attack round. Cargo panel shows finite contents.
End-round confirmation warns about unused CP/high-value consumables, but can be disabled in settings. Do not force a confirmation for every simple transition twice.

## Style / accessibility
Dark navy, restrained cyan glows, amber currency, red danger; do not use colour alone to distinguish threats. System fonts or approved project fonts; no paid font download. Five distinct vector ship silhouettes sufficient. CSS animations short and nonblocking; prefers-reduced-motion disables movement. Pause/skip animation cannot alter state.
Test at 1440x900 and 1280x720. No page-long dashboard; a reasonable card detail drawer instead of shrinking text beyond readability. Mobile adaptation secondary, not a promised finished mobile game.

## Screens
M1: battle + result/restart. M2: fleet selection + battle. M3/M4: roster-specific controls. M5: departure/loadout, short path, reward, services/trading, boss result, small tech-unlock panel. M6: all polished and keyboard usable.

## Reference
`reference/design-poster.png`, if present, may guide mood and layout. It must not be shipped as an interactive full-screen UI background or treated as a pixel-perfect requirement. No need to recreate its hallucinated text, extra systems or unreadable micro-panels.
