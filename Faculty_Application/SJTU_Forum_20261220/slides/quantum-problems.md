---
layout: forum
class: qprob
part: 2
cols: 1.25fr 1fr
---

# Beyond rates: the quantum state of particle pairs

::left::

## From how often to in which state

- a rate counts events; the decay angles carry the **spins**
- in $H\to WW^*$ the spin-0 Higgs correlates the two $W$ spins, so the leptons fly close together: my strongest classifier input in the $HH$ search
- the spins of a pair give its **spin state** (spin density matrix): entangled? does it violate a Bell inequality?

## What I did

- <span class="mine">Proposed the measurement in $\tau^+\tau^-$ pairs, with the neutrinos reconstructed by machine learning</span> <MyPaper inline j="JHEP 04 (2026) 190" />
  - co-first author; showed it is feasible at the LHC
- <span class="mine">Carried it to real data: $Z\to\tau^+\tau^-$ in archived LEP data (part 3)</span>

::right::

<table class="pairs">
<thead><tr><th>Pair</th><th>What the spins tell us</th><th>Invisible</th></tr></thead>
<tbody>
<tr><td><LaTeX formula="H\to WW^*" /></td><td>entangled <LaTeX formula="W" /> spins from a spin-0 decay</td><td>2 neutrinos</td></tr>
<tr><td><LaTeX formula="t\bar t" /></td><td>entanglement, observed at the LHC</td><td>2 neutrinos</td></tr>
<tr><td><LaTeX formula="Z\to\tau^+\tau^-" /></td><td>the full spin state: 15 coefficients</td><td>2 to 4 neutrinos</td></tr>
</tbody>
</table>
<figure class="plane"><div><HwwPlane /></div><figcaption>One measured missing momentum, many possible neutrino pairs</figcaption></figure>

::message::

Beyond rates, the **spins** give the quantum state; but the neutrinos needed to read them **escape**

<style>
.pairs { width:100%; border-collapse:collapse; margin:2px 0 6px; }
.pairs th { padding:0 8px 4px 0; text-align:left; font-size:10px; font-weight:650; letter-spacing:.1em; text-transform:uppercase; color:var(--muted); border-bottom:1.5px solid var(--ink); }
.pairs td { padding:5px 8px 5px 0; vertical-align:top; font-size:13px; line-height:1.28; color:var(--ink); border-bottom:1px solid var(--hairline); }
.pairs td:first-child { white-space:nowrap; font-weight:650; }
.pairs td:last-child { white-space:nowrap; color:var(--muted); }
.plane { margin:10px 0 0; }
.plane > div { width:330px; margin:0 auto; }
.plane figcaption { margin-top:2px; font-size:12px; text-align:center; }
.probs { display:grid; grid-template-columns:1fr 1fr; gap:22px; }
.probs > div { display:grid; grid-template-columns:auto 1fr; gap:12px; align-items:start; padding:9px 14px; border:1.5px solid var(--sjtu); border-radius:8px; }
.probs b { display:grid; place-items:center; width:26px; height:26px; border-radius:50%; font-size:14px; color:var(--paper); background:var(--sjtu); }
.probs p { margin:0; }
.probs strong { display:block; font-size:15.5px; line-height:1.25; color:var(--ink) !important; }
.probs span { display:block; margin-top:2px; font-size:13px; line-height:1.3; color:var(--muted); }
</style>

<!--
The Higgs pair searches measure a rate: how often something happens. But the decay angles carry more: the spins of the particles. In Higgs to W W, the Higgs has spin zero, so the two W spins are correlated and the two leptons fly close together. That angle was the strongest input to my classifier in the Higgs pair search.

Turn it into a question of its own: in which quantum state is the pair produced? The spins give the spin state of the pair, its spin density matrix, and tell us whether the pair is entangled, and whether the state violates a Bell inequality. Entanglement has been observed in top-quark pairs at the LHC. My contribution is a proposal, published this year, to measure the full spin state of tau pairs, with the neutrinos reconstructed by machine learning; we showed it is feasible at the LHC. I have since carried it to real data, which I will show in the next part.

The table shows the three pairs, and the common problem: in each, two or more neutrinos escape. The spins are read in the rest frame of the parent, and to reach it we need the neutrinos. One measured missing momentum is compatible with many neutrino pairs.
-->
