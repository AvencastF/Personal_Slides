---
layout: forum
class: fmc
part: 3
cols: 1fr 1.05fr
clicks: 1
---

# Not just a transformer: what makes a foundation model

::top::

<p class="def"><span>Definition, Stanford CRFM, 2021</span>“any model that is trained on <b>broad data</b> (generally using <b>self-supervision at scale</b>) that can be <b>adapted</b> (e.g., fine-tuned) to a <b>wide range of downstream tasks</b>”</p>

::left::

## The architecture is not the difference

<ScratchVsFM :step="$clicks" />

::right::

## What the EveNet paper has to show

<p class="lead">Each point is tested in our Nature Machine Intelligence paper, from different downstream tasks</p>

<FMChecklist />

<p class="src">Scientific criteria after arXiv:2505.22904 (2025)</p>

::message::

A foundation model is defined by **how it is trained and used**; next, EveNet is tested **point by point**

<style>
:global(.fmc .body) { margin-top:10px; }
.def { margin:2px 0 0; padding:7px 16px; font-size:15.5px; line-height:1.35; color:var(--ink); border-left:3px solid var(--sjtu); background:color-mix(in srgb, var(--sjtu) 5%, transparent); }
.def span { display:block; font-size:10.5px; font-weight:650; letter-spacing:.12em; text-transform:uppercase; color:var(--muted); }
.def b { color:var(--sjtu); }
.lead { margin:2px 0 4px; font-size:13.5px; line-height:1.3; color:var(--muted); }
.src { margin:6px 0 0; font-size:10.5px; white-space:nowrap; color:var(--muted); }
</style>

<!--
A fair question at this point: is this not just a transformer, or a deep network? The architecture is not what makes a foundation model. The standard definition, from the Stanford group that coined the term in 2021: any model trained on broad data, generally with self-supervision at scale, that can be adapted to a wide range of downstream tasks.

Look at the left. The usual way: for each task, its own data, a network trained from scratch, one model per task, nothing shared. That network can well be a transformer.

[click] A foundation model may use the same kind of network. The difference is how it is trained and used: broad data, pretrained once, then adapted to many tasks with little data.

So what does a model have to show to deserve the name? For science, a 2025 paper proposed stricter criteria, and I take four of them as a checklist. Broad data. Pretraining done once, mostly without labels. Adaptation to many tasks with little data. And generalisation beyond what it saw in pretraining, including real data. In our Nature Machine Intelligence paper we test each point with a different downstream task. That is what the next slides do, and at the end I will come back to this list.
-->
