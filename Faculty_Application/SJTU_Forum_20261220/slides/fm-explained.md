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
The term may be new outside AI, so what is a foundation model? It is one large model, pretrained once on broad data and then adapted to many tasks.

[click] The best-known examples are the language models, such as ChatGPT, Claude, DeepSeek and Qwen. Their data are human language, cut into tokens, and their output is text.

[click] A second, growing family is the scientific foundation models. Their data are measurements and simulations of nature, and their outputs are physical quantities. Examples are AlphaFold and ESM for proteins, Aurora for weather and climate, MACE-MP-0 for materials, and AstroCLIP in astronomy.

[click] EveNet belongs here: a scientific foundation model for particle physics. Its input is not text. It is the list of particles in a collision event, as continuous numbers, with no words and no tokens.

[click] And where do AI agents fit? An agent is not a new kind of model. It is a language model that acts. It thinks with the language model, and it can call a scientific model as a tool. Our preprint EveAgent does this with EveNet, and it is part of my plan.
-->
