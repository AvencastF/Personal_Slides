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

It starts at a collider. Searching for Higgs boson pairs in ATLAS, I carried an analysis from the first selection to the final result. That is where I learned what a real measurement demands of a model: uncertainties, calibration, and many analyses that each start from zero.

[click] That is why I built EveNet: one pretrained model, reused across analyses. And I want to say why a collider is the right place to start such a model. It is not an accident of my career. A collider gives two things that almost no other science has together. There is real data in abundance. And there is simulation that we control completely: we choose the process, and for every event we know the true answer. So the model can be supervised with the truth, and then tested on data. It is the best-controlled environment I know for learning a scientific representation.

[click] And it has delivered. The model left its benchmarks and gave a real measurement: entangled tau pairs in thirty-year-old LEP data, at more than twice the precision of the PDG average.

[click] Two things carry it further. EveAgent means anyone can ask the model a physics question. Inference as a service means anyone can run it.

[click] And this is what I want to build.

The first step is a test, and it can be done in the next few years. A representation learned at a collider: does it transfer to other experiments in our own field, to neutrino experiments such as TRIDENT and JUNO, and then to cosmology? If it does, we have a common starting point for sciences where labelled data are scarce. If it does not, we learn where the boundary is. Either answer is worth having.

The ultimate goal is larger. Think about what the model actually learns from. Collider events show the fundamental interactions at work, as quantum field theory describes them: how particles are produced, how they decay, how their momenta and spins are related. That is not specific to one process or one experiment. It is the most precisely tested description of nature we have, and a collider is where it can be learned from data at scale. So the question I want to work towards is whether a model that learns physics there can grow into a world model for physics: one that takes partial observations of a real physical system, anywhere, and infers its state.

That is the direction I would like to build a group around.
-->
