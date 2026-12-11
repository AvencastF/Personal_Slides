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
On the last slide the cubic term of the potential was the quantity we want. To reach it, we need two Higgs bosons from the same collision.

The place to look is the Large Hadron Collider at CERN, a 27-kilometre ring that collides protons. I work on ATLAS, one of its two general-purpose detectors. I will start with the full Run 2 multilepton search at 13 TeV, then show a search that also uses early Run 3 data at 13.6 TeV.

At the LHC, Higgs pairs come mostly from gluon fusion, through these two diagrams. The red vertex in the triangle is the cubic interaction from the previous slide. In the Standard Model it interferes destructively with the box. That is why the rate is small, and also why the rate is sensitive to the coupling. In all of Run 2 we expect about 4,600 Higgs pairs, against nearly eight million single Higgs bosons. Run 3 adds roughly eleven thousand more.

Each Higgs then decays independently. The table gives the share of pairs in each combination. The largest cells involve b quarks, and the best-known searches use them: four b quarks, bb tau tau, bb gamma gamma.

[click] The shaded cells are different. They contain W, Z or tau decays, which can give electrons and muons. Each cell is small. Together they are about 12 percent of all pairs, and the largest is the four-W mode. Follow that four-W cell onto the next slide. Which particles would actually reach the detector? Collecting these signatures in one search was a core project of my PhD.
-->
