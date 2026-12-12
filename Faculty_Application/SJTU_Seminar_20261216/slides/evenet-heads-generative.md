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
The two generative heads are the mechanism behind the second question.

[click] Self-supervised generation. We hide part of an event by adding noise, and train the model to recover it. The target is the input itself, so no labels are needed, and that lets us pretrain on very large samples.

[click] Supervised generation is the one for invisible particles. We start from noise in place of the particles we could not see, for example two neutrinos, and the model denoises them, conditioned on everything observed. The targets come from simulation truth, in training only.

Recall the problem: one observation, many consistent answers. This head does not return one best guess. Each sample is one consistent answer, and many samples give a distribution. It is learned, so it has to be tested, and I will show that.
-->
