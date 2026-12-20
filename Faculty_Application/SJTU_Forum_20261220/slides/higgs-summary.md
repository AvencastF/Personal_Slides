---
layout: forum
class: hhsum
part: 2
cols: 1fr 1.3fr
---

# Higgs boson pairs: the question, my work, the results

::left::

## What is the shape of the Higgs potential?

- only the region near its minimum is measured
- a barrier in the early Universe would allow electroweak baryogenesis: one explanation of the matter excess
- the probe is Higgs boson pair production ($HH$)

::right::

<div class="pot"><PotentialNow /></div>

::wide::

<table class="papers">
<thead><tr><th>My work in ATLAS</th><th>First dataset (2015–2018), published</th><th>Larger dataset (with data since 2022)</th></tr></thead>
<tbody>
<tr><td><b><LaTeX formula="HH\to" /> multilepton</b></td>
<td><p class="mine">I led the most sensitive channel</p><p><strong>First ATLAS search</strong> of its kind; my classifier alone gave <strong>2.8 times</strong> the expected sensitivity <MyPaper inline j="JHEP 08 (2024) 164" /></p></td>
<td><p class="mine">I lead the whole analysis; about 40 physicists</p><p>In progress</p></td></tr>
<tr><td><b><LaTeX formula="HH\to b\bar b\tau^+\tau^-" /></b></td>
<td><p class="mine">I led the classifier optimisation</p><p>Expected limit <strong>15% stronger</strong> from the same data <MyPaper inline j="PRD 110 (2024) 032012" /></p></td>
<td><p class="mine">Machine-learning coordinator; over 150 physicists</p><p><strong>2.6σ observed</strong> (1.2σ expected): the highest for Higgs boson pairs to date <MyPaper inline label="My preprint" j="arXiv:2607.26879" /></p></td></tr>
<tr><td><b>Combinations</b></td>
<td colspan="2"><p class="mine">Two of the five input channels are my analyses; I built the joint statistical model of the Higgs pair channels</p><p><LaTeX formula="HH" /> rate below <strong>2.9 times</strong> the Standard Model prediction; with single Higgs, self-coupling within <strong>−0.4 to 6.3 times</strong> its predicted value (95% CL) <MyPaper inline j="PRL 133 (2024) 101801" /> <MyPaper inline j="PLB 843 (2023) 137745" /></p></td></tr>
</tbody>
</table>

::message::

Five papers on **Higgs boson pairs**: from leading one channel to leading the analysis

<style>
:global(.hhsum .body) { flex:none !important; height:138px; overflow:visible; padding-top:10px !important; }
:global(.hhsum .page) { gap:0 !important; }
:global(.hhsum .body ul > li) { font-size:14px !important; margin-top:2px !important; }
:global(.hhsum .wide) { flex:1; margin-top:0 !important; border-top:0 !important; padding-top:0 !important; }
.pot { width:100%; margin:0; }
.papers { width:100%; border-collapse:collapse; margin-top:0; }
.papers th { padding:0 12px 5px 0; text-align:left; font-size:10.5px; font-weight:650; letter-spacing:.1em; text-transform:uppercase; color:var(--muted); border-bottom:1.5px solid var(--ink); }
.papers td { padding:5px 14px 5px 0; vertical-align:top; font-size:14px; line-height:1.28; color:var(--ink); border-bottom:1px solid var(--hairline); }
.papers td:first-child { width:17%; } .papers td:nth-child(2) { width:42%; }
.papers td p { margin:0 0 3px; } .papers td p.mine { color:var(--mine-text); font-weight:600; }
.papers td + td { border-left:1px solid var(--hairline); padding-left:14px; }
.papers td :deep(.mypaper), .papers td > span { margin-right:4px; }
.papers td b { display:block; margin-bottom:3px; font-weight:680; }
.papers td.mine { color:var(--mine-text); font-weight:550; }
.papers td strong { color:var(--sjtu) !important; }
</style>

<!--
The question is the shape of the Higgs potential. So far, only the region near its minimum is measured. The next term, the Higgs self-coupling, is only loosely constrained: that is the grey range in the left plot. The right plot shows why it matters. In the Standard Model the Higgs field switched on smoothly in the early Universe. With a different potential there can be a barrier and a first-order transition. That would allow electroweak baryogenesis, one explanation of the matter excess. The probe is the production of two Higgs bosons at once, which is more than a thousand times rarer than producing one.

The table shows my work in ATLAS. In the multilepton search, I led the most sensitive channel. It was the first ATLAS search of its kind, and my classifier alone gave 2.8 times the expected sensitivity. I now lead the whole analysis, a team of about forty physicists.

In the b b tau tau search, I led the classifier optimisation, and the expected limit became 15 percent stronger from the same data. I am now the machine-learning coordinator of this analysis, with more than a hundred and fifty physicists. With the larger dataset we observe 2.6 sigma, with 1.2 expected.

In the combinations, two of the five input channels are my analyses, and I built the joint statistical model of the Higgs pair channels. The pair production rate is below 2.9 times the Standard Model prediction. With single Higgs measurements added, the self-coupling is between minus 0.4 and 6.3 times its predicted value, at 95 percent confidence level.

All of these results measure a rate. My second topic goes beyond rates.
-->
