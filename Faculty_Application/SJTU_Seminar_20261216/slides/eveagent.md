---
layout: model
---

# EveAgent: an interface to the foundation model

<MyPaper label="My preprint" j="arXiv:2612.19233" r="co-author · December 2026" href="https://arxiv.org/abs/2612.19233" />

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
  - top-quark entanglement; and a new Higgs search
- **For theory**: test your model on open data
  - without building the analysis yourself

</div>
<AgentLoop />
</div>

<!--
A model is not yet a tool. To use EveNet you still need someone who knows how to prepare the data, fine-tune, and turn the output into a physics result.

So with my collaborators we built EveAgent; the preprint is from this month. The physicist says what they want in plain language.

It stands on two things. The foundation model: the agent does not invent a network for each analysis, it decides how to use one pretrained representation. And a physics wiki of papers, tools and procedures, so that what one analysis learns is kept.

The physicist stays in control: nothing runs until the analysis plan is approved, and an independent reviewer agent recomputes the result blind.

Two demonstrations. It reproduced the top-quark entanglement measurement: 3.29 percent, against our 3.33 by hand. And it carried out a new search, for a charged Higgs boson, from signal generation to expected limits.

With open data, a pretrained model and an agent, a theorist can ask how sensitive the data are to their model.
-->
