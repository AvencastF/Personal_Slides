---
layout: model
---

# From a proposal to a measurement

::subtitle::

Quantum states of <LaTeX formula="\tau" /> pairs: my feasibility study, now carried to real data with <EveNetMark />

::stage::

<div class="cols" style="--cols: 1fr 1.32fr; gap: 14px">
<div>

- **Proposed**: quantum states of <LaTeX formula="\tau" /> pairs
  - my feasibility study, <a href="https://doi.org/10.1007/JHEP04(2026)190">JHEP 04 (2026) 190</a>
- **Where to measure it**: LEP, at the <LaTeX formula="Z" /> pole
  - DELPHI open data, 1992–1995
  - three energies: 89.4, 91.2 and 93.0 GeV
- **A clean quantum system**: <LaTeX formula="Z\to\tau^+\tau^-" />
  - entangled spins; every decay hides a neutrino
- **How**: EveNet, *fine-tuned* to DELPHI
  - pretrained for the LHC

</div>
<DelphiScene />
</div>

<!--
Everything I have shown so far was a benchmark. I now want to show a real measurement.

The starting point is my own earlier work. I had studied how to measure quantum entanglement and the full spin state of particle pairs at colliders, as a phenomenological question: is it possible at all? For tau pairs the answer, published this year in JHEP, was yes, provided the neutrinos can be inferred well enough. That study used the predecessor of EveNet. With EveNet, we can now take the idea from a possibility to a measurement.

Where? Not at the LHC, but at LEP. LEP was the electron-positron collider at CERN, in the tunnel that now holds the LHC. DELPHI was one of its four detectors. The collaboration ended long ago, but the data were preserved and are now open. We use the data from 1992 to 1995, when the collision energy sat on the Z boson: three energies, on the peak and on either side.

The process is the one on the right. An electron and a positron make a Z, and the Z decays to a pair of tau leptons. It is a very clean quantum system: the two spins are entangled, and the initial state is known exactly. But every tau decay contains at least one neutrino. So it is the under-constrained problem again: to read the spins, we have to infer what escaped.

And how? With the model I have just described. It was pretrained for the LHC, and here it is fine-tuned to a different collider, a different detector and a different energy. These data were analysed in the 1990s with the tools of the 1990s; the question is what a model of today can still find in them.

The detector drawing is an illustration, not to scale.
-->
