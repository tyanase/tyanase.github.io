---
title: Explaining cloud clusters with an equation for water vapor alone
description: A simple mathematical model with water vapor as its only variable explains when clouds start to cluster and what sets the distance between clusters.
date: 2025-08-01
lang: en
authors: Yanase, T., Shima, S., Nishizawa, S., & Tomita, H.
paper_title: Nonlocally coupled moisture model for convective self-aggregation
journal: Journal of the Atmospheric Sciences
volume: 82(8), 1677–1692
doi: 10.1175/JAS-D-24-0159.1
---

## In brief

Cloud clustering is complicated, yet a simple equation that follows only water vapor can reproduce it. The equation shows that the distance between clusters is set mostly by how far one place can influence another through the flow of air.

## Background

Much of what we know about clouds clustering on their own comes from large simulations that compute clouds, radiation and winds in detail. They tell us that clustering needs a minimum amount of space, and that in a wide enough area the clusters sit a few thousand kilometers apart.

With so many processes at work in such simulations, it is hard to see which ones are essential. Existing simple models mainly addressed either how clustering starts or how the spacing is chosen. No single theory covered both.

## What we did and what we found

Picture the atmosphere as a row of air columns. The water vapor in each column increases through evaporation from the sea, decreases through rain, and changes as air flows between columns.

What matters is that distant columns are linked. Rain in a moist column warms the air and sets up a flow that gathers more water vapor from the surroundings. In a dry column the reverse happens. Moist places become moister and dry places drier. Mixing between neighbors, or diffusion, works against this. Clouds cluster when the first effect beats the second.

{% include figure.liquid path="assets/img/research/2025-moisture-model-en.svg" avoid_scaling=true alt="Unlimited coupling gives one cluster and limited coupling gives several" caption="Schematic of how the reach of the coupling relates to the spacing of clusters, drawn for this page from the results of the paper." %}

If every column influences all the others equally, a single cluster forms, and the spacing grows without limit as the domain widens. If the influence reaches only a limited distance, several clusters form, spaced at close to that distance.

## In more detail

- **Equation:** the model extends that of Ahmed and Neelin (2019). Column water vapor $$q_v$$ evolves as

$$
\begin{aligned}
\frac{\partial q_v}{\partial t} = {} & E - P + D\nabla^2 q_v \\
& + M_q (\nabla\cdot\mathbf{v})\, q_v + M_q (\mathbf{v}\cdot\nabla) q_v
\end{aligned}
$$

- **Nonlocal coupling:** under the weak temperature gradient approximation, the upper-tropospheric divergence $$\nabla\cdot\mathbf{v}$$ depends on how far precipitation and radiative heating depart from their surrounding average. The averaging width $$l_B$$ represents the effective propagation distance of gravity waves.
- **Onset:** column dynamics has two stable states, dry and moist (Fig. 2). The uniform state is linearly stable, and a finite-amplitude disturbance is needed to move it to the aggregated state. Instability is largely confined to wavelengths longer than about 1,000 km.
- **Scale selection:** the effective growth rate peaks at wavelengths close to $$l_B$$ (Fig. 5). A gravity-wave speed of 50 m s<sup>−1</sup> and a damping time of one day give $$l_B$$ of about 4,000 km and a fastest-growing wavelength of about 3,000 km. This is consistent with the [3,000–4,000 km found in cloud-resolving simulations]({{ '/research/2022-mesh-pattern/' | relative_url }}).
- **Global coupling limit:** treating the steady state as a dynamical system in space, the solution with infinite wavelength corresponds to a heteroclinic trajectory (Fig. 7).
- **Link to the MJO:** moisture mode theories of the Madden–Julian oscillation also contain a form of nonlocal coupling, which suggests a physical similarity.

## Open questions

- **Can the reach $$l_B$$ be derived from first principles?** Here it is prescribed. Treating stratification and the gravity-wave response explicitly would bring us closer to a theory that predicts cluster spacing.
- **What sets the spacing once rotation is added?** Other lengths, such as the Rossby deformation radius and the Rhines scale, should then compete. This is also a way toward treating aggregation and the MJO in one framework.
- **What patterns appear in two horizontal dimensions?** The present experiments are one-dimensional. A two-dimensional version could be compared with the [mesh found in cloud-resolving simulations]({{ '/research/2022-mesh-pattern/' | relative_url }}).
- **How does ocean temperature change the tendency to cluster?** Earlier studies disagree about the role of radiation over warm oceans. A more general model that includes this dependence is needed.
- **Why do clusters move?** In one experiment the cluster drifted sideways (Fig. 3c). We found this intriguing but left it for future work.
