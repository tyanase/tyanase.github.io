---
title: What happens in the lowest air as clouds begin to cluster
description: Comparing clustering and non-clustering cases shows that sinking air entering the layer near the surface acts as the trigger.
date: 2022-12-01
lang: en
authors: Yanase, T., Nishizawa, S., Miura, H., Takemi, T., & Tomita, H.
paper_title: Low-level circulation and its coupling with free-tropospheric variability as a mechanism of spontaneous aggregation of moist convection
journal: Journal of the Atmospheric Sciences
volume: 79(12), 3429–3451
doi: 10.1175/JAS-D-21-0313.1
---

## In brief

When clouds cluster, air near the surface flows from dry areas to moist ones and sharpens the contrast between them. Before that flow develops, sinking air from above has already entered the layer near the surface.

## Background

Clouds can cluster over a uniform ocean surface if the simulated area is wide enough. In [our 2020 paper]({{ '/research/2020-critical-length/' | relative_url }}), we argued that a contest between two near-surface winds decides whether they do.

That left two questions: why does the wind that favors clustering grow, and what sets it off? Some studies stressed the link between clouds and moisture higher up, others the winds near the surface. How the two fit together was unclear.

## What we did and what we found

From the 2020 simulations, we took cases where the clouds stayed scattered and cases where they clustered, and compared the air flow in detail.

{% include figure.liquid path="assets/img/research/2022-low-level-circulation-en.svg" avoid_scaling=true alt="Differences in sinking air and near-surface flow between scattered and clustering cases" caption="Schematic of the flow near the surface in the two cases, drawn for this page from the results of the paper." %}

When clouds **stay scattered**, air cooled by evaporating rain spreads from moist areas into dry ones and evens out the water vapor.

When clouds **cluster**, the opposite flow develops in the dry area. Air there cools strongly by emitting infrared radiation. The cold, heavy air flows toward the moist area and widens the contrast.

Before this reverse flow develops, within roughly the first 10 days, sinking air from above enters the layer near the surface (the boundary layer) in the dry area. The sinking strengthens mainly because clouds heat the dry area less. In a wider domain, water vapor can vary on larger scales, so the dry area becomes drier and clouds struggle to grow there.

The two views, moisture aloft and winds near the surface, turn out to describe parts of one process.

## In more detail

- **Data:** RCE simulations with SCALE-RM. The focus is on five runs with a 1 km grid: domains of 96, 192 and 384 km (scattered) and of 560 and 960 km (aggregated).
- **Method:** a quasi-three-dimensional streamfunction is defined from the flow across contours of precipitable water. Unlike the usual streamfunction based on sorted columns, it retains a horizontal scale, the "moisture distance" (area divided by perimeter).
- **Development (from about day 10, over several tens of days):** the vorticity budget shows that horizontal buoyancy gradients drive the low-level circulation. In the aggregated case, changes in the buoyancy gradient lead those in vorticity by several days (Fig. 9).
- **Trigger (within about 10 days):** free-tropospheric descent competes with boundary-layer ascent in the dry region. A weak-temperature-gradient diagnosis attributes the stronger descent in larger domains mainly to weaker convective heating, with a smaller contribution from radiative cooling (Fig. 10).
- **Overall picture:** aggregation can be seen as a transition from vertical convection on scales of tens of kilometers to horizontal circulation on scales of hundreds. Fig. 18 summarizes the mechanism.

## Open questions

- **Why does water vapor tend to vary on large scales?** This is where aggregation starts. A promising direction is to study how interactions among cold pools, and between gravity waves and convection, shape the moisture field in the first few days.
- **What keeps the sinking air coming?** A proposed feedback has dry air strengthening the descent that dries it. What separates a single intrusion from a dry area that keeps growing still needs to be worked out.
- **Do the shape and number of dry areas matter?** Combining the "moisture distance" in this paper with the count, shape and merging of dry areas could give a finer picture of how clustering proceeds.
- **How strong is the indirect effect of radiation?** We speculate that radiative cooling by low clouds stabilizes the air and so weakens convection. This pathway has yet to be tested.
