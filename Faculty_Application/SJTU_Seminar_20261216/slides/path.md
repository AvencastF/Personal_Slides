---
layout: model
clicks: 4
---

# The path: from colliders to AI for physics

::subtitle::

Colliders trained me, and they are where a foundation model for science can start

::stage::

<PathRoad :step="$clicks" />

<!--
Let me put the whole talk on one picture, because it is one path, and it is also my plan.

It starts at a collider. Searching for Higgs boson pairs in ATLAS, I carried an analysis from the first selection to the final result. That is where I learned what a real measurement demands of a model.

[click] That is why I built EveNet: one pretrained model, reused across analyses. And a collider is the right place to start such a model. It gives two things that almost no other science has together: real data in abundance, and simulation that we control completely, where we choose the process and know the true answer for every event. So the model can be supervised with the truth, and then tested on data.

[click] And it has delivered: a real measurement, entangled tau pairs in thirty-year-old LEP data, at more than twice the precision of the PDG average.

[click] Two things carry it further. EveAgent means anyone can ask the model a physics question. Inference as a service means anyone can run it.

[click] And this is what I want to build.

The first step is a test, for the next few years. Does a representation learned at a collider transfer to other experiments in our field, to neutrino experiments such as TRIDENT and JUNO, and then to cosmology? If it does, we have a common starting point for sciences where labelled data are scarce. If it does not, we learn where the boundary is.

The ultimate goal is larger. Collider events show the fundamental interactions at work: how particles are produced, how they decay, how their momenta and spins are related. That is not specific to one process or one experiment, and a collider is where it can be learned from data at scale. So the question I want to work towards is whether a model that learns physics there can grow into a world model for physics: one that takes partial observations of a real physical system and infers its state.

That is the direction I would like to build a group around.
-->
