---
layout: model
clicks: 2
transition: fade
---

# What the model sees: one collision event

::stage::

<EventInput :step="$clicks" />

<!--
What is one event? On the left is one collision, seen along the beam. After reconstruction it is a short list of particles: an electron, a muon and four jets. The dashed arrow is the missing momentum.

[click] Each particle becomes one entry: its momentum, its type, its charge.

[click] The list has no order and its length changes from event to event. So an event is a point cloud, plus a few global quantities. Every process has this format, and that is what makes one shared model possible.
-->
