---
layout: model
clicks: 1
---

# Four tests of one pretrained <EveNetMark />

::subtitle::

Public datasets and published methods: we change <strong>only the model</strong>

::stage::

<TestsOverview :step="$clicks" />

<!--
We tested the pretrained model on four tasks. They were chosen to ask different things of it.

One point about how the tests are built. We did not design our own benchmarks and then report that we win. In each case we took a public dataset and a published method, kept the procedure, and replaced only the model. The references are at the bottom of each card. That isolates, as far as we can, what the model itself contributes.

The first is an exotic Higgs decay, a signal that does not appear anywhere in the pretraining sample. The second is a search for a heavy particle at 121 different mass hypotheses, with few signal events at each and with full detector simulation. Both speak to the first question: can we learn once and reuse? The third uses real collision data from CMS: the model was pretrained on simulation only. The fourth is a precision measurement of spin correlations in top-quark pairs, where two neutrinos are invisible. That is the second question, and I will call it the quantum entanglement test.

[click] Here are the headline comparisons, in each case the fully pretrained model against the reference. In each card the grey bars are the published reference and the same network without pretraining, and the blue bar is the pretrained model. In the exotic Higgs search the sensitivity goes from 1.4 to 4.1. Across the mass grid the bars show the average gain of the pretrained model: 10 percent over TabPFN, 20 percent over boosted trees, and 50 percent over the same network without pretraining. In CMS data the known Upsilon resonance is recovered with a local significance of 7.6 sigma, against 6.4 in the published analysis. And the precision on the top-quark observable improves from 5.3 to 3.3 percent.

I will go through three of these in turn. One remark on the first: with only 5 percent of the training data, the pretrained model already exceeds what the baselines reach with thirty times more.
-->
