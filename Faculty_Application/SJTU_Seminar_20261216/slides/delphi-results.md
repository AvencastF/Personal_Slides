---
layout: model
clicks: 5
---

# DELPHI data, thirty years later

::subtitle::

<LaTeX formula="Z\to\tau^+\tau^-" /> · DELPHI 1992–1995 · observed results · <strong>preliminary</strong>, paper in preparation

::stage::

<TauSpinResults :step="$clicks" />

<div class="band">
<div class="adds" :class="{ on: $clicks >= 4 }">
<p class="lead"><EveNetMark /> <span>makes it possible</span><small>same events, with and without the neutrinos sampled by the model · expected, statistical only</small></p>
<p class="num"><small><LaTeX formula="C_{TT}" /> uncertainty</small><span>0.071</span><i>→</i><b>0.047</b></p>
<p class="num"><small>expected CHSH significance</small><span>3.1σ</span><i>→</i><b>4.9σ</b></p>
</div>
<div class="firsts" :class="{ on: $clicks >= 5 }">
<p class="lead">What is <span>new</span><small>firsts, to our knowledge</small></p>
<p><b>Full spin density matrix</b><span><i>first</i> for a lepton pair</span></p>
<p><b>Entanglement</b><span><i>first</i> in leptons, and from the weak neutral current</span></p>
<p><b>Steering · 8.3σ</b><span><i>first</i> above 5σ at a collider</span></p>
<p><b>Bell-nonlocal state</b><span><i>first</i> from a measured spin density matrix at a collider</span></p>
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
.firsts { position:absolute; inset:0; display:grid; grid-template-columns:150px repeat(4, minmax(0,1fr)); gap:18px; align-items:center; padding:7px 16px; border:1.5px solid var(--model-accent); border-radius:8px; background:color-mix(in srgb, var(--model-accent) 7%, var(--model-bg)); opacity:0; pointer-events:none; transition:opacity .5s; }
.firsts.on { opacity:1; }
.firsts p { margin:0; font-size:12.5px; line-height:1.3; color:var(--model-fg); }
.firsts p b { display:block; font-size:14px; font-weight:700; }
.firsts p span { display:block; color:var(--model-muted); }
.firsts p i { font-style:normal; font-weight:700; color:var(--model-accent); }
.firsts .lead { font-size:19px; font-weight:700; line-height:1.2; }
.firsts .lead span { display:inline; color:var(--model-accent); }
.firsts .lead small { display:block; margin-top:3px; font-size:11.5px; font-weight:400; color:var(--model-muted); }
.bias { margin:7px 0 0; font-size:13.5px; text-align:center; color:var(--model-fg); }
.tdli { margin:3px 0 0; font-size:13.5px; color:var(--model-muted); text-align:center; }
.tdli strong { color:var(--model-fg) !important; }
</style>

<!--
Here is what comes out. These are observed results on the DELPHI data. They are preliminary, and the paper is in preparation.

[click] Start with a quantity that LEP itself measured: the transverse spin correlation of the two taus, C TT. The grey line is the Standard Model prediction. DELPHI published it in 1997 with an uncertainty of about 0.23, ALEPH with 0.14, and the average is 0.12. From the DELPHI data alone, we now obtain 0.05: more than twice as precise as the PDG average, and more than four times as precise as DELPHI's own result on the same data.

The second, C TN, was measured only by ALEPH, to 0.14. We reach 0.05 again.

Nothing was added to the data. The gain comes from using every decay mode, and from inferring the neutrinos event by event.

[click] With that precision we can reconstruct the complete spin state of the pair, all fifteen coefficients in one fit, and ask quantum-information questions of it. First, entanglement. The witness is zero or negative for any separable state. We measure 1.48 with an uncertainty of 0.10, far beyond five sigma. The two taus are entangled.

[click] Second, the CHSH value of the measured state, maximised over the choice of measurement axes. It is 2.64, which is 5.2 sigma above 2. Because we maximise, the significance comes from fifty million pseudo-experiments, each analysed exactly like the data; five of them reach the observed value. I want to be careful about what this means. We do not measure the spins directly: we infer them from the decay products, using quantum mechanics. So this is a statement about the quantum state, that it is of the kind called Bell-nonlocal. It is not a test of local realism, and I do not claim one.

[click] How much of this is the model? On the same events, if we reconstruct the tau directions in the classical way, without inferring the neutrinos, the expected uncertainty on C TT is 0.071. With the neutrinos sampled by EveNet it is 0.047, and the expected CHSH significance goes from about 3 sigma to about 5. These are expected values, statistical only.

One objection I should answer before you raise it. The neutrino model was trained on simulation that contains the Standard Model spin correlations. So is the entanglement measured, or put in by the model? We tested this. We trained a second model on a simulation with the spin correlations switched off, and repeated the analysis: the expected result is the same. The reason is that the coefficients come from a fit in which the simulated templates pass through the same inference as the data. The numbers are in the backup.

[click] So what is new here? To our knowledge, four things. This is the first full spin density matrix of a lepton pair. It is the first observation of entanglement in leptons, and in a pair produced by the weak neutral current: until now it had been seen in top-quark pairs. We also see quantum steering at more than eight sigma, the first time above five sigma at a collider. And it is the first time a Bell-nonlocal state is established from a measured spin density matrix at a collider.

So a model pretrained for another collider made a thirty-year-old dataset more than twice as precise, and gave access to its quantum state. Tomorrow at TDLI I will go through this analysis properly.
-->
