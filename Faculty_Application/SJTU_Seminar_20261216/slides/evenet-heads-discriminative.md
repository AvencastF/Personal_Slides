---
layout: model
clicks: 3
transition: fade
---

# Three heads that read the event

<MyPaper j="Nat. Mach. Intell. 8 (2026) 1682" r="project lead" href="https://doi.org/10.1038/s42256-026-01322-9" />

::subtitle::

Discriminative tasks: three questions about the same event

::stage::

<EveNetHeads mode="deterministic" :step="$clicks" />

<!--
Three heads read the shared representation, each with a different question about the same event.

[click] Classification: which physics process produced this event? It returns one probability per process.

[click] Assignment: we specify a decay chain, here a top quark to a b quark and a W, and ask which reconstructed object is which decay product.

[click] Segmentation: now we specify nothing. The model says what the parent particles are and which objects belong to each.

Today each channel of a search trains such tasks separately. Here they read one backbone. That is the mechanism behind the first question: learn once, reuse.
-->
