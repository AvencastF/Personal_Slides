---
layout: model
clicks: 3
---

# Test 3 · Entanglement

::subtitle::

Two neutrinos in top-quark pairs · <LaTeX formula="t\bar t\to b\ell^+\nu\;\bar b\ell^-\bar\nu" /> · benchmark of <a href="https://doi.org/10.1140/epjc/s10052-022-10245-9" style="font-style:italic;color:var(--blue);border-bottom:1px solid color-mix(in srgb, var(--blue) 45%, transparent);text-decoration:none">Eur. Phys. J. C 82 (2022) 285</a>: only the reconstruction is ours

::stage::

<div class="qepage">
<NeutrinoInference :step="$clicks" />
<QePrecision />
</div>

<div class="stats qe">
<div><b>3.33%</b><span>uncertainty on <LaTeX formula="\Delta" />: <em>5.26%</em> published, 3.44% without pretraining</span></div>
<div><b>3.88%</b><span>with only <em>1.5%</em> of the training events: 5.58% without pretraining</span></div>
<div><b>5×</b><span>more stable under detector calibration shifts</span></div>
</div>

<style>
.qepage { display:grid; grid-template-columns:1fr 330px; gap:26px; align-items:center; }
.stats { display:grid; grid-template-columns:1fr 1.35fr .9fr; gap:26px; margin-top:13px; padding-top:12px; border-top:1.5px solid var(--model-fg); }
.stats.qe { grid-template-columns:1.15fr 1.15fr .8fr; margin-top:8px; padding-top:10px; }
.stats div { display:flex; align-items:center; gap:12px; }
.stats b { font-size:38px; line-height:1; font-weight:700; letter-spacing:-.04em; color:var(--task-cls); white-space:nowrap; }
.stats.qe b { font-size:34px; }
.stats span { font-size:14.5px; line-height:1.28; color:var(--model-fg); }
</style>

<!--
The third test is about the invisible particles.

In top-quark pair events where both tops decay to a lepton, two neutrinos escape. On the left is one such event: two leptons, two jets from b quarks, and the missing momentum, which is all we know about the two neutrinos together. The spin of each top is read from the direction of its lepton in the top rest frame, and to reach that frame we need the neutrinos.

The spin correlations are combined into one number, Delta. If Delta is greater than zero, the pair is entangled. ATLAS and CMS have both observed this.

[click] First the assignment head decides which jet and which lepton belong to the same top quark.

[click] Then the generative head samples the momenta of the two neutrinos, given everything observed: many consistent answers, not one.

[click] With the event completed, we rebuild both top quarks and read the spin correlations. The dataset and the evaluation are those of a published benchmark; we replace the reconstruction. So the question I raised earlier, whether the spin correlations survive the inference, is tested directly: we evaluate the precision on Delta itself.

The pretrained model reaches a relative precision of 3.3 percent, against 5.3 for the published method. That comparison contains the whole change of approach, not pretraining alone.

The effect of pretraining is in the curves. With plenty of training data all three versions converge: 3.44 without pretraining, 3.33 with. With 1.5 percent of the data, the pretrained model is already at 3.9 percent, while training from scratch gives 5.6. Note the grey curve, the model with self-supervised pretraining only: here it does not help. The gain comes from the supervised stage, where the model was taught neutrino inference. So what pretraining gives depends on the task. The pretrained model is also about five times more stable under shifts of the detector calibration.

This is simulation with a fast detector model: a benchmark, not a measurement.
-->
