---
layout: forum
class: fmp
part: 3
---

# Back to the checklist: all four points shown

::wide::

<FMChecklist proved big />

::message::

All four points shown, in simulation and in **real data**: from a collider network to a **foundation model**

<style>
:global(.fmp .wide) { flex:1; display:flex; flex-direction:column; justify-content:center; margin-top:0 !important; padding-top:0 !important; border-top:0 !important; }
</style>

<!--
Back to the checklist from the start of this part.

Broad data: 500 million simulated events from ten processes, with a generic detector.

Pretrained once, mostly without labels: the model hides parts of each event and recovers them, and then learns from simulation truth.

Adapted to many tasks with little data: a search with few signal events, 50 percent better than the same network from scratch; neutrino reconstruction, where with 1.5 percent of the data it is at 3.9 percent, against 5.6 from scratch; 

Generalises beyond its pretraining: a signal it never saw, from 1.4 to 4.1; and real data, 7.6 sigma in CMS open data against 1.5 from scratch.

So EveNet is not one more network for one analysis. It meets the definition of a foundation model, in simulation and in real data.
-->
