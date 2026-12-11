---
layout: model
---

# Backup · Where the precision comes from

::subtitle::

Uncertainty on <LaTeX formula="C_{TT}" /> · rows 2 to 5: same events, expected, statistical only

::stage::

<div class="ladder">
<div class="lr old"><span class="nm"><b>DELPHI 1997, published</b><i>total uncertainty</i></span><span class="bar"><s style="width:100.0%"></s></span><span class="v">0.23</span></div>
<div class="lr "><span class="nm"><b>Same events, 1990s-style reconstruction</b><i>no neutrinos, simple spin analyser</i></span><span class="bar"><s style="width:59.6%"></s></span><span class="v">0.137</span></div>
<div class="lr "><span class="nm"><b>+ optimal spin analyser</b><i>still no neutrinos</i></span><span class="bar"><s style="width:30.9%"></s></span><span class="v">0.071</span></div>
<div class="lr eve"><span class="nm"><b>+ neutrinos sampled by EveNet</b><i>one sample per event</i></span><span class="bar"><s style="width:24.3%"></s></span><span class="v">0.056</span></div>
<div class="lr eve"><span class="nm"><b>+ 16 samples per event</b><i>the analysis as performed</i></span><span class="bar"><s style="width:20.4%"></s></span><span class="v">0.047</span></div>
</div>

<div class="roomy" style="margin-top:10px">

- **The model**: 0.071 → 0.047, a factor 1.5 in precision, 2.2 in information
  - a better tau direction, and many neutrino samples per event
- **The spin analyser**: the largest single step, and not machine learning
- **0.23 → 0.137**: selection and classification, not separated here
- **Observed**, with systematic uncertainties: 0.050

</div>

<style>
.ladder { display:grid; gap:4px; }
.lr .nm { line-height:1.25; }
.lr { display:grid; grid-template-columns:330px minmax(0,1fr) 60px; gap:14px; align-items:center; font-size:14px; color:var(--model-fg); }
.lr .nm b { font-weight:600; } .lr .nm i { display:block; font-style:normal; font-size:11.5px; color:var(--model-muted); }
.lr .bar { height:10px; } .lr .bar s { display:block; height:100%; border-radius:2px; background:var(--model-muted); opacity:.55; }
.lr.eve .bar s { background:var(--task-cls); opacity:1; } .lr.old .bar s { opacity:.3; }
.lr .v { font-size:17px; font-weight:700; font-variant-numeric:tabular-nums; text-align:right; }
.lr.eve .v { color:var(--task-cls); }
</style>

<!--
This answers the question of how much of the gain is the model.

We took the same selected events and analysed them in four ways. First, the way closest to an analysis of the 1990s: the two taus back to back, no neutrino information, and a simple spin analyser. That gives 0.137. Second, we replace the spin analyser by the optimal one, which is known today but is not machine learning: 0.071. Third, we add the neutrinos sampled by EveNet, one sample per event: 0.056. Fourth, sixteen samples per event, which is the analysis as performed: 0.047.

So the model accounts for a factor of 1.5 in precision, or 2.2 in information. The largest single step is the spin analyser. And the step from DELPHI's published 0.23 to 0.137 comes from the event selection and classification, where the model is also used, but we have not separated that part.

These four numbers are expected, with statistical uncertainties only. The observed uncertainty, with systematics, is 0.050.
-->
