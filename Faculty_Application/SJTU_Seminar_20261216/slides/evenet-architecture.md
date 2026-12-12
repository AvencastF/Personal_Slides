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
Here is the model as a box. A particle cloud and the global quantities go in, and five kinds of answers come out.

[click] Inside, two shared stages learn the relations between particles and put each particle in the context of the whole event. Three heads read that context: classification, assignment and segmentation. Two more heads are generative: they are diffusion decoders.

The point is the sharing. All five tasks train and use the same representation. The drawing is a schematic.
-->
