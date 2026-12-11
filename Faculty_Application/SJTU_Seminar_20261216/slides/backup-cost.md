---
layout: model
---

# Backup · What does pretraining cost?

::subtitle::

Numbers from the <EveNetMark /> paper, Nat. Mach. Intell. 8 (2026) 1682, Methods

::stage::

<div class="cost">
<section>
<h4>Pretraining · once</h4>
<p><b>500 million</b> simulated collisions</p>
<p><b>180 GB</b> on disk, from 4 TB of raw simulation</p>
<p><b>20 million</b> parameters, about</p>
<p><b>512 GPUs</b> at NERSC, a national centre</p>
<p><b>of order 10⁵</b> GPU-hours</p>
</section>
<section class="ft">
<h4>Fine-tuning · every analysis</h4>
<p><b>1 to 16</b> GPUs</p>
<p><b>a few to tens</b> of GPU-hours</p>
<p><b>3×</b> fewer training steps (Test 1)</p>
<p class="msg">Pretraining needs a national facility, once.<br>Using the model needs what a university group has.</p>
</section>
</div>

<style>
.cost { display:grid; grid-template-columns:repeat(2,minmax(0,1fr)); gap:44px; margin-top:8px; }
.cost h4 { margin:0 0 10px; padding-bottom:6px; border-bottom:1.5px solid var(--model-fg); font-size:13px; letter-spacing:.06em; text-transform:uppercase; color:var(--model-muted); }
.cost p { display:grid; grid-template-columns:165px minmax(0,1fr); align-items:baseline; margin:0 0 9px; font-size:16px; color:var(--model-fg); }
.cost p.msg { display:block; }
.cost p b { font-size:21px; color:var(--model-muted); }
.cost .ft p b { color:var(--task-cls); }
.cost .msg { margin-top:22px; padding-top:12px; border-top:1px solid var(--model-line); font-size:16px; line-height:1.5; color:var(--model-accent); font-weight:600; }
</style>

<!--
A fair question is whether a university group can afford this.

The pretraining is expensive, and it is done once. The sample is 500 million simulated collisions. The model has about 20 million parameters, which is small by the standards of language models. Training used 512 GPUs at NERSC, the United States national computing centre, and of the order of a hundred thousand GPU-hours.

Using the model is a different matter. Fine-tuning for an analysis takes between one and sixteen GPUs, and a few to tens of GPU-hours. That is within reach of any group.

So the model is like an accelerator in this respect: built once with large resources, and then used by many.
-->
