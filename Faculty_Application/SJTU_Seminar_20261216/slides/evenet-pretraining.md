---
layout: model
---

# <EveNetMark /> pretraining strategy

::subtitle::

500 million simulated collisions · ten Standard Model processes

::stage::

<PretrainStrategy />

<!--
How is the model pretrained? Once, on one sample.

The sample, on the left, is simulation: about three billion generated collisions, of which 500 million pass a loose selection. It covers ten Standard Model processes. Higgs to WW star, the decay I showed earlier, is about an eighth of it. The detector is a generic fast simulation, not ATLAS or CMS, and it has no pile-up. That matters later, when we move to full detector simulation and to real data.

On the right is how we train. Stage one is self-supervised: we hide parts of each event and ask the model to recover them. It needs no labels, and it gives the model I will call SSL.

Stage two adds physics supervision: the model also learns to name the process and to generate the invisible particles. That is the full model. Assignment and segmentation are not used in pretraining; they are trained only in the downstream tasks.

The third box is a control: the same sample and the same backbone, pretrained with classification only. It tells us how much of the gain a conventional supervised pretraining would already give.

And Scratch is the same architecture with no pretraining at all. In everything that follows, the difference between Full and Scratch is what pretraining buys.

I will show three tests. One rule holds for all of them: we take a public dataset and a published benchmark, and I will always show two comparisons: against the same network without pretraining, and against the published result.
-->
