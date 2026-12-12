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

We use CMS open data: real muon pairs. The target is the Upsilon, a well-known particle that decays to two muons, here produced inside jets. Standard searches require isolated muons, so they do not look there, and without that requirement the background is enormous: in the plain mass spectrum the Upsilon is only a 1.6 sigma hint. There is also no reliable simulation of this background, so the analysis uses data alone. It is a published analysis, in Physical Review Letters last year. We use the same data and the same strategy, and replace their model with ours.

The picture illustrates the method. We choose a mass window where a particle might be, and call the regions on either side the sidebands.

[click] Step one. The generative head is trained on the real events in the sidebands. It learns what background events look like.

[click] Step two. We ask it to generate events inside the window: what the window should contain if there is nothing there.

[click] Step three. A classifier is trained to tell the real events in the window from the generated ones. Its output becomes a weight for each event. In the weighted spectrum the background is suppressed, and the peak appears.

On the right is the result in real data: as the selection tightens, the Upsilon peaks rise above the background prediction.

The pretrained model reaches 7.6 sigma, against 6.4 for the published analysis, which uses a small dedicated model on a few high-level quantities. The 1.5 is something else: our own large network trained from scratch on these few events. It is a control, not a competitor. It shows that a model of this size is usable here only because it was pretrained.

Two cautions. This is a rediscovery of a known particle, not a discovery. And on muon pairs of the same charge, where no resonance exists, the method finds nothing.
-->
