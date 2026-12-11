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
So far I have talked about the model. But a model is not yet a tool. To use EveNet for a new analysis today, you still need someone who knows how to prepare the data, which heads to switch on, how to fine-tune, and how to turn the output into a physics result. That expertise is the real barrier.

So with my collaborators we built EveAgent. The paper goes to arXiv this week. The physicist says what they want, in plain language, and does not have to say how.

I want to point out what makes this different from asking a general assistant to write analysis code. It stands on two things, drawn at the bottom.

The first is the foundation model. The agent does not invent a new network for each analysis. There is one pretrained representation of a collision, and the agent only decides how to use it: which heads to switch on, how to map the data onto its input, how to fine-tune. A search uses the classification head. A measurement with neutrinos uses assignment and generation. This is what makes the problem tractable for an agent, and it is why the foundation model had to come first.

The second is the physics wiki. It holds summaries of papers, descriptions of the tools, and reusable procedures, for example how to unfold a distribution, or the event selection of a published ATLAS analysis. So the agent does not start from zero each time: it works the way the experiments work, and what is learned in one analysis is kept for the next.

And the physicist stays in control. The agent first writes an analysis plan in plain language, and nothing runs until the physicist has revised and approved it. Then specialised agents carry it out, and they may not change the method. Finally an independent reviewer agent recomputes the result blind, with its own code, and reports whether every number can be traced to code that actually ran.

Two demonstrations. First, we asked it to reproduce the top-quark entanglement measurement I showed you. It chose the same heads we had chosen by hand and reached 3.29 percent, against our 3.33. Second, an analysis that did not exist: a search for a charged Higgs boson, where the agent did the whole chain, from generating the signal events, through a classifier at 22 mass points, to the expected exclusion limits.

Why do I show this to you? Many experiments now publish open data. With a pretrained model and an agent on top, a theorist can ask how sensitive the data are to their model, and get a real analysis, with the method written down and reviewed. It does not replace the experimentalist: these are simulation and open-data studies, and the physicist signs off every scientific choice. But it lowers the barrier a great deal.
-->
