---
layout: model
clicks: 1
transition: fade
---

# <EveNetMark /> architecture

::subtitle::

One shared representation, five task heads

::stage::

<EveNetArchitecture scene="core" :step="$clicks" />

<!--
Here is the model as a box. A particle cloud and the global conditions go in on the left, and five kinds of answers come out on the right.

[click] Inside, there are two shared stages. The first learns relations between particles, combining attention across the whole event with message passing between neighbours. The second, the object encoder, puts each particle in the context of the event and produces an event summary.

Three heads read that context: classification, assignment and segmentation. These are the discriminative tasks. Two more heads are generative: they are diffusion decoders, and they read the particle features and the global conditions directly.

The point of the picture is the sharing. All five tasks train and use the same representation. The drawing is a schematic, not a measurement of attention weights.
-->
