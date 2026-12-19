---
layout: forum
class: fmx
part: 3
clicks: 4
---

# What is a foundation model?

::wide::

<FMMap :step="$clicks" />

::message::

Scientific foundation models learn from **nature's data**, not human language; EveNet is one, for **particle physics**

<style>
:global(.fmx .wide) { flex:1; display:flex; align-items:center; margin-top:4px !important; padding-top:0 !important; border-top:0 !important; }
</style>

<!--
Since the term is new outside AI: what is a foundation model? It is a broad class. One large model is pretrained once on broad data, mostly without task labels, and then adapted to many tasks.

[click] The best-known members are the language models behind ChatGPT, Claude, DeepSeek or Qwen. Their data are human language, cut into tokens, and their output is text.

[click] A second, growing family are scientific foundation models. Their data are not human language but measurements and simulations of nature, and their outputs are physical quantities. In biology, AlphaFold for protein structure and the ESM protein models; for weather and climate, Aurora; for materials, MACE-MP-0; in astronomy, AstroCLIP for galaxies.

[click] EveNet belongs here: a scientific foundation model for particle physics. Its input is not text and it has no tokenizer: it is the list of particles in a collision event, with continuous momenta.

[click] And where do agents fit? An AI agent is not a new kind of model. It is a language model that plans and acts: it thinks with the language model, and it can call a scientific model as a tool. That is what my preprint EveAgent does with EveNet, and it is part of my plan.
-->
