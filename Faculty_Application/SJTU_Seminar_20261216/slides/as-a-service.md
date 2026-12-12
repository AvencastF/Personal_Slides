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
- **My role**: bringing it into ATLAS
  - I coordinate the Washington team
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
One more piece, the least visible one: how does a model reach the people who want to use it?

A foundation model needs GPUs. But the software of an experiment, and the analysis jobs of most physicists, run on ordinary CPU nodes. If every user needs their own GPU and their own copy of the model, it stays in the hands of a few specialists.

The answer is inference as a service. The software stays where it is. When it needs a heavy computation, it sends a request over the network to a few GPU servers, which share the GPUs among many clients and send the results back.

This is being tested in ATLAS now, and I should be precise: the first application is not a foundation model. It is track finding on GPUs, for the High-Luminosity LHC. In the tests shown this year, sharing one GPU among many clients gave two to four times the throughput, and the service itself costs about 40 milliseconds per event.

I have recently joined this effort, and I coordinate the University of Washington team.

My reason is the last line. The same route can carry a foundation model. That is not done yet: it is the goal. It is how I see a model like EveNet deployed: once, on a server, and run by any analysis and any agent.
-->
