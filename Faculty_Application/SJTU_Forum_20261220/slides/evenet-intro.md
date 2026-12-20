---
layout: forum
class: eintro
part: 3
---

# From two problems to a foundation model

::top::

<div class="qs">
<div><b>1</b><p><span>Higgs pair searches: one model per channel, few signal events</span><strong>What can we learn once and reuse across analyses?</strong></p></div>
<div><b>2</b><p><span>Spin measurements: part of every event is invisible</span><strong>What can we infer from incomplete observations?</strong></p></div>
</div>

::wide::

<div class="eve">
<div class="hero">
<div class="name"><img :src="`${$slidev.configs.base ?? '/'}evenet-logo-color.svg`" alt="" /><div><b>EveNet</b><span>a foundation model for collider events</span></div></div>
<ul>
<li><strong>Pretrained once</strong> on 500 million simulated collision events</li>
<li><strong>Fine-tuned</strong> to each analysis, with little data</li>
<li><strong>Why colliders</strong>: simulation gives the truth for every event, and real data are abundant</li>
</ul>
</div>
<div class="side">
<div class="pub">
<span class="k">Published</span>
<p class="jr">Nature Machine Intelligence</p>
<p class="ref">8 (2026) 1682 &nbsp;·&nbsp; impact factor 29.8</p>
<p class="mine">I initiated and led the project, as corresponding author</p>
</div>
<div class="talks">
<span class="k">Talks</span>
<ul>
<li><b>ICHEP 2026</b>, <b>EPS-HEP 2025</b><i>the two main international conferences of particle physics</i></li>
<li><b>AI@LHC 2026</b>, <b>ML4Jets 2025</b>, <b>IML 2026</b><i>the main machine-learning meetings of the field</i></li>
</ul>
</div>
</div>
</div>

::message::

A foundation model: **pretrain once** on a large general sample, **adapt** to many tasks

<style>
:global(.eintro .wide) { flex:1; margin:4px 0 4px !important; padding-top:0 !important; border-top:0 !important; }
.qs { display:grid; grid-template-columns:1fr 1fr; gap:22px; }
.qs > div { display:grid; grid-template-columns:auto 1fr; gap:12px; align-items:center; padding:7px 14px; border:1px solid var(--hairline); border-left:3px solid var(--sjtu); border-radius:6px; }
.qs b { display:grid; place-items:center; width:22px; height:22px; border-radius:50%; font-size:12px; color:var(--paper); background:var(--sjtu); }
.qs p { margin:0; }
.qs span { display:block; font-size:12px; line-height:1.25; color:var(--muted); }
.qs strong { display:block; margin-top:1px; font-size:15px; line-height:1.25; color:var(--ink); }
.eve { display:grid; grid-template-columns:1.25fr 1fr; gap:26px; height:100%; padding:18px 22px; border:1.5px solid var(--sjtu); border-radius:10px; background:color-mix(in srgb, var(--sjtu) 4%, transparent); }
.name { display:flex; align-items:center; gap:16px; }
.name img { width:74px; height:74px; }
.name b { display:block; font-size:44px; line-height:1; font-weight:750; letter-spacing:-.01em; color:var(--sjtu); }
.name span { display:block; margin-top:5px; font-size:16px; color:var(--ink); }
.hero ul { margin:20px 0 0; padding-left:20px; }
.hero li { margin:7px 0; font-size:16.5px; line-height:1.35; color:var(--ink); }
.hero li::marker { color:var(--sjtu); }
.pub { padding:10px 16px; border:1.5px solid var(--mine); border-radius:8px; background:color-mix(in srgb, var(--mine) 5%, var(--paper)); }
.k { display:block; font-size:11px; font-weight:650; letter-spacing:.12em; text-transform:uppercase; color:var(--muted); }
.pub .k { color:var(--mine-text); }
.pub p { margin:0; }
.jr { margin-top:2px !important; font-family:Baskerville, 'Libre Baskerville', Georgia, serif; font-size:24px; line-height:1.15; color:var(--ink); }
.ref { font-size:14px; font-weight:650; color:var(--ink); }
.pub .mine { margin-top:5px !important; font-size:14px; }
.talks { margin-top:12px; }
.talks ul { margin:4px 0 0; padding:0; list-style:none; }
.talks li { padding:5px 0; font-size:14px; line-height:1.3; border-bottom:1px solid var(--hairline); }
.talks li b { color:var(--ink); }
.talks li i { display:block; font-style:normal; font-size:12px; color:var(--muted); }
</style>

<!--
Across both lines of work I kept meeting two problems. In the Higgs pair searches, each channel trains its own model from scratch, and some have few simulated signal events. In the spin measurements, part of every event is invisible: the neutrinos escape. So two questions: what can we learn once and reuse across analyses, and what can we infer from incomplete observations?

My answer is EveNet, an event-level foundation model for collider physics. Foundation model means: pretrained once on a large, general sample, here 500 million simulated events, and then fine-tuned to each analysis with little data. Colliders are a good place to do this: in simulation the truth is known for every event, and real data are abundant.

I initiated and led this project as corresponding author. It was published this year in Nature Machine Intelligence, and I have given talks on it at ICHEP and EPS-HEP, the two main conferences of particle physics, and at the main machine-learning meetings of the field.
-->
