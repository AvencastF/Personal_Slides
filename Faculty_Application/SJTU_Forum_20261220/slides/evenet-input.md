---
layout: model
clicks: 2
transition: fade
---

# What the model sees: one collision event

::stage::

<EventInput :step="$clicks" />

<!--
First, what does the model see? On the left is one collision, seen along the beam. After reconstruction it is a short list of particles: here an electron, a muon and four jets. The dashed arrow is the missing momentum.

[click] Each particle becomes one entry: its momentum, its type and its charge.

[click] The list has no fixed order, and its length changes from event to event. So an event is a point cloud, plus a few global quantities. Every process has this format, and this makes one shared model possible.
-->
