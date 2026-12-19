---
layout: model
---

# EveAgent: an interface to the foundation model

<MyPaper label="My preprint" j="arXiv:2612.19233" r="co-author" href="https://arxiv.org/abs/2612.19233" />

::subtitle::

Built on <EveNetMark />: the agent plans, runs and checks an analysis, and the physicist decides

::stage::

<div class="cols" style="--cols: 1fr 1.16fr; gap: 24px">
<div>

- **Built on a foundation model**
  - no new network per analysis: it *adapts* EveNet
- **A physics wiki**: papers, tools, procedures
  - it knows how an experiment's analysis is done
- **The physicist decides**
  - approves a written plan; a blind review follows
- **It works**: 3.29%, against 3.33% by hand
  - top-quark entanglement, reproduced; stable over repeated runs
- **A new analysis**: a charged Higgs search
  - from signal generation to expected limits
- **For theory**: from a model to expected limits

</div>
<AgentLoop />
</div>

<!--
A model is not yet a tool. To use EveNet you still need someone who knows how to prepare the data, fine-tune, and turn the output into a physics result.

So with my collaborators we built EveAgent; the preprint is from this month. The physicist says what they want in plain language.

It stands on two things. The foundation model: the agent does not invent a network for each analysis, it decides how to use one pretrained representation. And a physics wiki of papers, tools and procedures, so that what one analysis learns is kept.

The physicist stays in control: nothing runs until the analysis plan is approved, and an independent reviewer agent recomputes the result blind.

Two demonstrations. It reproduced the top-quark entanglement measurement: 3.29 percent, against our 3.33 by hand, and repeated runs agree. And it carried out a new analysis, a search for a charged Higgs boson modelled on an ATLAS search, from signal generation to expected limits.

That second one is the point for theory: starting from a model, the agent generates the signal and returns expected limits. With open data, the same route leads to a real analysis.
-->
