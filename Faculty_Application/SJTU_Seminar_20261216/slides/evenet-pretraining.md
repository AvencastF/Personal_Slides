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
How is the model pretrained? Once, on one sample.

The sample is simulation: 500 million collisions from ten Standard Model processes. The detector is a generic fast simulation, not ATLAS or CMS.

Training has two stages. Stage one is self-supervised: hide parts of each event and recover them. It needs no labels, and it gives the model I will call SSL. Stage two adds physics supervision: the model also learns to name the process and to generate the invisible particles. That is the full model.

Scratch is the same architecture with no pretraining at all. In everything that follows, the difference between Full and Scratch is what pretraining buys.

Now the three tests. In each I use a public dataset and a published benchmark, and I show two comparisons: against the same network without pretraining, and against the published result.
-->
