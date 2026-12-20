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
Here is my research in one picture.

In the middle is the Standard Model. Every experiment tests it, and it still leaves open questions: why there is more matter than antimatter, what breaks the electroweak symmetry, what dark matter is, why neutrinos have mass.

[click] I work on two parts of it. On the left, the Higgs potential, the term V of phi. Its shape is probed by producing two Higgs bosons, through the triple-Higgs vertex. It bears on the matter-antimatter question and on electroweak symmetry breaking. Here the bb-tau-tau analysis, where I coordinate the machine learning, has 2.6 sigma observed with 1.2 expected: the highest for Higgs pairs to date. I also lead the multilepton search.

On the right, the coupling of the Z boson to leptons, which fixes the spin state of the two taus from a Z decay: their spins are entangled. We proposed measuring this quantum state, and we are now measuring it in LEP data. The difficulty: every tau decay hides a neutrino.

[click] Those two physics problems are what led me to the method on top. In Higgs searches the signal is rare and the background large, so we built machine-learning classifiers: a new model for every analysis. And in the spin measurement, the invisible neutrinos must be inferred. Both pointed to the same answer: a model pretrained once and adapted to many tasks. That is EveNet.

[click] And this is where it leads. The Standard Model does not explain dark matter or neutrino mass, so the next step takes the same pretrained model beyond colliders, to neutrinos, dark matter and cosmology. In the long term, a world model for physics: a language model with the physics built in. I will come back to this plan at the end.
-->
