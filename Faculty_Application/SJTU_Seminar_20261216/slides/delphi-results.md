---
layout: model
clicks: 4
---

# DELPHI data, thirty years later

::subtitle::

<LaTeX formula="Z\to\tau^+\tau^-" /> · DELPHI 1992–1995 · observed results · <strong>preliminary</strong>, paper in preparation

::stage::

<TauSpinResults :step="$clicks" />

<div class="adds" :class="{ on: $clicks >= 4 }">
<p class="lead"><EveNetMark /> <span>makes it possible</span><small>same events, with and without the neutrinos sampled by the model · expected, statistical only</small></p>
<p class="num"><small><LaTeX formula="C_{TT}" /> uncertainty</small><span>0.071</span><i>→</i><b>0.047</b></p>
<p class="num"><small>expected CHSH significance</small><span>3.1σ</span><i>→</i><b>4.9σ</b></p>
</div>

<p class="bias"><strong>Not put in by the model</strong>: trained with the spin correlations <em>switched off</em>, it gives the same expected result (backup)</p>

<p class="tdli"><strong>All 15 coefficients</strong> of the spin density matrix, in one fit · the full analysis tomorrow: TDLI seminar, 17 December</p>

<style>
.adds { display:grid; grid-template-columns:1.5fr 1fr 1.15fr; gap:26px; align-items:center; margin-top:4px; padding:7px 16px; border:1.5px solid var(--task-cls); border-radius:8px; background:color-mix(in srgb, var(--task-cls) 6%, transparent); opacity:.12; transition:opacity .5s; }
.adds.on { opacity:1; }
.adds p { margin:0; }
.adds .lead { font-size:19px; font-weight:700; color:var(--model-fg); line-height:1.2; }
.adds .lead span { color:var(--task-cls); }
.adds small { display:block; margin-top:3px; font-size:11.5px; font-weight:400; line-height:1.3; color:var(--model-muted); }
.adds .num { display:flex; flex-wrap:wrap; align-items:baseline; gap:0 9px; white-space:nowrap; }
.adds .num small { flex-basis:100%; margin:0 0 1px; }
.adds .num span { font-size:21px; color:var(--model-muted); font-variant-numeric:tabular-nums; }
.adds .num i { font-style:normal; color:var(--model-muted); }
.adds .num b { font-size:30px; line-height:1; font-weight:700; letter-spacing:-.03em; color:var(--task-cls); }
.bias { margin:7px 0 0; font-size:13.5px; text-align:center; color:var(--model-fg); }
.tdli { margin:3px 0 0; font-size:13.5px; color:var(--model-muted); text-align:center; }
.tdli strong { color:var(--model-fg) !important; }
</style>

<!--
Here is what comes out. These are observed results on the DELPHI data. They are preliminary, and the paper is in preparation.

[click] Start with a quantity that LEP itself measured: the transverse spin correlation of the two taus, C TT. DELPHI published it in 1997 with an uncertainty of about 0.23. ALEPH had 0.14, and the average of the two is 0.12. From the DELPHI data alone, we now obtain 0.05. That is more than twice as precise as the PDG average, and more than four times as precise as DELPHI's own result on its own data.

The second one, C TN, was measured only by ALEPH, to 0.14. We reach 0.05 again: almost three times better.

Nothing was added to the data. The gain comes from using every decay mode, and from inferring the neutrinos event by event with the generative head.

[click] With that precision we can reconstruct the complete spin state of the pair: all fifteen coefficients of the density matrix, in one fit. And then we can ask quantum-information questions of it. First, entanglement. The witness is zero or negative for any separable state. We measure 1.48 with an uncertainty of 0.10, far beyond five sigma. The two taus are entangled.

[click] Second, the CHSH combination evaluated on the measured state. This is the optimal CHSH value: for a given state one may choose the measurement axes, and we take the choice that maximises it. It is 2.64, which is 5.2 sigma above 2. Because we maximise, the significance cannot be read from a simple formula. We obtained it from fifty million pseudo-experiments generated under the hypothesis that the value is 2, each analysed exactly like the data, with the same maximisation and with the systematic uncertainties included. Five of the fifty million reach the value seen in data. With fixed axes, chosen in advance, the same data give 4.1 sigma. I want to be careful about what this means. We do not measure the spins directly: we infer them from the decay products, using quantum mechanics. So this is a statement about the quantum state, that it is of the kind called Bell-nonlocal. It is not a test of local realism, and I do not claim one. There is a lively discussion in the literature on exactly this point, and I think the conservative reading is the right one.

[click] How much of this is the model? We checked on the same events. If we reconstruct the tau directions in the classical way, without inferring the neutrinos, and keep everything else, the expected uncertainty on C TT is 0.071. With the neutrinos sampled by EveNet it is 0.047. For the CHSH value, the expected significance goes from about 3 sigma to about 5. These two numbers are expected values with statistical uncertainties only, not the observed ones. So the model is what moves this measurement from an indication to a five sigma statement.

One objection I should answer before you raise it. The neutrinos are sampled by a model that was trained on simulation, and the simulation contains the Standard Model spin correlations. So is the entanglement measured, or is it put in by the model? We tested this directly. We generated a second simulation in which the spin correlations between the two taus are switched off, trained a second neutrino model on it, and repeated the analysis. The expected result is the same. The reason is that the spin coefficients are not read from the sampled neutrinos directly. They come from a fit in which the simulated templates pass through exactly the same inference as the data, so whatever the model assumes is the same on both sides. I have the numbers in the backup.

A model pretrained for another collider, another detector and another energy made a thirty-year-old dataset more than twice as precise, and gave access to its quantum state.

I will stop here on this analysis. Tomorrow at TDLI I will go through it properly: the decay modes, how the neutrinos are inferred, and the fit.
-->
