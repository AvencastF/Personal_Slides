---
layout: listed
variant: intro
clicks: 1
---

# Higgs pairs at the LHC: rare, with many final states

::subtitle::

Proton–proton collisions at the LHC, recorded by the ATLAS detector

::left::

<div class="rig"><LhcRing /><img src="../assets/atlas/cutaway.jpg" alt="Cutaway drawing of the ATLAS detector with its tracking, calorimeter and muon systems labelled."></div>

- **Large Hadron Collider** (LHC) at CERN
  - 27 km ring, proton–proton collisions
- **ATLAS**, a general-purpose detector
  - Run 2 · 13 TeV · <LaTeX formula="140\ \mathrm{fb}^{-1}" />
  - Run 3 · 13.6 TeV · <LaTeX formula="{\sim}300\ \mathrm{fb}^{-1}" />
- **Higgs pairs are rare**
  - Expected production: **4,600** pairs in Run 2, about **11,000** in Run 3
  - against *7.8 million* single Higgs bosons in Run 2

::right::

## Production · gluon fusion

<img class="ggf" src="../assets/atlas/ggf.png" alt="Gluon fusion to two Higgs bosons through a top-quark triangle with the trilinear Higgs vertex, and through a top-quark box.">

- The **triangle** contains the self-coupling <LaTeX formula="\kappa_\lambda" /> and *interferes destructively* with the box.

## Decay · share of Higgs pairs in each mode

<HHDecayMatrix :highlight="$clicks >= 1" />

<div v-click class="br-note"><span class="swatch"></span><span><strong>Multilepton search (HHML)</strong> · <LaTeX formula="{\sim}12\%" /> of HH before selection</span></div>

<!--
To reach the cubic term we need two Higgs bosons from one collision. The place is the Large Hadron Collider at CERN, where I work on ATLAS.

Higgs pairs come mostly from gluon fusion, through these two diagrams. The triangle contains the cubic interaction and interferes destructively with the box. That makes the rate small, and sensitive to the coupling: in all of Run 2 we expect about 4,600 Higgs pairs, against nearly eight million single Higgs bosons.

Each Higgs then decays independently. The best-known searches use the largest cells of this table, with b quarks.

[click] The shaded cells contain W, Z or tau decays, which give electrons and muons. Together they are about 12 percent of all pairs. Collecting them in one search was a core project of my PhD.
-->
