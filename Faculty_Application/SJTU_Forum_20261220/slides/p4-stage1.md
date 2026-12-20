---
layout: forum
class: p4s1
part: 4
clicks: 3
---

# Stage 1, next 3 to 5 years: a shared model, used as a tool

::left::

<TransferTable :step="$clicks" />

<p class="evd"><b>First evidence</b> (collaborators): a collider-pretrained model transferred to cosmology <a href="https://doi.org/10.1103/85gr-9vw6">PRX Intell. 2026</a> and neutrinos <a href="https://arxiv.org/abs/2604.12364">arXiv:2604.12364</a></p>

::wide::

<div class="two">
<div>
<p class="h">Called by people and by AI agents <MyPaper inline label="My preprint" j="arXiv:2612.19233" r="co-author" href="https://arxiv.org/abs/2612.19233" /></p>
<p>EveAgent: a language-model agent adapts EveNet and runs an analysis; the physicist approves the plan. It reproduced our entanglement result: 3.29%, against 3.33% by hand</p>
</div>
<div class="lim">
<p class="h">The limit of a tool</p>
<p>The language model sends a request and reads back a number. It never sees the physics in between, so it cannot check it or reason with it</p>
</div>
</div>

::message::

A tool makes the model **useful**, but not the language model **understand physics**

<style>
:global(.p4s1 .body) { padding-top:10px !important; }
:global(.p4s1 .tt .r) { padding:6px 0 !important; font-size:13.5px !important; }
:global(.p4s1 .wide) { margin-top:6px !important; }
.two { display:grid; grid-template-columns:1.15fr 1fr; gap:28px; }
.two p { margin:0; font-size:13.5px; line-height:1.35; color:var(--ink); }
.two .h { margin-bottom:3px; font-size:15.5px; font-weight:700; color:var(--sjtu); }
.evd { margin:8px 0 0; font-size:13.5px; color:var(--ink); }
.evd b { color:var(--sjtu); }
.evd a { color:var(--muted); font-size:12.5px; }
.lim { padding:6px 12px; border-left:3px solid var(--muted); background:color-mix(in srgb, var(--muted) 8%, transparent); }
.lim .h { color:var(--ink) !important; }
</style>

<!--
Stage 1 is the next three to five years: one collider-pretrained model, shared across high-energy physics experiments and used as a tool.

At colliders it has already transferred: from fast simulation to real LHC data, and to real LEP data.

[click] A neutrino experiment, such as TRIDENT or JUNO, records light on an array of sensors. The hidden quantity is the energy and direction of the neutrino.

[click] A rare-event search, such as PandaX, has a handful of small signals. That means very few examples, which is where pretraining helped most.

[click] A sky survey sees the shapes and positions of galaxies. The matter in between and the parameters of the Universe are hidden.

There is first evidence that such steps can work. Close collaborators built a collider-pretrained model and fine-tuned it to cosmology and to neutrino interactions. That is their model and their result, not mine.

For each experiment the test is the same as in Part 3: the pretrained model against the same model from scratch, with little data. A negative answer is also worth having.

This model is called by people, and by AI agents. With collaborators we built EveAgent, a preprint from this month. The agent adapts EveNet and runs an analysis, and the physicist approves the plan. It reproduced our entanglement result: 3.29 percent, against 3.33 by hand.

But a tool has a limit. The language model sends a request and reads back a number. It never sees the physics in between, so it cannot check it or reason with it. That is the reason for Stage 2.
-->
