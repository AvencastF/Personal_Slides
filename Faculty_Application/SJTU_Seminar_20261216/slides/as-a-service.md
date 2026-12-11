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
There is one more piece, and it is the least visible one: how does a model actually reach the people who want to use it?

A foundation model is large, and it needs GPUs. But the software of an experiment, and the analysis jobs of most physicists, run on ordinary CPU nodes. If every user needs their own GPU and their own copy of the model, the model will stay in the hands of a few specialists.

The answer is called inference as a service. The software stays where it is. When it needs a heavy computation, it sends a request over the network to a small number of GPU servers, which queue the requests, share the GPUs among them, and send the results back. The user needs no GPU and no copy of the model.

This is being tested in ATLAS now, and I should be precise about what is tested. The first application is not a foundation model. It is track finding on GPUs, for the trigger of the High-Luminosity LHC, where each event will contain about 200 overlapping collisions. In the tests shown this year, sharing one GPU among many clients gave between two and four times the throughput, and the service itself costs about 40 milliseconds per event, which is small compared with the computation.

I have recently joined this effort, and I coordinate the University of Washington team working on it.

My reason for being there is the last line. The same route can carry a foundation model. That is not done yet: it is the goal. But it is how I see a model like EveNet being deployed: once, on a server, and run by any analysis and any agent in a collaboration. So I want to work at both ends: the physics, and the infrastructure that brings the model to the physicist.
-->
