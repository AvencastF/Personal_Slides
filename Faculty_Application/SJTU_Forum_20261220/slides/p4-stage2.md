---
layout: forum
class: p4s2
part: 4
cols: 1fr 1fr
clicks: 1
---

# Stage 2: a world model for physics

::left::

## From a tool to a physics brain

<ToolVsCore :step="$clicks" />

::right::

## Other sciences have started

- **proteins**: protein models connected to language models (EvoLlama, 2024); better aligned, fewer wrong answers
- **molecules, materials**: Intern-S1 (Shanghai AI Laboratory, 2025), NatureLM (2025)

- **our advantage**: this needs data with a correct description; HEP simulation gives the **exact truth** of every event

## What a world model for physics has to show

<div class="must">
<p><b>Respects the symmetries</b>Lorentz invariance, conservation laws</p>
<p><b>Extrapolates, with error bars</b>predicts regimes it never saw, with calibrated uncertainties</p>
<p class="np"><b>Where it fails is new physics</b>the Standard Model in data form: a deviation is a discovery candidate</p>
</div>

::message::

A **world model for physics**: a language model that reasons on measured data, not only on text about it

<style>
:global(.p4s2 .body) { padding-top:10px !important; }
:global(.p4s2 .tc) { gap:6px !important; }
:global(.p4s2 .tc .pane) { padding:6px 12px 5px !important; }
.mh { margin:0 0 5px; font-size:15.5px; font-weight:700; color:var(--sjtu); }
.must { display:grid; gap:6px; margin-top:2px; }
.must p { margin:0; padding:6px 12px; font-size:13px; line-height:1.3; color:var(--ink); border:1px solid var(--hairline); border-radius:8px; }
.must b { display:block; font-size:14.5px; color:var(--sjtu); }
.must .np { border:1.5px solid var(--sjtu); background:color-mix(in srgb, var(--sjtu) 5%, transparent); }
</style>

<!--
The goal of Stage 2 is a world model for physics: a language model with the physics model built in.

In Stage 1, the language model calls the physics model as a tool. These are two models with a translation step between them: text on one side, numbers on the other.

[click] In Stage 2, the physics model becomes a core inside the language model. It is one model, with one consistent picture. The language model then reasons on measured data, and not only on text about it.

Other sciences have started. For proteins, protein models have been connected to language models, for example EvoLlama. The better the two are aligned, the fewer wrong answers. For molecules and materials there are Intern-S1 from Shanghai AI Laboratory, and NatureLM. This approach needs data with a correct description. Here we have an advantage: our simulation gives the exact truth of every event.

What does a world model for physics have to show? Three things. It must respect the symmetries: Lorentz invariance and the conservation laws. It must extrapolate: predict regimes it never saw, with calibrated uncertainties. And the most important one: such a model is the Standard Model in data form. So where it fails, there is a candidate for new physics. It does not replace physics. It becomes the most complete null hypothesis we have.
-->
