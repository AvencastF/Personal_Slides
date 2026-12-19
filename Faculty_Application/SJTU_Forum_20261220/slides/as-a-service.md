---
layout: model
---

# Inference as a service: from a model to a deployed model

::subtitle::

How a foundation model can reach everyone who wants to run it

::stage::

<div class="cols" style="--cols: 1fr 1.12fr; gap: 26px">
<div>

- **The gap**: large models need GPUs
  - most physics software runs on CPUs
- **As a service**: nodes *ask*, a few GPUs *answer*
  - no GPU, and no model copy, on the user's side
- **Today**: tested in ATLAS on track finding
  - one shared GPU: 2 to 4× the throughput
  - cost of the service: about 40 ms per event
- <strong class="mywork">My role: bringing it into ATLAS</strong>
  - <span class="mywork">I coordinate the Washington team</span>
- **The goal**: foundation models as a service
  - deployed once, run by anyone

</div>
<div>
<ServiceScene />
<p class="src">Numbers: ATLAS Collaboration, Fast Machine Learning conference, September 2026</p>
</div>
</div>

<style>
.src { margin:10px 0 0; font-size:10.5px; color:var(--model-muted); text-align:center; }
</style>

<!--
One more piece: how does a model reach the people who want to run it?

A foundation model needs GPUs, but most physics software runs on CPU nodes. With inference as a service the software stays where it is, and sends its heavy computations to a few shared GPU servers.

This is being tested in ATLAS now. To be precise, the first application is not a foundation model: it is track finding for the High-Luminosity LHC. Sharing one GPU gave two to four times the throughput, at a cost of about 40 milliseconds per event.

I coordinate the University of Washington team in this effort. My reason is the last line: the same route can carry a foundation model, deployed once and run by any analysis and any agent. That is the goal, not yet done.
-->
