---
layout: forum
class: bigp
part: 2
clicks: 3
---

# My research at a glance

::left::

<BigPicture :step="$clicks" />

::message::

Two physics problems led me to **EveNet**; next, the same model goes **beyond colliders**

<style>
:global(.bigp .body) { padding-top:12px !important; }
</style>

<!--
Part 2 is my physics research. I start with one picture.

In the middle is the Standard Model. It is confirmed so far, and it is still incomplete.

[click] I work on two parts of it. On the left is the Higgs potential, the term V of phi. We probe its shape by producing two Higgs bosons at once. The shape bears on the matter-antimatter question and on the electroweak phase transition. Here the b b tau tau analysis, where I coordinate the machine learning, has 2.6 sigma observed with 1.2 expected: the highest for Higgs pairs to date.

On the right is the coupling of the Z boson to leptons. It fixes the spin state of the two taus from a Z decay, and their spins are entangled. We proposed to measure this quantum state, and we are now measuring it in LEP data.

[click] These two physics problems led me to the method on top. In Higgs searches the signal is rare and the background is large, so we train machine-learning classifiers: a new model for every analysis. In the spin measurement, every tau decay hides a neutrino, and the neutrinos must be inferred. Both pointed to the same answer: a model pretrained once and adapted to many tasks. That is EveNet.

[click] And this is where it leads. The Standard Model does not explain dark matter or neutrino mass. So the next step takes the same pretrained model beyond colliders: to neutrinos, dark matter and cosmology. The long-term goal is a world model for physics, with the physics inside a language model. I will come back to this plan at the end. Now the first topic: Higgs boson pairs.
-->
