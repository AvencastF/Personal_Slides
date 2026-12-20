---
layout: model
---

# <EveNetMark /> pretraining

<MyPaper j="Nat. Mach. Intell. 8 (2026) 1682" r="project lead" href="https://doi.org/10.1038/s42256-026-01322-9" />

::stage::

<PretrainStrategy />

<!--
Pretraining is done once. The sample is 500 million simulated events from ten Standard Model processes, with a generic detector, not a specific experiment.

There are two stages. The first is self-supervised: we hide parts of each event and the model recovers them. No labels are needed. The second adds what only simulation can give: the name of the process, and the particles that were not detected. The model learns to generate them.

Then the control: the same network with no pretraining, trained on each task alone. Every result that follows is compared with it. The difference between the two is what pretraining gives.

This general sample is made once and shared, while a full simulation for each analysis is expensive.
-->
