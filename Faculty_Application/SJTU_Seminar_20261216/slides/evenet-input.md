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
First the input. What is one event?

On the left is one collision, seen along the beam. After reconstruction it is a short list of particles: here an electron, a muon and four jets. The dashed arrow is the missing transverse momentum, the imbalance left by whatever escaped.

[click] Each particle becomes one token: its momentum, its type, its charge and two tags.

[click] The list has no natural order, and its length changes from event to event. So an event is a point cloud, plus a few global quantities such as the missing momentum. Every process and every final state has this same format. That is what makes one shared model possible.

[click] This is what we hand to the model.
-->
