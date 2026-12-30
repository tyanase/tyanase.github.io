---
title: Why the tropical rain belt can break apart
description: Simulations show that an east–west rain belt can break up by itself even over an ocean that is uniform from east to west, and which conditions favor this.
date: 2026-10-04
lang: en
authors: Yanase, T., & Hohenegger, C.
paper_title: Spontaneous zonal symmetry breaking of tropical rain belt
journal: Quarterly Journal of the Royal Meteorological Society
volume: e70330
doi: 10.1002/qj.70330
---

## In brief

A long belt of rain stretches east to west near the equator. In simplified simulations, such a belt sometimes broke up by itself and gathered in one place, even though the ocean temperature did not vary from east to west. This tended to happen when the ocean was warm and the north–south temperature contrast was large.

## Background

In parts of the tropics, winds from the north and south meet and form a line of cloud and rain. This intertropical convergence zone (ITCZ) shapes rainfall around the world. It is not always a tidy band: it is patchy from east to west and sometimes breaks apart.

Clouds are also known to cluster by themselves in simpler settings, where the ocean temperature is the same everywhere. What happens when a north–south temperature contrast creates a rain belt? What decides whether the belt survives was poorly understood.

## What we did and what we found

We simulated 200 days of the atmosphere over an ocean about 6,100 km from east to west and 3,100 km from north to south. Ocean temperature varied only from north to south. We compared 12 combinations of peak temperature and north–south contrast.

{% include figure.liquid path="assets/img/research/2026-rain-belt.png" alt="Left, a continuous moist belt. Right, a moist region gathered in one place" zoomable=true caption="Water vapor in the atmospheric column on day 200: green is moist, brown is dry. (c) A belt that survived (peak temperature 301 K, amplitude 1 K). (d) A belt that broke up (305 K, 5 K). Color ranges differ between panels. Panels (c) and (d) cropped from Figure 1 of Yanase and Hohenegger (2026), <a href='https://doi.org/10.1002/qj.70330'>doi:10.1002/qj.70330</a>, <a href='https://creativecommons.org/licenses/by/4.0/'>CC BY 4.0</a>." %}

The belt broke up in 5 of the 12 cases. Those cases shared two features.

1. **The inflow from north and south weakens for a while.** The belt is maintained by surface winds blowing from the cooler sides toward the warm center. A warmer ocean peak heats the air aloft, and cooler ocean on the sides chills the air below. Either change makes it harder for air to mix vertically. The layer of air near the surface becomes shallower, friction with the sea acts on it more strongly, and the wind slackens.
2. **The atmosphere gains much more energy on the warm side than on the cool side.** The circulation then has to carry more energy from one to the other.

Neither feature was enough by itself. As a belt broke up, several changes appeared together in its drier section: the air dried further and cooled more by radiation, clouds were suppressed, and surface winds spread out to the east and west.

## In more detail

- **Setup:** SCALE-RM without rotation, 6144 km × 3072 km, 4 km grid. Sea surface temperature is sinusoidal from north to south, with peaks of 299, 301, 303 and 305 K and amplitudes of 1, 3 and 5 K.
- **Classification:** an anisotropy index AI<sub>PW</sub> compares the zonal and meridional variance of precipitable water. Values of −1/3 or more mark zonal convective self-aggregation (ZCSA; Figure 2).
- **Weaker inflow:** a weaker pressure contrast does not explain it. The momentum budget and related diagnostics point to greater lower-tropospheric stability, a shallower boundary layer and stronger effective frictional damping (Figures 4–6).
- **Energy condition:** the meridional contrast in moist-static-energy forcing rises from 67 to 182 W m<sup>−2</sup> between the two representative cases, mostly through latent heat flux (Figure 7). Runs with peaks of 303 and 305 K and a 1 K amplitude have weak inflow but no ZCSA. The run with 299 K and 5 K has a large forcing contrast but no ZCSA.
- **After the breakup:** stationary eddies carry more energy out of the warm region (Figure 8). Figure 10 summarizes the whole picture.

## Open questions

- **When and where does the belt start to break?** Changes in moisture, radiation, convection and wind went on together, and their order differed from case to case. What lets a small irregularity grow is not yet known.
- **How does the north–south energy contrast make a breakup more likely?** A large contrast was common to all the broken belts, but its link to the growth of east–west irregularities is missing. A theory connecting the large-scale energy constraint with local instability would fill the gap.
- **What happens with rotation and waves?** Equatorial waves and vortices also take part in real ITCZ breakdown. How they combine with the spontaneous tendency seen here is a key question on the way to the real tropics.
- **Is there a link to the doldrums?** Where belts broke up, surface winds over the warm ocean were weak. The simulations are not a model of the real doldrums, but they suggest that calm regions can arise from the coupling between convection and the boundary layer.
- **Does the result hold when turbulence is resolved?** Boundary-layer depth and frictional damping may depend on resolution and on how turbulence is treated. Finer simulations can test this.
