---
layout: listed
variant: paper
---

# HHML: the 3-lepton channel

<MyPaper j="JHEP 08 (2024) 164" r="co-author · primary analyst, note editor" href="https://doi.org/10.1007/JHEP08(2024)164" />

::subtitle::

Dominant signal: <LaTeX formula="HH\to WW^*WW^*\to 3\ell+3\nu+jj" />

::left::

- **Selection**
  - three leptons with total charge ±1 · no <LaTeX formula="b" /> jet, no hadronic tau · <LaTeX formula="Z" /> veto
  - what is left: about **1** Higgs pair event in about **2,700** background events
- **Background modelling**
  - prompt leptons, mostly <LaTeX formula="WZ" />: simulation, corrected in a <LaTeX formula="WZ" /> control region
  - fake leptons: template fit · 3 control regions, 3 normalisation factors
- **Gradient boosted decision tree** · <span class="mywork">first use of machine learning in this channel</span>
  - 22 input variables, 3-fold training
  - strongest input: the angle between two leptons. In <LaTeX formula="H\to WW^*" /> the spins of the two <LaTeX formula="W" /> send the leptons *close together*

<div class="gain mywork"><b>2.8×</b><p><strong>expected sensitivity from the classifier alone</strong><br><span>10× in total over the 2019 ATLAS search · with 1.7× from luminosity, 2× from lepton identification</span></p></div>

::right::

<figure><img src="../assets/hh/ml-fig06b.png" alt="ATLAS post-fit distribution of the boosted decision tree score in the three-lepton signal region. Data agree with the background; the Standard Model Higgs pair signal, scaled by 100, rises at high score." /><figcaption>3-lepton signal region · red line: Higgs pair signal <strong>× 100</strong><br><a class="ref" href="https://doi.org/10.1007/JHEP08(2024)164">ATLAS, Fig. 6(b)</a></figcaption></figure>

<div class="keys one"><div><b>&lt; 19 × SM</b><span>Higgs pair rate at 95% CL, this channel alone · 29 expected<br>the most sensitive of the six multilepton channels</span></div></div>

<!--
This is my channel. The dominant signal is two Higgs bosons decaying to four W bosons, which gives three leptons, neutrinos and jets.

After the selection we expect about one signal event in about 2,700 background events. So everything depends on knowing the background. Events with three real leptons, mostly WZ production, come from simulation, corrected in a control region. Events where one lepton is fake come from a template fit: three control regions, one normalisation factor for each source.

Then the classifier. I introduced a gradient boosted decision tree, the first use of machine learning in this channel. The strongest of its 22 inputs is the angle between two of the leptons. That is physics: the Higgs boson has spin zero, so the spins of the two W bosons are correlated and the leptons tend to fly close together. Remember this; it comes back later as a measurement of its own.

The classifier alone improved the expected sensitivity by a factor of 2.8. With more data and better lepton identification, the channel gained a factor of ten over the previous ATLAS search. On the right is the result: the red line is the signal multiplied by one hundred, and the channel alone excludes 19 times the Standard Model rate.
-->
