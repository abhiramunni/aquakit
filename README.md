# AquaKit — A Calm Tank, Happy Fish

A free, single-page freshwater aquarium companion. Work out how much water your tank really holds, how many fish it can honestly carry, and exactly how much water to change each week.

**Live:** https://abhiramunni.github.io/aquakit/

## Features
- Real-water calculator: glass volume minus substrate and top gap (60×30×36 cm → 64.8 L glass, 50.4 L real), filled weight on the stand
- Stocking planner for 10 species, weighted by adult size and messiness, with schooling-minimum warnings and an animated tank visual
- Weekly water-change planner: litres, buckets, conditioner ml, next-due date, change-day routine checklist
- Gear sizing: filter flow (4–6× turnover), heater watts, plant light lumens, monthly electricity cost in ₹
- Fishless-cycle checklist and a water test log (ammonia / nitrite / nitrate / pH / temperature) with plain-words verdicts
- Beginner species guide, 6-question quiz with saved best score, 6 plain-words guides
- Saved tank snapshots, copy-summary, remove-samples, two-tap erase
- Cinematic intro (tap to skip, quick on return), 3-step onboarding coach
- Warm editorial design (ivory, espresso, amber, terracotta, deep green), Fraunces + Inter, Ken Burns photography, vertical filter-rail layout

## Tech
One `index.html` plus two WebP photos. No backend, no signup, no tracking. Data lives only in your browser's localStorage (`aquakit_v1`).

## Honest note
Stocking points are a conservative guide, not a law — filtration, plants and water-change discipline move the real limit. Research every species before buying, and never release aquarium fish into local water bodies.

## QA
`node qa-test.js` — 55 headless jsdom assertions, hand-verified maths (default tank 50.4 L real water, 36.8/50.4 = 73% stocked, 25% change = 12.6 L).
