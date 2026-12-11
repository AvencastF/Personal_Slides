---
layout: model
clicks: 3
---

# Test 2 · Real data

::subtitle::

Rediscovering <LaTeX formula="\Upsilon\to\mu^+\mu^-" /> in CMS open data · same data and strategy as the published analysis, with our model in place of theirs

::stage::

<div class="datapage">
<BumpHunt :step="$clicks" />
<div class="side">
<div class="facts" :class="{ off: $clicks >= 3 }">
<p class="badge">Real data</p>

- **Why here?** <LaTeX formula="\Upsilon" /> made *inside jets* tests how quarks form hadrons
  - standard searches require isolated muons, so they do not look
- **Without that requirement the background is huge**
  - in the plain mass spectrum the <LaTeX formula="\Upsilon" /> is a <LaTeX formula="1.6\,\sigma" /> hint
- **No simulation at all**: the background is learned from data
  - method and data of <a href="https://doi.org/10.1103/vvv3-5kkl">Phys. Rev. Lett. 135 (2025) 021902</a>

</div>
<div class="result" :class="{ on: $clicks >= 3 }">
<figure><img src="/evenet/ad_mass_distribution.svg" alt="Dimuon mass spectrum in CMS data with the learned background; the Upsilon peaks emerge as the selection tightens"><figcaption>CMS data. Top: tighter and tighter selection. Bottom: weighted spectrum minus background.</figcaption></figure>
<h2>Median local significance</h2>
<ResonanceBars />
</div>
</div>
</div>

<style>
.datapage { display:grid; grid-template-columns:1fr 330px; gap:30px; align-items:start; height:100%; }
.datapage .side { position:relative; height:100%; }
.datapage .facts, .datapage .result { position:absolute; inset:0; transition:opacity .5s; }
.datapage .facts { padding-top:8px; }
.datapage .facts.off { opacity:0; pointer-events:none; }
.datapage .result { opacity:0; }
.datapage .result.on { opacity:1; transition-delay:.6s; }
.datapage .badge { display:inline-block; margin:0 0 16px; padding:3px 12px; border-radius:5px; background:var(--task-ssl); color:var(--model-bg); font-size:15px; font-weight:700; letter-spacing:.08em; text-transform:uppercase; }
.datapage .facts li { font-size:15.5px; margin-bottom:11px; }
.datapage .facts ul ul li { font-size:13.5px; margin-bottom:2px; }
.datapage .result figure img { width:auto; height:196px; margin:0 auto; }
.datapage .result h2 { margin:8px 0 0; font-size:11.5px; }
.datapage .result figcaption { margin-top:1px; font-size:11px; }
</style>

<!--
The second test is on real data. A model pretrained only on simulation: is it of any use on real collisions?

We use CMS open data from 2016: real muon pairs. The target is the Upsilon, a well-known particle that decays to two muons. Usually it is found with isolated muons. Here we look for Upsilons produced inside jets, where the muons are surrounded by other particles. That is interesting physics: it tests how quarks turn into hadrons. But standard searches require isolated muons, so they do not look there, and once you drop that requirement the background is enormous: in the plain mass spectrum the Upsilon is only a 1.6 sigma hint. There is also no reliable simulation of this background. So the analysis is done with data alone. This is a published analysis, in Physical Review Letters last year. We use the same data and the same strategy, and replace their model with ours.

The picture is an illustration of the method. Each bar counts events at a given mass of the muon pair. We choose a window where a new particle might be, and call the regions on either side the sidebands.

[click] Step one. The generative head of EveNet is trained on the real events in the sidebands. It learns what ordinary background events look like, and how that changes with mass.

[click] Step two. We ask it to generate events inside the window. Because it has only seen the sidebands, what it produces is what the window should contain if there is nothing new there.

[click] Step three. We train a classifier to tell the real events in the window from the generated ones. If they were identical, it could not. Its output tells us, for each real event, how much more signal-like than background-like it is. We use that number as a weight for the event. In the weighted spectrum the background is suppressed, and the peak appears.

On the right is the result in real data. The top panel shows the simple version: as we cut harder on the classifier, from orange to green, the Upsilon peaks rise above the dashed background prediction. The bottom panel is the weighted spectrum, with the background subtracted. The significance I quote comes from the weighted spectrum.

The bars give the median local significance over many pseudo-experiments. The pretrained model reaches 7.6 sigma, above the 6.4 of the published analysis of the same data, obtained in the same way. I want to be careful about the two comparisons. Against the published analysis, the gain is from 6.4 to 7.6. That analysis uses a small dedicated model on a few high-level quantities; ours reads the full list of particles. The 1.5 is something else: it is our own large network trained from scratch on these few events. It is not a competitor, it is a control. It shows that a model of this size is usable here only because it was pretrained. Self-supervised pretraining alone gives almost the full gain, which makes sense, because it is the generative head that does the work here.

Two cautions. This is a rediscovery of a known particle, not a discovery. And as a control, on muon pairs of the same charge, where no resonance exists, the method finds nothing.
-->
