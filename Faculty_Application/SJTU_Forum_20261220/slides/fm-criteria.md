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
A fair question: is this just a transformer? The architecture is not the difference. The standard definition comes from the Stanford group that introduced the term in 2021. A foundation model is any model trained on broad data, generally with self-supervision at scale, that can be adapted to a wide range of downstream tasks.

Look at the left. In the usual way, each task has its own data and its own network, trained from scratch. One model per task, and nothing is shared. That network can be a transformer too.

[click] A foundation model can use the same kind of network. The difference is how it is trained and used: broad data, pretrained once, then adapted to many tasks with little data.

So what does EveNet have to show? On the right is a checklist of four points, following scientific criteria proposed in 2025. Broad data. Pretraining done once, mostly self-supervised. Adaptation to many tasks with little data. And generalisation beyond its pretraining, including real data. Our paper tests each point. The next slides go through them, and then I come back to this list.
-->
