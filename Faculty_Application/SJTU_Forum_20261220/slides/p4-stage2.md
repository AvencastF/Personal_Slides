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
This is the real goal, and I'll say it plainly: a world model for physics. A language model with the physics model built in, so that it really knows physics.

In stage one, the language model calls the physics model as a tool: two models, and a translation step between them, words on one side and numbers on the other.

[click] In stage two, the physics model becomes a core inside the language model: one model, with one consistent picture. The language model learns to read physics data the way it has learned to read images, and it can reason through the forward and inverse chain itself.

Other sciences have started, which tells us this direction matters. In biology, protein models have been connected to language models, for example EvoLlama, and the better the two are aligned, the fewer wrong answers. Shanghai AI Laboratory's Intern-S1 and Microsoft's NatureLM take molecules and materials as inputs. What they all need is many measurements, each with a correct description; elsewhere these are scarce, while our simulation gives the exact truth of every event.

But we are physicists, so what would such a model have to show? Three things. It must respect the symmetries: Lorentz invariance and conservation laws, which we can check by transforming the input. It must extrapolate: predict a regime it never saw, with calibrated error bars, not just output that looks plausible. And the most important one: since every experiment tests the Standard Model, a world model for physics is the Standard Model written in the language of data. Where it fails, there is a candidate for new physics. It does not replace physics; it becomes the most complete null hypothesis we have.
-->
