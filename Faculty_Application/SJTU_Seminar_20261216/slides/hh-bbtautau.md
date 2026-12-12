---
layout: listed
variant: paper duo
---

# Higgs pairs to <LaTeX formula="b\bar b\tau^+\tau^-" />

<MyPaper :papers="[['Phys. Rev. D 110 (2024) 032012', 'co-author · MVA lead', 'https://doi.org/10.1103/PhysRevD.110.032012'], ['arXiv:2607.26879', 'co-author · ML coordinator', 'https://arxiv.org/abs/2607.26879']]" />

::subtitle::

Two <LaTeX formula="b" /> quarks and two tau leptons · among the three most sensitive Higgs pair channels at the LHC

::left::

## Run 2 · <span class="mywork">I led the classifier optimisation</span>

- **Fully hadronic tau channel** (<LaTeX formula="\tau_{\rm had}\tau_{\rm had}" />)
  - events split by production mode and Higgs pair mass, one classifier for each category
  - inputs and settings optimised with cross-validation
- **It carries the result**: 3.8 expected alone, 3.3 for all channels combined
- **Against the earlier analysis of the same data**
  - expected limit **15%** stronger · <LaTeX formula="\kappa_\lambda" /> interval 11% narrower · <LaTeX formula="\kappa_{2V}" /> interval 19% narrower

<figure class="lim"><img src="../assets/hh/bbtt-fig07.png" alt="ATLAS 95% CL upper limits on the Higgs pair signal strength in the three bb tau tau channels and their combination. The fully hadronic channel is the most sensitive." /><figcaption><a class="ref" href="https://doi.org/10.1103/PhysRevD.110.032012">ATLAS, Fig. 7</a> · <LaTeX formula="\mu_{HH}<5.9" /> observed (3.3 expected)</figcaption></figure>

::right::

## Run 2 + partial Run 3 · <span class="mywork">ML coordinator</span>

- <strong class="mywork">Coordinated the graph neural network studies</strong> of the analysis
- <strong class="mywork">Built the common training toolkit</strong> used by the channels

<figure class="run3"><img src="../assets/bbtt-classifier-run3.svg" alt="ATLAS Run 3 post-fit classifier output for the fully hadronic tau channel at high reconstructed HH mass. Higher score bins have a larger signal fraction." /><figcaption>Run 3 classifier score, fully hadronic channel · <a class="ref" href="https://arxiv.org/abs/2607.26879">ATLAS, Fig. 8(c)</a></figcaption></figure>

<div class="gain lead"><b>2.6σ</b><p><strong>The highest observed significance for Higgs pair production to date</strong><br><span>196 fb⁻¹ · 1.2σ expected · the world-leading Higgs pair result</span></p></div>

<!--
The second channel I worked on has two b quarks and two tau leptons. It is one of the three most sensitive Higgs pair channels at the LHC.

In the Run 2 analysis I led the optimisation of the classifiers in the fully hadronic channel, where both taus decay to hadrons. We split the events by production mode and by the mass of the Higgs pair, and trained one classifier for each category. That channel carries most of the sensitivity: alone it expects a limit of 3.8, and all channels together reach 3.3. Compared with the earlier analysis of the same data, the expected limit improved by 15 percent, and the intervals on the two couplings became narrower by 11 and 19 percent.

When the first Run 3 data were added, I coordinated the machine learning of the analysis: the graph neural network studies, and a common training toolkit for the channels. With both runs the observed significance is 2.6 standard deviations, for 1.2 expected. This is the highest significance for Higgs pair production observed so far, and today the leading result in the world.
-->
