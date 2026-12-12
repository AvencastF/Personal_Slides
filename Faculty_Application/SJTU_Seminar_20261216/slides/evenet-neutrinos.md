---
layout: model
clicks: 3
---

# Test 3 · Entanglement

<MyPaper j="Nat. Mach. Intell. 8 (2026) 1682" r="project lead" href="https://doi.org/10.1038/s42256-026-01322-9" />

::subtitle::

Simulation · two neutrinos in top-quark pairs · <LaTeX formula="t\bar t\to b\ell^+\nu\;\bar b\ell^-\bar\nu" /> · benchmark of <a href="https://doi.org/10.1140/epjc/s10052-022-10245-9" style="font-style:italic;color:var(--blue);border-bottom:1px solid color-mix(in srgb, var(--blue) 45%, transparent);text-decoration:none">Eur. Phys. J. C 82 (2022) 285</a>: only the reconstruction is ours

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
The third test is about the invisible particles, in simulation.

In top-quark pair events where both tops decay to a lepton, two neutrinos escape, and we need them to read the top spins. The spin correlations give one number, Delta; if it is greater than zero, the pair is entangled.

[click] The assignment head decides which jet and lepton belong to the same top.

[click] The generative head samples the two neutrino momenta, given everything observed.

[click] With the event completed, we rebuild both tops and read the spin correlations. The data and the evaluation are those of a published benchmark; only the reconstruction is ours.

The pretrained model reaches a precision of 3.3 percent, against 5.3 for the published method. With 1.5 percent of the training data it is already at 3.9, while training from scratch gives 5.6. The grey curve, self-supervised pretraining only, does not help here: the gain comes from the supervised stage, where the model was taught neutrino inference.
-->
