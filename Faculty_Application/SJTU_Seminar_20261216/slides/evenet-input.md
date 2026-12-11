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
Before the model, its input. What is one event?

On the left is one collision, seen along the beam. After reconstruction it is a short list of particles: here an electron, a muon, four jets, two of them tagged as coming from b quarks. The dashed arrow is the missing transverse momentum, the imbalance left by whatever escaped.

[click] Each particle becomes one token: its momentum, its type, its charge, and two tags: whether a jet comes from a b quark, and whether the object is a lepton. The bars are only a drawing of numbers.

[click] Two properties matter. The list has no natural order, and its length changes from event to event. So an event is a set of points in feature space, a point cloud. To it we add a few global quantities, such as the missing momentum and the object counts.

The important consequence is that every process and every final state has this same format. That is what makes one shared model possible.

[click] So this set, together with its global quantities, is what we hand to the model.
-->
