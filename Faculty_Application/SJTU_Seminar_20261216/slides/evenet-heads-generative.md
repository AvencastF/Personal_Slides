---
layout: model
clicks: 2
transition: fade
---

# Two heads that generate

::subtitle::

Diffusion decoders: a distribution of answers, not a single one

::stage::

<EveNetHeads mode="generative" :step="$clicks" />

<!--
The two generative heads are the mechanism behind the second question.

[click] Self-supervised generation. We hide part of an event by adding noise, and train the model to recover it. The target is the input itself, so no labels are needed, and that lets us pretrain on very large samples.

[click] Supervised generation is the one for invisible particles. We start from noise in place of the particles we could not see, for example two neutrinos, and the model denoises them, conditioned on everything observed. The targets come from simulation truth, in training only.

Recall the problem: one observation, many consistent answers. This head does not return one best guess. Each sample is one answer consistent with the observation, and many samples give a distribution. It is a learned distribution, so it has to be tested, and I will show that.
-->
