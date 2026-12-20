---
layout: forum
class: ranom
part: 3
cols: 1.5fr 1fr
---

# Test 2: real collisions, with very few events

::top::

<p class="task"><b>The task</b>: in real CMS data, find a known particle, the <LaTeX formula="\Upsilon" />, under a huge background (a 1.6σ hint by eye). No simulation: the background is learned from <b>few real events</b> beside the peak, then compared with the peak.</p>

::left::

## Why pretraining wins: the small-data trade-off

<DataTradeoff />

::right::

<figure class="af"><img src="/evenet/ad_mass_distribution.svg" alt="Dimuon mass spectrum in CMS data with the learned background; the Upsilon peaks emerge as the selection tightens"><figcaption>Real CMS data, with EveNet<br>Bottom: the <LaTeX formula="\Upsilon" /> peaks above the learned background</figcaption></figure>

::message::

<span class="ck">✓</span>**Works on real data**: pretraining lets EveNet learn from few events

<style>
:global(.ranom .body) { margin-top:8px; }
.task { margin:0; padding:7px 14px; font-size:14px; line-height:1.38; color:var(--ink); border-left:3px solid var(--sjtu); background:color-mix(in srgb, var(--sjtu) 5%, transparent); }
.task b { color:var(--sjtu); }
.af { margin:0; }
.af img { display:block; width:auto; height:250px; margin:0 auto; }
.af figcaption { margin-top:3px; font-size:11.5px; line-height:1.3; color:var(--muted); text-align:center; }
</style>

<!--
Test 2 uses real collisions. In real CMS data we look for a known particle, the Upsilon, under a huge background. By eye it is only a 1.6 sigma hint. There is no simulation here. The background is learned from a few real events beside the peak, and then compared with the data in the peak.

With so few events there is a trade-off. The published analysis used a small model, which imitates the background in three summary variables. It reaches 6.4 sigma. Our large model, trained from scratch, has too few events to learn from, and reaches only 1.5 sigma. The pretrained model already knows what collision events look like. So it can imitate every muon in full. The comparison with the data then uses five variables instead of three, and reaches 7.6 sigma.

The figure on the right shows this in the real data: in the bottom panel, the Upsilon stands out above the learned background.

So pretraining lets a large model learn from few events, and it works on real data. To be clear, this is a rediscovery of a known particle, not a discovery.
-->
