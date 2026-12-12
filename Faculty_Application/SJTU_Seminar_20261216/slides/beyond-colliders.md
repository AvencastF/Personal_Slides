---
layout: model
clicks: 4
---

# AI4Physics: does collider pretraining transfer?

::subtitle::

Every experiment sees part of an event and must infer the rest. Is what the model learned at colliders of use there?

::stage::

<TransferTable :step="$clicks" />

<div class="proto" :style="{ opacity: $clicks >= 4 ? 1 : .1 }">
<p class="lead">First evidence that it can work</p>
<p class="ev"><em>Collider → cosmology</em> <a href="https://doi.org/10.1103/85gr-9vw6">PRX Intelligence (2026)</a> <span>·</span> <em>collider → neutrino interactions</em> <a href="https://arxiv.org/abs/2604.12364">arXiv:2604.12364</a> <span>·</span> <em>collider → molecules</em> <a href="https://arxiv.org/abs/2601.10791">arXiv:2601.10791</a></p>
<p class="mine"><strong class="mywork">My work on uncertainty-aware AI</strong> · co-organiser · Higgs <MyPaper inline j="NeurIPS 2025" /> · weak lensing <MyPaper inline j="arXiv:2604.14451" href="https://arxiv.org/abs/2604.14451" /></p>
<p class="ours"><strong class="mywork">What I want to add</strong>: an event-level model that <em>infers what is hidden</em>, tested against the same model trained from scratch, as the new training sample shrinks</p>
</div>

<style>
.proto { margin-top:14px; transition:opacity .5s; }
.proto p { margin:0; }
.proto .lead { margin:0 0 4px; font-size:11px; font-weight:650; letter-spacing:.06em; text-transform:uppercase; color:var(--model-muted); }
.proto .ev { font-size:14px; color:var(--model-fg); }
.proto .ev em { font-style:normal; font-weight:600; color:var(--model-fg); }
.proto .ev a { font-size:13px; }
.proto .ev span { margin:0 6px; color:var(--model-muted); }
.proto .mine { margin:8px 0 0; font-size:15px; color:var(--model-fg); }
.proto .ours { margin-top:10px; padding-top:10px; border-top:1px solid var(--model-line); font-size:15.5px; line-height:1.4; color:var(--model-fg); }
</style>

<!--
This is what I mean by AI for physics, and not only AI for colliders. Look at what has already transferred. The model was pretrained on fast simulation, then worked on real LHC data, and then on real LEP data. How far does this go?

At a collider we observe particles in a detector, and what is hidden is the neutrinos and the history of the event.

[click] Take a neutrino experiment, for example TRIDENT, the neutrino telescope planned from here, or JUNO. Both record light on large arrays of sensors, in space and time. What is hidden is the energy and the direction of the neutrino: again something to infer that was never seen.

[click] A rare-event search, for example PandaX, the dark-matter experiment led from here, has a large, quiet detector and a handful of small signals. Very few examples to train on: exactly where pretraining helped most.

[click] A sky survey is the largest step. The observations are shapes and positions of galaxies; what is hidden is the matter in between, and the parameters of the Universe. This is a field I already work with: I co-organised the weak-lensing uncertainty challenge at NeurIPS 2025.

[click] Is this reasonable? There is first evidence. A foundation model trained on collider jets, built by close collaborators of ours, has been fine-tuned to cosmological simulations, to neutrino interactions, and even to molecular dynamics.

What I want to add is a model of whole events, which can infer what is hidden, not only classify what is seen. And I want to test it in a controlled way: the same architecture, pretrained against from scratch, as the training sample in the new domain shrinks. I do not know the answer, and an honest negative result would also be worth having.
-->
