---
layout: forum
class: rgrid
part: 3
cols: 0.78fr 1.5fr
---

# Test 1: a search with few examples

::left::

## The task, and what we did

- a new particle, mass unknown: **121 searches**
- each with only **1,000 to 10,000** examples
- signal **not seen** in pretraining
- official CMS Open Data simulation, with the **full CMS detector**
- **one** pretrained EveNet, adapted **121 times**

<div class="lg"><p><b class="c1">■</b> EveNet, pretrained</p><p><b class="c2">■</b> EveNet, from scratch</p><p><b class="c3">■</b> boosted trees</p><p><b class="c4">■</b> TabPFN, a foundation model for tables</p></div>

::right::

<figure class="gf"><img src="/evenet/grid_sic_individual.svg" alt="Search sensitivity of EveNet and baselines at each of 121 mass hypotheses, a strip marking the best model, and training steps needed"><figcaption>From top: sensitivity; best method; training steps; signal examples; ratio to pretrained</figcaption></figure>

::wide::

<div class="stats">
<div><span>Better performance</span><b>+50%</b><i>sensitivity over EveNet trained from scratch</i></div>
<div><span>Beats the standard tools</span><b>+20%</b><i>over boosted trees, +10% over TabPFN</i></div>
<div><span>Faster training</span><b>3×</b><i>fewer training steps</i></div>
</div>

::message::

<span class="ck">✓</span>**Adapts to many tasks, with little data**: one EveNet, 121 searches, the best almost everywhere

<style>
:global(.rgrid .wide) { margin-top:6px !important; padding-top:8px !important; border-top:1.5px solid var(--ink) !important; }
.gf { margin:-6px 0 0; }
.gf img { display:block; width:100%; max-height:318px; object-fit:contain; }
:global(.rgrid .body ul > li) { font-size:14.5px !important; }
.gf figcaption { margin-top:2px; font-size:11.5px; line-height:1.35; color:var(--muted); text-align:center; }
.lg { margin-top:14px; padding:6px 10px; border:1px solid var(--hairline); border-radius:6px; }
.lg p { margin:0; font-size:12.5px; line-height:1.45; color:var(--ink); }
.lg b { margin-right:5px; }
.c1 { color:#0072b2; } .c2 { color:#e69f00; } .c3 { color:#009e73; } .c4 { color:#cc79a7; }
.stats { display:grid; grid-template-columns:repeat(3, 1fr); gap:24px; }
.stats div { display:grid; grid-template-columns:auto 1fr; grid-template-rows:auto auto; column-gap:12px; align-items:center; }
.stats span { grid-column:1 / 3; font-size:13px; font-weight:700; letter-spacing:.06em; text-transform:uppercase; color:var(--ink); }
.stats b { font-size:34px; line-height:1.05; font-weight:750; letter-spacing:-.02em; color:var(--sjtu); }
.stats i { font-style:normal; font-size:13.5px; line-height:1.25; color:var(--ink); }
</style>

<!--
First test, on the first problem: many related searches, few examples for each.

We search for a new heavy particle whose mass we do not know, so this is really 121 separate searches, each with only one to ten thousand simulated examples. The signal and the detector were not seen in pretraining.

We take one pretrained model and adapt it 121 times. On the right, the top panel is the sensitivity of each search; dark blue is the pretrained model, yellow the same network from scratch, green and pink two standard tools. The middle strip shows the best method at each point: almost all blue. The bottom panel shows how long training takes.

Three numbers. Better performance: 50 percent more sensitive than the same network from scratch, which on its own loses even to the standard tools. It beats the standard tools by 10 to 20 percent. And it trains three times faster.
-->
