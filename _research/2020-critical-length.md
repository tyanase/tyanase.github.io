---
title: Clouds need about 500 km of space to cluster on their own
description: Simulations show how much space clouds need before they start to cluster, and a contest between two near-surface winds explains why.
date: 2020-08-13
lang: en
authors: Yanase, T., Nishizawa, S., Miura, H., Takemi, T., & Tomita, H.
paper_title: New critical length for the onset of self-aggregation of moist convection
journal: Geophysical Research Letters
volume: 47(16), e2020GL088763
doi: 10.1029/2020GL088763
---

## In brief

Clouds can gather into clusters even over an ocean whose surface temperature is the same everywhere. In a simplified atmosphere on a computer, they started to do so only when the simulated area was wider than about 500 km.

## Background

In the tropics, deep storm clouds often join into much larger systems, tropical cyclones among them. These systems bring heavy rain and change how heat and water vapor move around.

An obvious guess is that something outside the clouds pulls them together, such as a warm patch of ocean. Yet in numerical experiments with a perfectly uniform ocean surface, clouds can still cluster by themselves. This is called convective self-aggregation.

The puzzle was that the result depended on how the simulation was set up. In earlier work, clustering did not appear with a grid finer than 2 km in areas less than 500 km wide. Nobody knew what would happen at that resolution in a larger area.

## What we did and what we found

We ran a systematic set of simulations, varying the width of the area (96 to 960 km) and the grid spacing (500 to 4,000 m), and checked whether the clouds clustered.

{% include figure.liquid path="assets/img/research/2020-critical-length.png" alt="Maps of water vapor in six simulations. The wide domains split into dry and moist areas" zoomable=true caption="Water vapor in the atmospheric column: green is moist, brown is dry. The left half uses a 1 km grid and the right half a 2 km grid. From top to bottom the domains are 960, 384 and 96 km wide. Each pair shows day 20 and the last day. Cropped from Figure 1 of Yanase et al. (2020), <a href='https://doi.org/10.1029/2020GL088763'>doi:10.1029/2020GL088763</a>, <a href='https://creativecommons.org/licenses/by/4.0/'>CC BY 4.0</a>." %}

With a 1 km grid, water vapor stayed almost uniform in a 384 km domain but split clearly into dry and moist areas in a 960 km domain. So clouds do cluster on a fine grid, given enough room. As the grid became finer, the room they needed settled at around 500 km.

Two opposing winds near the surface explain this width.

- **A wind that prevents clustering.** Falling rain evaporates and cools the air. The cold, heavy air spreads along the surface, carries water vapor into dry areas and evens out the differences.
- **A wind that promotes clustering.** Where there are no clouds, the air cools by emitting infrared radiation and slowly sinks. Near the surface it flows outward and pushes water vapor toward the moist areas.

The cold air from rain is about as strong in a small area as in a large one. The outflow from sinking air grows stronger as the sinking region gets wider. With enough space, the outflow can hold off the cold air, and the dry area keeps expanding.

## In more detail

- **Setup:** radiative-convective equilibrium (RCE) with SCALE-RM, no rotation, a doubly periodic square domain and a fixed sea surface temperature of 300 K. Most runs last 40 or 50 days.
- **Classification:** a run counts as aggregated if the fraction of the domain with precipitable water below 30 kg m<sup>−2</sup> (the dry patch) keeps growing. This fraction never exceeds 0.05 in scattered runs and ends above 0.25 in aggregated runs.
- **Regime diagram:** the critical domain size changes sharply near a grid spacing of 2 km (Figure 2b). Our interpretation is that coarser grids produce more low cloud in the subsidence region, which strengthens radiative cooling and allows aggregation in smaller domains.
- **Estimating the length:** for a circular subsidence region of radius $$r$$, the boundary-layer outflow is $$u_s = w_{sub}\, r / (2 z_{pbl})$$. With $$w_{sub} = 5\times10^{-3}$$ m s<sup>−1</sup>, $$z_{pbl} = 500$$ m and $$r = 500$$ km, this gives 2.5 m s<sup>−1</sup>, comparable to typical cold-pool speeds of 2–5 m s<sup>−1</sup>.
- **Where to look:** Figure 3 for the difference in moisture transport, and Figure 4 for a schematic of the competing feedbacks.

## Open questions

- **Can the length of about 500 km be derived from theory?** Our comparison of the two winds gives only an order of magnitude. Adding surface fluxes and cloud microphysics might make it possible to predict what the critical length depends on.
- **What forces build up the winds as clustering begins?** A changing, transient stage is harder to describe than a balanced one, and the paper left this open. We followed it up in [a 2022 paper on low-level circulation]({{ '/research/2022-low-level-circulation/' | relative_url }}).
- **Are there larger characteristic lengths?** Asking what appears in domains thousands of kilometers wide led to [a 2022 paper on mesh-like patterns]({{ '/research/2022-mesh-pattern/' | relative_url }}).
- **Does this length leave a trace in the real atmosphere?** The critical length comes from an idealized, uniform ocean surface. How it relates to the way real clouds organize is an open problem.
