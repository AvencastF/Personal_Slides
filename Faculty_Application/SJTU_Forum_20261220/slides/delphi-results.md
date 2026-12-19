---
layout: model
clicks: 4
---

# $Z\to\tau^+\tau^-$ in DELPHI data: preliminary results

<MyPaper label="My analysis, preliminary" j="Paper in preparation" r="project leader" />

::stage::

<div class="res">

<TauSpinResults :step="$clicks" />

<div class="ladder" :class="{ on: $clicks >= 4 }">
<p class="lh">Where the precision on <LaTeX formula="C_{TT}" /> comes from <small>same events; expected, statistical only</small></p>
<div class="steps">
<p><span>0.23</span><small>DELPHI 1997, published</small></p><i>→</i>
<p><span>0.137</span><small>1990s-style + EveNet classification</small></p><i>→</i>
<p><span>0.071</span><small>optimal spin analyser, not ML</small></p><i>→</i>
<p class="eve"><b>0.047</b><small>+ EveNet neutrinos: a factor 1.5</small></p>
</div>
</div>
</div>

<p class="new" :class="{ on: $clicks >= 4 }"><strong>New, to our knowledge</strong>: full spin density matrix of a lepton pair (15 coefficients, one fit); entanglement in a lepton pair at a collider; quantum steering above 5σ (8.3σ); Bell nonlocality from an unconstrained spin density matrix</p>

<p class="bias"><strong>Not put in by the model</strong>: trained with the spin correlations <em>switched off</em>, it gives the same expected result (backup)</p>

<p class="tdli">Bell nonlocality here is a property of the measured quantum state, <strong>not a test of local realism</strong></p>

<style>
.ladder { margin-top:2px; padding:5px 16px 6px; border:1.5px solid var(--sjtu); border-radius:8px; opacity:.12; transition:opacity .5s; }
.ladder.on, .new.on { opacity:1; }
.ladder p { margin:0; }
.ladder .lh { font-size:15px; font-weight:700; color:var(--model-fg); }
.ladder .lh small { margin-left:10px; font-size:11.5px; font-weight:400; color:var(--model-muted); }
.ladder { display:grid; grid-template-columns:auto 1fr; gap:22px; align-items:center; }
.ladder .lh small { display:block; margin:0 !important; }
.ladder .steps { display:grid; grid-template-columns:1fr auto 1fr auto 1fr auto 1.1fr; gap:10px; align-items:start; }
.ladder .steps i { font-style:normal; font-size:20px; color:var(--model-muted); padding-top:2px; }
.ladder .steps span { font-size:22px; font-weight:600; color:var(--model-muted); font-variant-numeric:tabular-nums; }
.ladder .steps b { font-size:26px; line-height:1; font-weight:750; color:var(--sjtu); }
.ladder .steps small { display:block; font-size:11.5px; line-height:1.3; color:var(--model-muted); }
.ladder .steps .eve small { color:var(--model-fg); font-weight:600; }
.new { margin:5px 0 0; font-size:12.5px; line-height:1.35; color:var(--model-fg); opacity:.12; transition:opacity .5s; }
.new strong { color:var(--sjtu) !important; }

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
.bias { margin:4px 0 0; font-size:12.5px; text-align:center; color:var(--model-fg); }
.tdli { margin:1px 0 0; font-size:12.5px; color:var(--model-muted); text-align:center; }
.tdli strong { color:var(--model-fg) !important; }
</style>

<!--
These are observed results on the DELPHI data. They are preliminary; the paper is in preparation.

[click] Start with a quantity LEP itself measured: the transverse spin correlation of the two taus, C TT. DELPHI published it with an uncertainty of 0.23, and the world average is 0.12. From the DELPHI data alone we obtain 0.05: more than twice as precise as the average, and four times DELPHI's own result. The second correlation, C TN, improves in the same way. Nothing was added to the data.

[click] With that precision we reconstruct the complete spin state, all fifteen coefficients in one fit. First, entanglement: the witness is zero or negative for a separable state, and we measure 1.48, far beyond five sigma.

[click] Second, the CHSH value of the measured state: 2.64, which is 5.2 sigma above 2. To be careful: this says the quantum state is of the kind called Bell-nonlocal. It is not a test of local realism.

[click] How much of this is the model? We analysed the same events in steps. A reconstruction in the style of the 1990s, with EveNet's event classification, gives an expected uncertainty of 0.137. The optimal spin analyser, which is known today and is not machine learning, brings it to 0.071: that is the largest single step. The neutrinos sampled by EveNet bring it to 0.047, a factor of 1.5. And the entanglement is not put in by the model: trained with the spin correlations switched off, it gives the same expected result.

What is new, to our knowledge: the first full spin density matrix of a lepton pair; the first entanglement of a lepton pair at a collider; quantum steering above five sigma; and the first Bell-nonlocal state from an unconstrained spin density matrix.
-->
