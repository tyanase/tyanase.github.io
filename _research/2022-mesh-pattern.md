---
title: Given enough space, cloud clusters form a mesh
description: Simulations up to about 25,000 km wide show that clustered clouds settle into a mesh with a spacing of 3,000–4,000 km.
date: 2022-09-14
lang: en
authors: Yanase, T., Nishizawa, S., Miura, H., & Tomita, H.
paper_title: Characteristic form and distance in high-level hierarchical structure of self-aggregated clouds in radiative-convective equilibrium
journal: Geophysical Research Letters
volume: 49(18), e2022GL100000
doi: 10.1029/2022GL100000
---

## In brief

When clouds gather on their own, what shape and size do they prefer? In simulations up to about 25,000 km wide, they formed a mesh instead of a single cluster, with a spacing of roughly 3,000–4,000 km.

## Background

Tropical clouds are organized in layers of scale, from single cumulus clouds to cloud systems thousands of kilometers across. Clouds also cluster by themselves in simple experiments with a uniform ocean surface, but the shape and size they favor were unknown.

One reason was the limited size of the simulations. If only one cluster fits, the boundaries of the domain dictate how big it is and what it looks like. In an earlier study, even basic averages such as the amount of water vapor were still changing with domain size at about 6,000 km.

## What we did and what we found

We started with a domain 768 km wide and doubled it repeatedly up to 24,576 km, giving six simulations. The widest spans about 60% of Earth's circumference.

{% include figure.liquid path="assets/img/research/2022-mesh-pattern.png" alt="Water vapor maps for six domain sizes. Small domains hold one cluster and large domains show a mesh" zoomable=true caption="Water vapor in the atmospheric column: green areas are moist and cloudy, brown areas are dry. The domain widens from (a) to (f). Each pair shows day 50 on the left and the last day on the right. Panels (a)–(f) cropped from Figure 1 of Yanase et al. (2022), <a href='https://doi.org/10.1029/2022GL100000'>doi:10.1029/2022GL100000</a>, <a href='https://creativecommons.org/licenses/by/4.0/'>CC BY 4.0</a>." %}

In the small domains, moist air collected into one circle or band. In domains about 12,000 km wide or more, many round clusters formed first and later joined into a mesh. Doubling the domain once more left the size of the mesh unchanged.

Above a width of about 5,000 km, averages such as the amount of water vapor also stopped depending on the domain. This suggests that the simulations were approaching the behavior clouds would show without artificial limits on space.

## In more detail

- **Setup:** radiative-convective equilibrium (RCE) with SCALE-RM, an 8 km grid, a fixed sea surface temperature of 300 K and no rotation. Runs last 200 days, or 150 days for the two largest domains.
- **Convergence:** in quasi-equilibrium (after day 60), domain-mean precipitable water converges to about 28 kg m<sup>−2</sup> and outgoing longwave radiation to about 284 W m<sup>−2</sup> (Figure 2).
- **Characteristic length:** the spectrally weighted wavelength of precipitable water converges to about 3,000–4,000 km in the three largest domains (Figure 3).
- **Diagnosing the length:** the boundary-layer scaling of Yang (2018) converges to about 2,000 km, the same order of magnitude. The amplitude of boundary-layer buoyancy contributes most to the increase with domain size (Figure 4).
- **Slow oscillations:** domain means vary with a period of about 30 days in the 3,072 km run and about 120 days in the 6,144 km run. Neither is clear in the larger domains.

## Open questions

- **Why a mesh?** The way thermal convection selects rolls or hexagons may offer a useful analogy. One approach is to compare how energy is converted in the mesh of a square domain and in the bands of a long, narrow one.
- **Why 3,000–4,000 km?** The scaling theory links the length to quantities such as buoyancy but does not explain why that length is selected. We took up this question with a simple mathematical model in [a 2025 paper]({{ '/research/2025-moisture-model/' | relative_url }}).
- **Can a mesh form on a sphere?** Global simulations in a separate study did not produce one. Changing only the shape of the domain, with the same model and setup, would narrow down the reason.
- **Would the pattern survive if individual clouds were resolved?** An 8 km grid is too coarse for that, so finer simulations are the next test.
- **Why does the real tropics show no peak at several thousand kilometers?** Finding the process behind this difference would also tell us about large-scale cloud organization in nature. Adding ocean temperature patterns and planetary rotation one at a time is a path from one to the other.
