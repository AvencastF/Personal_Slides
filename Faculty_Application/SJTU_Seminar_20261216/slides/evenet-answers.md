---
layout: model
clicks: 2
---

# What <EveNetMark /> answers

::subtitle::

The two questions we started from

::stage::

<EveNetAnswers :step="$clicks" />

<!--
Back to the two questions.

The first came from the Higgs pair search: what can we learn once and reuse across analyses?

[click] One pretrained model was reused across very different analyses, and the gain was largest where data are scarce. Across the 121 mass points, the sensitivity is 50 percent above the same network without pretraining, with three times fewer training steps. And it carries over to real collision data: 7.6 sigma, where the same network without pretraining reaches only 1.5.

The second came from the neutrinos: what can we infer from incomplete observations?

[click] The model does not guess the invisible particles once; it samples them. That is precise enough to measure entanglement in top-quark pairs: 3.3 percent uncertainty against 5.3 in the published benchmark. And with 1.5 percent of the training events it is already at 3.9.

How to read this: the cleanest comparison is always with the same network without pretraining. The comparison with published results also contains the change of method.

To close the loop with where I started: the same approach is now being used in the ATLAS Higgs pair analysis I coordinate. Those results are not yet public.

Everything so far was a benchmark, with the answer known. The real test of a tool is a measurement that had not been done.
-->
