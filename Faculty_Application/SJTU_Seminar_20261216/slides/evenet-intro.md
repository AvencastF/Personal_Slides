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
Let me put the two experiences side by side, because they point to the same need.

The first comes from the Higgs pair search, and it is typical of any large analysis. There are many channels, and every channel trains its own machine-learning model, so a great deal of work is repeated. Some of those channels also have too few simulated signal events to train a model well. Together, these two things limit the sensitivity of the whole search.

The second comes from the quantum-state measurements. Part of every event is invisible. Neutrinos escape, and recovering them is an under-constrained problem: it cannot be solved from the visible particles alone. If the estimate is poor, the quantum state we measure is blurred.

[click] So each experience leaves a question. From the first: what can we learn once and reuse across analyses? From the second: what can we infer from incomplete observations? I became convinced that pushing measurements and searches further would take a new kind of model, one built to answer both.

[click] That model is EveNet: an event-level foundation model for collider physics. It is pretrained once, on 500 million simulated collisions, and then adapted to each task. I initiated and led the project, and it was published this year in Nature Machine Intelligence. The rest of this talk is about what it learns, and whether it answers these two questions. I will first show briefly how it works, and then put it to three tests: a search for new particles, real collision data, and a measurement of entanglement.
-->
