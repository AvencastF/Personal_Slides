---
layout: model
clicks: 3
transition: fade
---

# What the model sees: one collision event

::subtitle::

The input to EveNet

::stage::

<EventInput :step="$clicks" />

<!--
What is one event? On the left is one collision, seen along the beam. After reconstruction it is a short list of particles: an electron, a muon and four jets. The dashed arrow is the missing transverse momentum.

[click] Each particle becomes one token: its momentum, its type, its charge.

[click] The list has no order and its length changes. So an event is a point cloud, plus a few global quantities. Every process and every final state has this format, and that makes one shared model possible.

[click] This is what we hand to the model.
-->
