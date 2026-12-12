---
layout: listed
variant: stage
clicks: 2
---

# What these analyses were asking for

::subtitle::

Two limits I kept meeting, in the Higgs pair search and in quantum-state measurements

::wide::

<EveNetReveal :step="$clicks" />

<p class="payoff" :style="{ opacity: $clicks >= 2 ? 1 : 0 }">First how it works, then <strong>three tests</strong>: a search, real data, and entanglement</p>

<style>
.payoff { position:absolute; left:0; right:0; bottom:13px; margin:0; text-align:center; font-size:14px; color:var(--muted); transition:opacity .5s .4s; }
</style>

<!--
Two experiences, pointing to the same need.

The first, from the Higgs pair search, is typical of any large analysis. Every channel trains its own model, so a great deal of work is repeated, and some channels have too few simulated signal events to train a model well.

The second, from the quantum-state measurements. Part of every event is invisible, and recovering it is an under-constrained problem. If the estimate is poor, the quantum state we measure is blurred.

[click] So each leaves a question. What can we learn once and reuse across analyses? And what can we infer from incomplete observations? I became convinced that it would take a new kind of model, built to answer both.

[click] That model is EveNet: an event-level foundation model for collider physics, pretrained once on 500 million simulated collisions and then adapted to each task. I initiated and led the project, and it was published this year in Nature Machine Intelligence. I will first show briefly how it works, and then put it to three tests: a search for new particles, real collision data, and a measurement of entanglement.
-->
