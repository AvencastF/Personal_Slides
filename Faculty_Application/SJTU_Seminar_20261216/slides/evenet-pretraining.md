---
layout: model
---

# <EveNetMark /> pretraining strategy

<MyPaper j="Nat. Mach. Intell. 8 (2026) 1682" r="project lead" href="https://doi.org/10.1038/s42256-026-01322-9" />

::subtitle::

500 million simulated collisions · ten Standard Model processes

::stage::

<PretrainStrategy />

<!--
Pretraining is done once: 500 million simulated collisions from ten Standard Model processes, with a generic fast detector simulation, not ATLAS or CMS.

There are two stages. The first is self-supervised: hide parts of each event and recover them. The second adds physics supervision: name the process, and generate the invisible particles. That is the full model.

Scratch is the same architecture with no pretraining. The difference between Full and Scratch is what pretraining buys.

Now three tests, each on a public dataset with a published benchmark.
-->
