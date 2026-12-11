# AI for Physics: From Higgs Boson Studies to Foundation Models

SJTU seminar, 16 December 2026

## Abstract

Higgs-pair searches and Higgs boson studies in the WW channel highlight two challenges at the LHC: limited training data in individual channels and incomplete event reconstruction when neutrinos escape detection. These challenges motivate two questions: what can we learn once and reuse across analyses, and what can we infer from incomplete observations?

I will then present EveNet, an event-level foundation model pretrained on 500 million simulated collisions and reported in *Nature Machine Intelligence*. I will show how a shared representation can be adapted to different analysis tasks and discuss how generative models can reconstruct invisible particles while preserving the distributions and correlations needed for physics measurements. An application to archival DELPHI data at LEP will illustrate how this approach can be adapted to a different collider and experiment.

I will close with an AI4Physics outlook: testing what collider pretraining can transfer to neutrino experiments and cosmology, and exploring whether these representations could help scientific world models infer physical states from partial observations.

## Proposed seminar flow

The five content blocks use the speaker's allocations. The remaining 10% is provisionally available for opening, transitions, closing and timing margin.

### 1. From the Run 2 three-lepton channel to the full HH multilepton analysis · 10%

- PhD: use the published Run 2 channel map and combined limit. Identify the three-lepton channel as the speaker’s responsibility and the most sensitive of the six multilepton channels.
- Postdoc: as analysis contact, the speaker now leads the full Run 2 + partial Run 3 HH multilepton analysis. Comparing channel strategies revealed duplicated development effort and limited simulated signal training samples in several channels. The analysis is ongoing. Discuss the coordination experience and use the public Run 2 result for physics context.
- Transition: “What can we learn once across channels while keeping the selections and final discriminants specific to each analysis?”

### 2. Two recurring problems in multilepton analyses · 5%, one slide

Move from the full HHML analysis to the separate NRML convenor role for the HWW example. On the slide, place a leptonic H→WW event beside the HHML channel diagram. In HHML the labels and signal samples are split across channels. In H→WW→ℓνℓν, missing transverse momentum constrains the sum of the neutrino transverse momenta, while individual neutrino momenta admit multiple solutions. End on the two questions from the abstract.

### 3. EveNet · 55%

| Proposed beat | Material and purpose |
|---|---|
| From one collision to an event representation | Follow one event from reconstructed objects to contextual particle features. Explain which features can be reused, where analysis-specific choices enter, and your role in initiating and leading EveNet. |
| What can 500 million simulated collisions teach a model? | Explain what is known in simulation, which relationships are available for supervision and what self-supervision contributes. Reuse the CCNU architecture and pretraining figures. |
| Does sharing help a small channel? | Use a low-statistics search benchmark and show the comparison with training from scratch at matched target sample size. The new analysis supplies its own labels and selection. Add the CMS Open Data Υ example as a real-data test. |
| What can we infer when neutrinos escape? | Return to the H→WW sketch, then use a clearly identified reconstruction benchmark to show conditional samples for the same visible event. Explain why event-level residuals, ensemble distributions and downstream correlations test different properties. Label any follow-up results separately from the published EveNet benchmarks. |
| What survives in the physics observable? | Use one published downstream quantum-correlation observable and the tested systematic variations. Read the observable and its uncertainty with the audience. Close the loop on both questions from the opening. |

### 4. A different collider and detector · 5%, one slide

LHC pretraining → adaptation to LEP/DELPHI observables → τ-pair spin measurement. Use the CCNU DELPHI scaling plot with the pretrained and scratch curves. Call out where pretraining helps as the DELPHI training sample is reduced. Name the spin-density matrix as the measurement target. The 17 December TDLI seminar is the venue for decay-mode reconstruction, angular analyses and fit results.

### 5. How far can collider pretraining transfer? · 15%

- **Neutrino experiments.** Start with neutrino energy reconstruction, where a new detector and observation process test whether the encoder can still extract useful relationships among measurements.
- **Cosmology.** Change the physical system and scale. OmniCosmos adapted OmniLearned to cosmological parameter and velocity prediction. Use this as an independent precedent and describe the test you would run with EveNet.
- **The controlled comparison.** For each task, match architecture, target-domain samples, splits and evaluation. Vary the target sample size and compare collider initialization with training from scratch. End with the longer-term question of whether such representations could help a scientific world model infer a system's state from partial observations.

## Source material

- [Research statement](../../../Desktop/Work/AP_Application/research-statement/research_statement.tex)
- [CCNU seminar sequence](../../../EveNet-Presentation/CCNU_Seminar/slides.md)
- [Published EveNet paper](https://doi.org/10.1038/s42256-026-01322-9)
- [OmniCosmos](https://journals.aps.org/prxintelligence/abstract/10.1103/85gr-9vw6)
