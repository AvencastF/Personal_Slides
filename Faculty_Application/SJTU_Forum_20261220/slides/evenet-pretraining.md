---
layout: model
---

# <EveNetMark /> pretraining

<MyPaper j="Nat. Mach. Intell. 8 (2026) 1682" r="project lead" href="https://doi.org/10.1038/s42256-026-01322-9" />

::stage::

<PretrainStrategy />

<!--
Pretraining is done once: 500 million simulated collisions from ten known processes, with a generic detector, not that of a specific experiment.

There are two stages. The first is self-supervised: hide parts of each event and recover them. No labels are needed. The second adds what only simulation can give: the name of the process, and the particles that were not detected. The model learns to generate them.

And the control, which I will use on every result: the same network with no pretraining, trained on each task alone. The difference between the two is what pretraining buys.

Why not simply simulate more events for each task? Because full simulation of a specific analysis is expensive, and many signals have only a few thousand usable events. The general sample is made once and shared.
-->
