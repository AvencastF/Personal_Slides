---
layout: forum
class: delone
part: 3
cols: 1fr 1.15fr
---

# Beyond the LHC: EveNet on archived LEP data

<MyPaper label="My analysis, preliminary" j="Paper in preparation" r="project leader" />

::left::

## The physics: the spin state of $\tau^+\tau^-$ pairs

- $e^+e^-\to Z\to\tau^+\tau^-$ at LEP: a clean, entangled two-spin system
- my proposal, now on real data <MyPaper inline j="JHEP 04 (2026) 190" r="co-first author" />
- every $\tau$ decay hides a neutrino

## The test: real data, beyond the LHC

- DELPHI open data, 1992 to 1995
- EveNet, pretrained for the LHC, fine-tuned to **a different detector** and **a different collision energy**
- it classifies the events and infers the hidden neutrinos

::right::

<div class="scn"><DelphiScene /></div>

::wide::

<div class="ladder">
<p class="lh">Expected precision on the spin correlation <LaTeX formula="C_{TT}" /><small>same events; expected, statistical only</small><small class="bl">blue: steps that use EveNet</small></p>
<div class="steps">
<p><span>0.23</span><small>DELPHI 1997, published</small></p><i>→</i>
<p class="eve2"><span>0.137</span><small>1990s-style + EveNet classification</small></p><i>→</i>
<p><span>0.071</span><small>optimal spin analyser</small></p><i>→</i>
<p class="eve"><b>0.047</b><small>+ EveNet neutrinos: ×1.5</small></p>
</div>
</div>

::message::

<span class="ck">✓</span>**Transfers beyond the LHC**: real data, a different detector and collision energy; analysis in progress

<style>
.scn { width:380px; margin:-10px auto 0; padding-bottom:22px; }
.scn :deep(.cap) { bottom:-20px; }
:global(.delone .wide) { margin-top:8px !important; padding-top:0 !important; border-top:0 !important; }
.ladder { display:grid; grid-template-columns:auto 1fr; gap:22px; align-items:center; padding:7px 16px; border:1.5px solid var(--sjtu); border-radius:8px; }
.ladder p { margin:0; }
.lh { font-size:14.5px; font-weight:700; line-height:1.25; color:var(--ink); }
.lh small { display:block; font-size:11.5px; font-weight:400; color:var(--muted); }
.steps { display:grid; grid-template-columns:1fr auto 1fr auto 1fr auto 1.15fr; gap:10px; align-items:start; }
.steps i { font-style:normal; font-size:20px; color:var(--muted); padding-top:2px; }
.steps span { font-size:22px; font-weight:600; color:var(--muted); font-variant-numeric:tabular-nums; }
.steps b { font-size:26px; line-height:1; font-weight:750; color:var(--sjtu); }
.steps small { display:block; font-size:11.5px; line-height:1.25; color:var(--muted); }
.steps .eve small, .steps .eve2 small { color:var(--sjtu); font-weight:600; }
.steps .eve2 span { color:var(--sjtu); }
.lh .bl { color:var(--sjtu) !important; }
</style>

<!--
Finally, from the model to a measurement. This is preliminary: the paper is in preparation, so I show the method and the expected precision only.

The physics is the spin state of tau pairs. At LEP, electrons and positrons make a Z boson that decays to two taus: a clean, entangled two-spin system. Measuring it was my own proposal, published this year; this is the step to real data. The difficulty: every tau decay hides a neutrino.

This is also the hardest transfer test: real data, beyond the LHC. The data are DELPHI open data from 1992 to 1995. We take EveNet, pretrained for the LHC, and fine-tune it to a different detector and a different collision energy. It classifies the events and infers the hidden neutrinos.

How much does that buy? Take the transverse spin correlation, C TT, on the same events, expected and statistical only. DELPHI published 0.23 in 1997. A reconstruction in the style of the 1990s, with EveNet's event classification, gives 0.137; the classification matters here, but it cannot be separated cleanly in this ladder. The optimal spin analyser, known today and not machine learning, gives 0.071: the largest single step. Adding EveNet's neutrinos gives 0.047, a factor 1.5 more. So EveNet enters twice: in the classification and in the neutrinos.

So the same model brings a quantum measurement within reach of decades-old data. The analysis is in progress, and I will not show results before the paper.
-->
