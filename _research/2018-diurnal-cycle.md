---
title: How clouds over a tropical ocean change through the day
description: Simulations at four resolutions show how fine a grid is needed to capture the daily cycle of tropical clouds and rain, and what drives that cycle.
date: 2018-06-01
lang: en
authors: Yanase, T., & Takemi, T.
paper_title: Diurnal variation of simulated cumulus convection in radiative-convective equilibrium
journal: SOLA
volume: 14, 116–120
doi: 10.2151/sola.2018-020
---

## In brief

In a simplified simulation of a tropical ocean, rain was heaviest from night to just before dawn and lightest from noon to evening. This daily rhythm appeared on grids finer than 1 km but was unclear on a 1.6 km grid.

## Background

Clouds and rain often keep a daily rhythm; the summer afternoon shower is a familiar example. Over tropical oceans, too, cloud activity changes with the time of day.

One way to study clouds is to simulate a simple atmosphere above a uniformly warm ocean until the clouds and the surrounding air reach a balance. Most such experiments kept sunlight constant in time. It was not clear how fine a simulation has to be to reproduce the daily cycle once sunlight varies between day and night.

## What we did and what we found

We simulated 20 days over a 200 km square of ocean with a day-night cycle of sunlight, using grid spacings of 200, 400, 800 and 1,600 m.

{% include figure.liquid path="assets/img/research/2018-diurnal-cycle.png" width="70%" alt="Cloud amount by time and height. The finer grids show a clear daily cycle" zoomable=true caption="Cloud amount (cloud water plus cloud ice) by day and height. From top to bottom, the grid spacing is 200, 400, 800 and 1,600 m. Color ranges differ between panels. Cropped from Fig. 4 of Yanase and Takemi (2018), <a href='https://doi.org/10.2151/sola.2018-020'>doi:10.2151/sola.2018-020</a>, <a href='https://creativecommons.org/licenses/by/4.0/'>CC BY 4.0</a>." %}

On grids of 800 m or finer, three kinds of cloud appeared together: shallow cumulus, mid-height congestus and tall cumulonimbus. All three grew and shrank on a daily cycle. On the 1,600 m grid, only the shallow clouds showed a daily cycle.

The source of the rain changed as well. On finer grids, more of it came from congestus and less from cumulonimbus.

Two kinds of heating shape the daily cycle: sunlight warming the air directly, and the heat released when water vapor turns into cloud and rain. Together they change the temperature contrast between the lower and upper air, so that clouds grow more easily at night than by day. The day-night difference in sunlight was not enough to explain this on its own.

## In more detail

- **Setup:** radiative-convective equilibrium (RCE) with WRF 3.8.1, a fixed sea surface temperature of 301.5 K, no Coriolis force and no large-scale forcing. The 200 m run was integrated for 14 days on a 100 km square, tiled periodically to 200 km, and continued for 6 days.
- **Rain by cloud type:** the congestus share of total rain rises from 10.7% on the 1,600 m grid to 32.8% on the 200 m grid, while the cumulonimbus share falls from 83.3% to 57.6% (Table 1). Types are separated by precipitating-cloud top heights of about 3,000 m and 6,100 m.
- **Stability:** the shortwave heating anomaly has the same phase at all heights and varies only in amplitude, while the latent heating anomaly varies with height in both. Their sum produces the phase shift in the lapse rate (Fig. 6). The phase of relative humidity is also consistent with the rainfall cycle.
- **Link to aggregation:** the 1,600 m run develops uneven precipitable water, a signature of self-aggregation (Fig. 1).

## Open questions

- **How much do humidity and lapse rate each contribute?** Both vary in step with the daily rainfall cycle, but their effects have not been separated. Following updrafts through time and height, and the order in which heating and the environment change, could be a way in.
- **What sets the resolution needed to capture the daily cycle?** In these runs the dividing line fell between 800 m and 1,600 m. The mixing of surrounding air into clouds and the treatment of turbulence probably matter. The mechanism is still open, including why updrafts strengthen on coarser grids.
- **How does the daily rhythm change once clouds cluster?** This study covered a 200 km square with clouds scattered almost at random. Comparing it with larger domains and organized convection would help connect the day-night cycle with aggregation.
