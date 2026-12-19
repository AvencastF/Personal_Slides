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
Second test, real collisions. In CMS open data we look for a known particle, the Upsilon, hidden under a huge background: by eye it is only a 1.6 sigma hint. There is no simulation. The background has to be learned from a small number of real events around the peak, and then compared with the data in the peak.

Here is why this is a real test of pretraining. With so few events, you face a trade-off. The published analysis used a small model, which can only learn to imitate the background in three variables per event; with that, it reaches 6.4 sigma. Our large model trained from scratch has too few events to learn from at all: 1.5 sigma. Our large model pretrained already knows what collision events look like. So it can imitate the background at the level of every muon: its momentum, energy, direction and impact parameter. The comparison with the data then uses five variables instead of three, sees more detail, and reaches 7.6 sigma.

That is the point: pretraining lets a large model work where the data are few, and here on real data. And the self-supervised pretraining alone, with no labels, already gives 7.4 sigma.

This is a rediscovery of a known particle, not a discovery.
-->
