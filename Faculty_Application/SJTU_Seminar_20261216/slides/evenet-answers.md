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
Let me come back to the two questions I started this part with.

The first came from the Higgs pair search: what can we learn once and reuse across analyses?

[click] The answer is that one pretrained model was reused across very different analyses, and the gain was largest exactly where data are scarce. Three pieces of evidence. Across the 121 mass points, with few examples at each, the sensitivity is 50 percent above the same network without pretraining, and above boosted trees and a tabular foundation model. It also gets there faster: about three times fewer training steps, which matters when the training is repeated 121 times. And it carries over to real collision data: 7.6 sigma, where the same network without pretraining finds nothing.

The second question came from the neutrinos: what can we infer from incomplete observations?

[click] Here the model does not guess the invisible particles once; it samples them. That turns out to be precise enough to measure quantum entanglement in top-quark pairs: 3.3 percent uncertainty against 5.3 in the published benchmark. And the two questions meet: with 1.5 percent of the training events, the pretrained model is already at 3.9 percent.

One remark on how to read all of this. In every test we took a public dataset and a published benchmark. The cleanest comparison is always with the same network without pretraining: that isolates what pretraining gives. The comparison with the published results also contains the change of method, and I have tried to say so each time.

And to close the loop with where I started: the same approach is now being used in the ATLAS Higgs pair analysis I coordinate. Those results are not yet public, so I cannot show them today.

Everything so far was a benchmark: public datasets, with the answer known. The real test of a tool is a measurement that had not been done. That is the next part.
-->
