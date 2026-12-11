---
layout: model
clicks: 3
transition: fade
---

# Three heads that read the event

::subtitle::

Discriminative tasks: three questions about the same event

::stage::

<EveNetHeads mode="deterministic" :step="$clicks" />

<!--
Three heads read the shared representation, and each answers a different question about the same event.

[click] Classification. Which physics process produced this event? The event is compared with what the model knows of each process, here top-quark pairs, W plus jets and Z plus jets, and it returns one probability per process.

[click] Assignment. Here we specify a decay chain, in this example a top quark decaying to a b quark and a W, and the W to two quarks. The question is which reconstructed object is which decay product. Three of the six jets are matched.

[click] Segmentation. Now we do not specify a chain. The model is asked what the parent particles are, and which objects belong to each. In this example it finds two top quarks and a Z, and leaves two objects unassigned.

These are tasks that each channel of a search like the Higgs pair analysis trains separately today. Here they read one shared backbone. That is the mechanism behind the first question: learn once, reuse.
-->
