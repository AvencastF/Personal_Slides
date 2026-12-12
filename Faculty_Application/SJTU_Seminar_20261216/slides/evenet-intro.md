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
Two experiences, one need. From the Higgs pair search: every channel trains its own model, and some have too few simulated events. From the quantum-state measurements: part of every event is invisible, and recovering it is under-constrained.

[click] So two questions. What can we learn once and reuse across analyses? What can we infer from incomplete observations?

[click] The answer is EveNet: an event-level foundation model for collider physics, pretrained once on 500 million simulated collisions and adapted to each task. I initiated and led the project; it was published this year in Nature Machine Intelligence. First how it works, then three tests.
-->
