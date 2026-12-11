# SJTU seminar opening · English wording draft

The three pages below follow the title slide.

## 1. Probing the Higgs self-coupling with Higgs boson pairs

**On-slide text**

- Higgs pair production probes the trilinear Higgs self-coupling, which governs the cubic term in the Higgs potential around the electroweak vacuum.
- ATLAS Run 2 HH multilepton search (HHML) · 140 fb⁻¹ at 13 TeV
- Nine orthogonal subchannels combined · 95% CL upper limit on the HH cross section: 17 × SM observed, 11 × SM expected

**Speaker notes**

Does the Higgs potential have the shape predicted by the Standard Model? Producing two Higgs bosons in the same collision lets us probe its cubic term. New physics can change the Higgs self-coupling. In some models, the same changes to the Higgs sector also alter how electroweak symmetry broke as the early universe cooled.

My PhD work was part of the ATLAS Run 2 HHML search. We combined six multilepton subchannels and three with two photons and additional leptons. I was the primary analyst for the three-lepton subchannel, the most sensitive of the six multilepton subchannels. One of my tasks was to separate the HH signal from WZ production. We trained a boosted decision tree for that final state. The limit shown here comes from all nine subchannels.

## 2. Nine subchannels in the HHML search

**On-slide text**

- Each Run 2 subchannel was an analysis in its own right, with its own event selection, background estimates and signal extraction.
- Classifier development was repeated across subchannels. In several, few simulated signal events survived the selection.
- Ongoing HHML search with Run 2 and partial Run 3 data · Analysis Contact for the full search

**Speaker notes**

After my PhD, I became Analysis Contact for the HHML search with Run 2 and part of the Run 3 data. I now lead the analysis across all subchannels. Looking across them, I could see both why they needed different strategies and where we were repeating the same work. A classifier trained against WZ in the three-lepton final state answers a very specific question. Another subchannel has a different mix of backgrounds, but its classifier still has to learn how the momenta and angles of the reconstructed particles are related.

In several subchannels, the signal sample left after selection is small for training a more expressive model from scratch. That raised a question for me. Could we learn those particle correlations once, from a much larger simulation sample, and let each subchannel use them to build its own signal discriminant?

## 3. What can we reconstruct in H → WW* → ℓνℓν?

**On-slide text**

- The opening angle between the charged leptons carries information about the W spin correlations.
- Missing transverse momentum constrains the vector sum of the two neutrinos’ transverse momenta. The individual W rest frames are underconstrained.
- Can we infer the neutrino momenta while preserving the angular correlations?

**Speaker notes**

As convenor of the ATLAS Non-resonant Multileptons subgroup, I encountered a second question in H → WW*. Here we want to study how the Higgs couples to W bosons. Some of the spin information is already visible in the angle between the two charged leptons. To study the decay angles in the individual W rest frames, we also need the neutrino momenta. Many pairs of neutrino momenta are consistent with the same measured event. Can we sample those possibilities and recover the angular distributions across events?

These are the two questions I brought to EveNet. For HHML, can pretraining improve signal discrimination in a subchannel with little simulated signal? For H → WW*, can a generative model infer invisible momenta accurately enough to study spin correlations? I’ll start with what EveNet learns from simulated collisions, then show how we evaluated the pretrained model on downstream tasks.

## Source notes for drafting

- Page 1: defence slides 13–15 for the channel grouping, UW slide 2 for the speaker's role, published Run 2 result for luminosity and the combined limit. [ATLAS publication](https://arxiv.org/abs/2405.20040)
- Page 2: the speaker’s account of leading the ongoing Run 2 + partial Run 3 analysis as analysis contact supplies the cross-channel perspective. Use the published Run 2 channel map as an illustration if needed, with its Run 2 label. Quote physics results only from the published analysis on page 1.
- Page 3: the speaker's abstract and CV establish the transition from HHML to the subgroup perspective. The HWW example assumes the two neutrinos are the only invisible particles. [Seminar abstract](outline.md) · [Postdoctoral roles](/Users/avencastmini/CV/resume/Experience_Postdoc.tex)

- Higgs potential and electroweak thermal history: [CERN report, section 11.2](https://cds.cern.ch/record/2651294/files/CERN-ACC-2018-0056.pdf#page=110)
