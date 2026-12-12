---
layout: model
clicks: 3
---

# Test 2 · Real data

<MyPaper j="Nat. Mach. Intell. 8 (2026) 1682" r="project lead" href="https://doi.org/10.1038/s42256-026-01322-9" />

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
The second test: is a model pretrained only on simulation of any use on real collisions?

We use CMS open data, real muon pairs, and look for the Upsilon, a known particle, produced inside jets. The background is enormous: in the plain mass spectrum the Upsilon is a 1.6 sigma hint, and there is no reliable simulation. This is a published analysis; we keep its data and strategy and replace the model.

We choose a mass window, and call the regions on either side the sidebands.

[click] The generative head is trained on real events in the sidebands, and learns what background looks like.

[click] It then generates events inside the window: what the window should contain if nothing is there.

[click] A classifier separates the real events in the window from the generated ones, and its output weights each event. The background is suppressed and the peak appears.

The pretrained model reaches 7.6 sigma, against 6.4 for the published analysis. From scratch, the same network gives 1.5: a model of this size is usable here only because it was pretrained.

This is a rediscovery of a known particle, not a discovery.
-->
