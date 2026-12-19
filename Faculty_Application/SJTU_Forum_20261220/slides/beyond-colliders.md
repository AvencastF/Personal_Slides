---
layout: model
clicks: 4
---

# AI for physics: does collider pretraining transfer?

::stage::

<TransferTable :step="$clicks" />

<div class="below">

- **Shown so far**: fast simulation → LHC data → LEP data, always a list of reconstructed particles
- **Evidence from collaborators**, with a jet-level model: collider → cosmology <a href="https://doi.org/10.1103/85gr-9vw6">PRX Intelligence (2026)</a>, and collider → neutrino interactions <a href="https://arxiv.org/abs/2604.12364">arXiv:2604.12364</a>
- <span class="mywork"><strong class="mywork">My related work</strong>: co-organiser of the FAIR Universe uncertainty challenges</span>: HiggsML <MyPaper inline j="NeurIPS 2025" /> and weak lensing <MyPaper inline label="My preprint" j="arXiv:2604.14451" href="https://arxiv.org/abs/2604.14451" />

</div>

<div class="fmsg"><strong>The test</strong>: pretrained EveNet against training from scratch, as the new training sample shrinks</div>

<style>
.below { margin-top:10px; }
.below ul > li { font-size:15px !important; margin-bottom:5px !important; }
.below ul > li::before { width:6px !important; height:6px !important; border-radius:50%; top:.5em !important; }
</style>

<!--
So what has been shown, and what has not? The model was pretrained on simulation, it worked on real LHC data, and it carried a measurement at a different collider. But in all of these the data are of the same kind: a list of particles. The title of my talk says physics, not colliders, and that step is not yet shown.

The question is general. At a collider we observe particles, and the neutrinos are hidden.

[click] A neutrino experiment records light on large arrays of sensors. What is hidden is the energy and direction of the neutrino.

[click] A rare-event search has a quiet detector and a handful of signals: very few examples to train on, exactly where pretraining helped most.

[click] A sky survey is the largest step: we see shapes and positions of galaxies, and the matter in between is hidden. I already work with this field, as co-organiser of the weak-lensing uncertainty challenge.

[click] There is first evidence that the step can be made. A foundation model trained on collider jets, built by close collaborators, has been fine-tuned to cosmology and to neutrino interactions. That is a different model, and those are their results, not mine.

What I want to add is a model of whole events that infers what is hidden, tested with the same control you saw today: pretrained against from scratch, as the training sample in the new experiment shrinks. I do not know the answer, and an honest negative result would also be worth having. How I plan to do this is the last part of the talk.
-->
