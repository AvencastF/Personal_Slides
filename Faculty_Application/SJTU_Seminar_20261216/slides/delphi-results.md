---
layout: model
clicks: 5
---

# DELPHI data, thirty years later

<MyPaper label="My analysis" j="Paper in preparation" r="analysis lead" />

::subtitle::

<LaTeX formula="Z\to\tau^+\tau^-" /> · DELPHI 1992–1995 · observed results · <strong>preliminary</strong>, paper in preparation

::stage::

<div class="res">

<TauSpinResults :step="$clicks" />

<div class="band">
<div class="adds" :class="{ on: $clicks >= 4 }">
<p class="lead"><EveNetMark /> <span>adds</span><small>same events, with and without the neutrinos sampled by the model · expected, statistical only</small></p>
<p class="num"><small><LaTeX formula="C_{TT}" /> uncertainty</small><span>0.071</span><i>→</i><b>0.047</b></p>
<p class="num"><small>expected CHSH significance</small><span>3.1σ</span><i>→</i><b>4.9σ</b></p>
</div>
</div>
<div class="firsts" :class="{ on: $clicks >= 5 }">
<p class="head">What is <span>new</span><small>to our knowledge</small></p>
<div class="grid">
<div><b>1st</b><p><strong>Full spin density matrix of a lepton pair</strong><span>all 15 coefficients, in one fit</span></p></div>
<div><b>1st</b><p><strong>Entanglement in leptons, and from the weak neutral current</strong><span>far above 5σ · seen before in top quarks and hadrons</span></p></div>
<div><b>1st</b><p><strong>Quantum steering above 5σ at a collider</strong><span>8.3σ</span></p></div>
<div><b>1st</b><p><strong>Bell nonlocality from an unconstrained spin density matrix</strong><span>all 15 coefficients free in the fit · optimal CHSH value 2.64 ± 0.11, 5.2σ above 2</span></p></div>
</div>
<p class="also">and the spin correlations of the pair, <strong>2.4×</strong> more precise than the PDG average, from the same data</p>
</div>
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
.band { position:relative; }
.band { margin-top:4px; }
.band .adds { margin-top:0; }
.res { position:relative; }
.firsts { position:absolute; inset:-4px -10px 0 -10px; display:flex; flex-direction:column; justify-content:center; gap:14px; padding:14px 30px; border:2px solid var(--model-accent); border-radius:10px; background:color-mix(in srgb, var(--model-accent) 5%, var(--model-bg)); opacity:0; pointer-events:none; transition:opacity .6s; z-index:5; }
.firsts.on { opacity:1; }
.firsts p { margin:0; }
.firsts .head { font-size:26px; font-weight:700; color:var(--model-fg); }
.firsts .head span { color:var(--model-accent); }
.firsts .head small { margin-left:12px; font-size:13px; font-weight:400; color:var(--model-muted); }
.firsts .grid { display:grid; grid-template-columns:repeat(2, minmax(0,1fr)); gap:16px 34px; }
.firsts .grid > div { display:grid; grid-template-columns:auto minmax(0,1fr); gap:16px; align-items:center; padding-top:14px; border-top:1px solid color-mix(in srgb, var(--model-accent) 35%, transparent); }
.firsts .grid b { font-size:40px; line-height:1; font-weight:800; letter-spacing:-.04em; color:var(--model-accent); }
.firsts .grid strong { display:block; font-size:19px; line-height:1.25; font-weight:650; color:var(--model-fg) !important; }
.firsts .grid span { display:block; margin-top:4px; font-size:14px; color:var(--model-muted); }
.firsts .also { padding-top:12px; border-top:1px solid color-mix(in srgb, var(--model-accent) 35%, transparent); font-size:15px; color:var(--model-muted); text-align:center; }
.firsts .also strong { color:var(--task-cls) !important; }
.bias { margin:7px 0 0; font-size:13.5px; text-align:center; color:var(--model-fg); }
.tdli { margin:3px 0 0; font-size:13.5px; color:var(--model-muted); text-align:center; }
.tdli strong { color:var(--model-fg) !important; }
</style>

<!--
These are observed results on the DELPHI data. They are preliminary; the paper is in preparation.

[click] Start with a quantity LEP itself measured: the transverse spin correlation of the two taus, C TT. DELPHI published it with an uncertainty of 0.23, and the world average is 0.12. From the DELPHI data alone we obtain 0.05: more than twice as precise as the average, and four times DELPHI's own result. The second correlation, C TN, improves in the same way. Nothing was added to the data.

[click] With that precision we reconstruct the complete spin state, all fifteen coefficients in one fit. First, entanglement: the witness is zero or negative for a separable state, and we measure 1.48, far beyond five sigma.

[click] Second, the CHSH value of the measured state: 2.64, which is 5.2 sigma above 2. To be careful: this says the quantum state is of the kind called Bell-nonlocal. It is not a test of local realism.

[click] How much of this is the model? On the same events, without inferring the neutrinos, the expected uncertainty on C TT is 0.071; with EveNet it is 0.047, and the expected CHSH significance goes from about 3 sigma to about 5. And the entanglement is not put in by the model: trained with the spin correlations switched off, it gives the same result.

[click] What is new, to our knowledge: the first full spin density matrix of a lepton pair; the first entanglement in leptons; quantum steering above five sigma; and the first Bell-nonlocal state from an unconstrained spin density matrix, all fifteen coefficients free.

So modern analysis methods and a model pretrained for another collider made a thirty-year-old dataset more than twice as precise, and the model takes the Bell test from three to five sigma. The full analysis is tomorrow at TDLI.
-->
