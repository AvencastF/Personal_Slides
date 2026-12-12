---
layout: model
---

# EveAgent: a physicist's interface to the foundation model

::subtitle::

Built on <EveNetMark />: the agent plans, runs and checks an analysis, and the physicist decides · preprint, December 2026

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
So far I have talked about the model. But a model is not yet a tool. To use EveNet for a new analysis you still need someone who knows how to prepare the data, which heads to switch on, how to fine-tune, and how to turn the output into a physics result. That expertise is the real barrier.

So with my collaborators we built EveAgent; the preprint is from this month. The physicist says what they want, in plain language, and does not have to say how.

It stands on two things, drawn at the bottom. The first is the foundation model. The agent does not invent a new network for each analysis: there is one pretrained representation of a collision, and the agent only decides how to use it. That is what makes the problem tractable for an agent, and it is why the foundation model had to come first. The second is the physics wiki: summaries of papers, descriptions of tools, and reusable procedures. So the agent works the way the experiments work, and what is learned in one analysis is kept for the next.

And the physicist stays in control. The agent first writes an analysis plan, and nothing runs until the physicist has approved it. At the end an independent reviewer agent recomputes the result blind.

Two demonstrations. We asked it to reproduce the top-quark entanglement measurement I showed you: it reached 3.29 percent, against our 3.33 by hand. And it carried out a search that did not exist, for a charged Higgs boson, from generating the signal to the expected limits.

Why show this here? Many experiments now publish open data. With a pretrained model and an agent on top, a theorist can ask how sensitive the data are to their model, and get a real analysis, with the method written down and reviewed.
-->
