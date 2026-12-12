---
layout: model
---

# Backup · How the CHSH significance is obtained

::subtitle::

Maximising over the measurement axes biases the value upwards: the significance must account for it

::stage::

<div class="tiles">
<div><b>5.1σ</b><span><strong>Fixed axes</strong>, chosen in advance<br>no maximisation</span></div>
<div class="hi"><b>5.2σ</b><span><strong>Optimal axes</strong>, observed<br>from pseudo-experiments</span></div>
<div><b>4.5σ</b><span><strong>Optimal axes</strong>, expected<br>from pseudo-experiments</span></div>
</div>

<div class="roomy" style="margin-top:16px">

- **Null hypothesis**: a state with CHSH value exactly 2
- **5×10⁷ pseudo-experiments**, each analysed exactly like the data
  - the same fit, the same maximisation, systematic uncertainties included
  - *5* of them reach the observed 2.64
- **Both readings agree**: with fixed axes too, at more than 5σ
  - mean of two fixed-axis expressions; a single one gives 4.1σ
- **What is claimed**: the state is Bell-nonlocal; not a test of local realism

</div>

<style>
.tiles { display:grid; grid-template-columns:repeat(3,minmax(0,1fr)); gap:18px; }
.tiles > div { padding:10px 16px; border:1px solid var(--model-line); border-radius:8px; display:flex; align-items:center; gap:14px; }
.tiles b { font-size:34px; font-weight:700; color:var(--model-muted); font-variant-numeric:tabular-nums; }
.tiles .hi { border:1.5px solid var(--task-cls); } .tiles .hi b { color:var(--task-cls); }
.tiles span { font-size:13px; line-height:1.35; color:var(--model-fg); }
</style>

<!--
The optimal CHSH value is a maximum over the choice of measurement axes. A maximum of a noisy quantity is biased upwards, so one cannot divide the excess by the uncertainty and call it a significance.

Instead we generate pseudo-experiments under the hypothesis that the true value is exactly 2, and we analyse each one exactly as the data: the same fit, the same maximisation, with the systematic uncertainties included. Out of fifty million, five reach the value we observe. That is 5.2 sigma. The expected significance from the same procedure is about 4.5.

If we do not maximise at all, and fix the axes in advance, the same data give 5.1 sigma for the mean of the two fixed-axis expressions, and 4.1 for a single one. So the conclusion does not depend on the maximisation.

And again: this is a statement about the quantum state, not a test of local realism.
-->
