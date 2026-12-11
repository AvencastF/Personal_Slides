---
layout: listed
variant: study
---

# The Higgs pair search in multilepton final states

::subtitle::

ATLAS · full Run 2 · 13 TeV · <LaTeX formula="140\ \mathrm{fb}^{-1}" />

::left::

<figure class="map"><ChannelGrid /></figure>

- **Nine exclusive channels**
  - Six multilepton channels, three with a photon pair
- **3-lepton channel** · *primary analyst*
  - Dominant signal: <LaTeX formula="HH\to WW^*WW^*" />, e.g. <LaTeX formula="3\ell+3\nu+q\bar{q}^{\prime}" />
  - Most sensitive of the six multilepton channels
  - **<LaTeX formula="2.8\times" />** gain in expected sensitivity with a boosted decision tree over cuts
  - <LaTeX formula="\sim\!10\times" /> overall gain over the <a class="ref" href="https://doi.org/10.1007/JHEP05(2019)124">2019 ATLAS search</a>

::right::

<div class="limits-heading"><h2>Full Run 2 limits</h2><a class="ref" href="https://doi.org/10.1007/JHEP08(2024)164">ATLAS, JHEP 08 (2024) 164</a></div>

<figure class="limits"><div class="plot"><img src="../assets/hhml/fig_08.svg" alt="ATLAS observed and expected upper limits by channel. The three-lepton channel and the nine-channel combination are outlined."><i class="row-3l"></i><i class="row-all"></i></div></figure>

<div class="combined"><span>Nine channels combined · 95% CL</span><div><LaTeX formula="\mu_{HH} < 17" /> <small>(11 expected)</small><LaTeX formula="-6.2 < \kappa_\lambda < 11.6" /></div></div>

::ask::

<div class="role"><span>Current role</span><p><strong>Analysis Contact</strong> of the ATLAS <LaTeX formula="HH\to" /> multilepton search · Run 2 + partial Run 3</p><p class="sub">leading the full nine-channel analysis, a team of <strong>about 40 physicists</strong></p></div>

<!--
This is the search I just circled, and it was one of the core projects of my PhD. It was the first ATLAS search to bring these Higgs pair decays together.

The matrix on the previous slide counted Higgs decays. This map counts reconstructed objects. We sort collisions by what we reconstruct: the number of electrons and muons on the horizontal axis, the number of hadronically decaying taus on the vertical axis, and whether there is a photon pair. The diagonal band is a single channel: a photon pair with any two leptons or taus. That gives nine channels. Each one has a different topology and different backgrounds, so each is a separate analysis with its own classifier.

I was the primary analyst for the 3-lepton channel. Its dominant signal is the four-W decay mode. If three of the four W bosons decay to an electron or muon and a neutrino, and the fourth decays to quarks, the event can enter our three-lepton channel. Other Higgs decay modes can populate that same channel. It is the dark box in the channel map, and the second row of the limit plot on the right. Among the six multilepton channels it has the best expected limit. I introduced a boosted decision tree there. That step alone improved the expected sensitivity by a factor of 2.8 over a cut-based selection. Compared with the previous ATLAS search, published in 2019 with the first 36 inverse femtobarns, the expected limit in this channel improved from 270 to 29 times the Standard Model: about a factor of ten, with more data and better lepton identification supplying the rest.

The bottom row is the combination of all nine channels. We exclude a Higgs pair rate above 17 times the Standard Model prediction, and the self-coupling is constrained to lie between minus 6.2 and 11.6 times its Standard Model value.

After my PhD I became Analysis Contact for the follow-up search with Run 2 and part of Run 3, so I now lead the whole analysis, a team of about 40 physicists. Seeing all nine channels side by side showed me two things. Developing classifiers separately across channels means that similar event features are learned repeatedly. And in the channels with hadronic taus, the upper two rows of the top figure, few simulated signal events survive the selection, so those classifiers have little to learn from. I will come back to both in a moment.
-->
