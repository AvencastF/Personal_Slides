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
Three heads, three questions about the same event.

[click] Classification: which process produced this event?

[click] Assignment: given a decay chain, here a top quark to a b quark and a W, which reconstructed object is which decay product?

[click] Segmentation: with nothing specified, what are the parent particles, and which objects belong to each?

Today each channel trains such tasks separately. Here they read one backbone: learn once, reuse.
-->
