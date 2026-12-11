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
The two generative heads are diffusion decoders. They are the mechanism behind the second question.

[click] Self-supervised generation. We hide part of an event by adding noise to some of its measured features, and train the model to recover them. The target is the input itself, so no labels are needed. That is what lets us pretrain on very large samples.

[click] Supervised generation. This is the one that addresses the invisible particles. We start from noise in place of the particles we could not see, for example two neutrinos, and the model denoises them, conditioned on all the observed particles and on the missing momentum. The targets come from simulation truth, and they are used only in training.

Recall the under-constrained problem: one observation, many consistent answers. This model does not return one best guess. Each time we sample, it returns one answer that is consistent with the observation, and many samples give a distribution. It is a learned distribution, so it has to be tested: later I will show whether the spin correlations survive when we use these samples.
-->
