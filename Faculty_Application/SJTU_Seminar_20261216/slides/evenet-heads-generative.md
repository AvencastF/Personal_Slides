---
layout: model
clicks: 2
transition: fade
---

# Two heads that generate

<MyPaper j="Nat. Mach. Intell. 8 (2026) 1682" r="project lead" href="https://doi.org/10.1038/s42256-026-01322-9" />

::subtitle::

Diffusion decoders: a distribution of answers, not a single one

::stage::

<EveNetHeads mode="generative" :step="$clicks" />

<!--
The generative heads answer the second question.

[click] Self-supervised generation: we hide part of an event with noise and train the model to recover it. No labels are needed, so we can pretrain on very large samples.

[click] Supervised generation is for the invisible particles. We start from noise in place of, say, two neutrinos, and the model denoises them, conditioned on everything observed.

Recall the problem: one observation, many consistent answers. This head does not return one guess. Each sample is one consistent answer, and many samples give a distribution. It is learned, so it has to be tested.
-->
