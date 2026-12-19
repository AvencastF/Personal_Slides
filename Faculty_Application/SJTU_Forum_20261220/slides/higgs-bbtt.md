---
layout: forum
part: 2
cols: 1.3fr 1fr
---

# $HH\to b\bar b\tau^+\tau^-$ and the $HH$ combination

::left::

## $HH\to b\bar b\tau\tau$, Run 2: I led the classifier optimisation

- $\tau_{\rm had}\tau_{\rm had}$ channel: categories in production mode and $m_{HH}$, one classifier each
- expected limit 15% stronger than the earlier analysis of the same data <MyPaper inline j="PRD 110 (2024) 032012" />

## $HH\to b\bar b\tau\tau$, Run 2 + partial Run 3: ML coordinator

- <span class="mine">I coordinated the GNN studies and built the common training toolkit</span>
- **2.6σ observed**, 1.2σ expected; compatible with the Standard Model <MyPaper inline label="My preprint" j="arXiv:2607.26879" />

## $HH$ combination: I built the combination workspace

- five $HH$ channels: $\mu_{HH} < 2.9$ (2.4 expected) and $-1.2 < \kappa_\lambda < 7.2$ <MyPaper inline j="PRL 133 (2024) 101801" />
- single $H$ + $HH$: $-0.4 < \kappa_\lambda < 6.3$ <MyPaper inline j="PLB 843 (2023) 137745" />

::right::

<figure style="--fig:290px"><img src="../assets/hh/prl-fig02.png" alt="ATLAS 95% CL upper limits on the HH signal strength in five decay channels and their combination."><figcaption>ATLAS Run 2: 95% CL limits on <LaTeX formula="\mu_{HH}" />; two inputs are analyses I worked on</figcaption></figure>

::message::

**Limitation 1**: one classifier per channel, each trained from scratch, few simulated signal events in the $\tau$ channels

<!--
The second channel I work on is bb tau tau, one of the three most sensitive. In Run 2 I led the classifier optimisation in the fully hadronic channel; the expected limit improved by 15 percent over the earlier analysis of the same data.

With the first Run 3 data I coordinated the machine learning. The result is 2.6 sigma observed for 1.2 expected, compatible with the Standard Model.

I also built the combination workspace of the Higgs pair channels. The combination gives the best constraint on the self-coupling.

Across all of this I kept meeting one limitation: every channel trains its own classifier from scratch, and in the tau channels very few simulated signal events survive the selection.
-->
