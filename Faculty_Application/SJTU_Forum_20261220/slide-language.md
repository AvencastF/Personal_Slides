# English on the SJTU seminar slides

Working editorial guide for *AI for Physics: From Higgs Boson Studies to Foundation Models*. The speaker's title and abstract set the scope and voice. The outline records the argument. Its working headings can be rewritten for projection.

## Faculty seminar perspective

Use earlier talks for analysis facts, figure explanations and the speaker’s voice. Select details by the research judgment they help the audience examine. For HHML, distinguish three roles and their scientific scope. The Run 2 three-lepton channel establishes the speaker’s PhD contribution to the published search. As analysis contact for Run 2 + partial Run 3, the speaker now leads the full HHML analysis. Attribute the observations about repeated work, limited training samples across channels and the motivation for harmonization to that leadership experience. The separate NRML convenor role introduces HWW and incomplete event reconstruction. Use published Run 2 results when quoting limits.

EveNet is where the speaker can state the research question he chose to pursue, his role in initiating the project, and how the team tested it. Keep technical result pages focused on the evidence. In the outlook, identify one comparison a future group could carry out and what its outcome would teach us.

## The speaker’s analysis voice

Use the dissertation slides and their notes together. The slide names the analysis object or displays the comparison. The speaker explains why the comparison was needed and what decision followed. Use the UW talk to identify the channel and verify the speaker’s personal contribution. In the faculty seminar, explain the research decision that grew out of that experience.

- **Start wide, then pick one channel.** The defence moves from nine orthogonal categories to the three-light-lepton channel (slides 14–15). Explain the classification principle once, then introduce the physics of the chosen channel. A list of nine names is useful only if the audience needs all nine.
- **Name the analysis step on screen. Explain the reason aloud.** On slides 16–18, the dominant prompt background is introduced before the WZ control region and the check of the jet multiplicity modelling. Write the note in that causal order. Short titles such as *Background composition* work when the channel is already clear.
- **Use “I” for a specific contribution and “we” for the analysis.** UW slide 2 identifies the speaker as the primary analyst for the three-lepton channel. Defence slide 29 describes the variables the speaker tested in a different channel. Keep the process and channel attached to each claim. A convenor can describe a recurring analysis problem without implying authorship of the analysis.
- **Separate the purpose of a method from the size of a result.** The three-lepton analysis already used a boosted decision tree. The motivation for EveNet is the limited simulated signal available to train separate high-capacity models. When quoting a historical improvement, identify its baseline and all material contributions. Defence slide 23 credits luminosity, object selection and the multivariate analysis. Use the public paper for Run 2 limits and distinguish a channel result from the combination.
- **Give the audience one concrete action per spoken passage.** Explain a lepton label, identify which background a control region constrains, or compare two curves. A short pause after a physical question gives the audience time to look at the figure.

Reference talks: [dissertation defence, slides 14–23 and 28–29](</Users/avencastmini/Library/CloudStorage/OneDrive-Personal/SJTU/dissertation/final.pptx>) and [UW presentation, slide 2](</Users/avencastmini/Library/CloudStorage/OneDrive-Personal/SJTU/Postdoc/uw.pptx>).

## HH lecture reference

In Katharine Leney’s *Seeing double (Higgs bosons)*, pp. 5–22 link the unknown shape of the potential to a measurable coupling. Pages 125–129 start with the particles in the detector, explain why W and tau decays populate the same final states, then show the discriminants and the combined limit. Use her process headings “HH production at the LHC” and “HH → multilepton results” where they describe the figure. In notes, give the reason for the selection before introducing the classifier. Use the published HHML paper for numbers and the speaker’s own account for his roles. [Lecture PDF](</Users/avencastmini/Library/CloudStorage/OneDrive-Personal/SJTU/ATLAS/ATLAS_Lectures/ATLAS_HH_KLeney.pdf>)

## What belongs on the screen

| Element | Editorial decision | Example |
|---|---|---|
| Analysis overview | Name the process, final state or analysis choice. A short noun phrase is usually sufficient. | Event categories in the Run 2 Higgs-pair search |
| Method | Name the operation and the physics object it acts on. | Conditional sampling of neutrino momenta |
| Figure | Use the quantity and comparison as the heading. A result sentence works when the figure establishes the claim. | Classification error versus DELPHI training sample size |
| Figure annotation | Point to a feature of the plot and give its interpretation. Include the relevant regime or baseline. | With small DELPHI training samples, the LHC-pretrained model has a lower error than the model trained from scratch. |
| Transition | A direct question works when the next slide answers it. The speaker can usually ask it aloud. | Which parts of the reconstruction can the channels share? |
| Outlook | Name a test, the baseline and the outcome to evaluate. Use future tense for planned work. | Compare collider pretraining with random initialization at fixed architecture and target sample size. |

Use sentence case for technical headings. Keep the approved capitalization of the talk title. Put a qualification beside the result when it changes the interpretation. Move derivations, chronology and verbal transitions to the speaker notes when the display already carries the point.

Use footnotes for paper citations unless the speaker requests another use. Put notation, data-taking conditions and essential qualifications beside the figure or in the body. Omit the citation footer when there is no reference.

## Drafting and review

1. Start with the figure, paper caption, analysis note, or an explicit statement by the speaker. Record the source and the exact point the slide needs to establish. Use the collaboration's names for channels, observables, baselines and systematic variations.
2. Draft a title and only as much on-screen text as the audience needs to read the figure or understand the method. Read the title and callout together. If they repeat each other, use the space for a missing condition or remove the callout.
3. Check the physics. For a result, identify the sample, observable, comparison, direction and scope. Include the confidence level or uncertainty where relevant. Keep observed data, simulation, expected sensitivity and proposed studies distinguishable. If a figure supports only an observable comparison, use that comparison as the heading.
4. Check the voice. Read each line aloud as if pointing at the plot in a seminar. Replace broad adjectives with the quantity or decision they stand for. Give personal contributions in the first person with the specific channel or task. Attribute collaboration results to the collaboration.

## Terminology for this talk

- **Statistics.** Small simulated signal training samples limit what can be learned in a given channel. Low expected signal yield is a separate limitation on the physics analysis. Say which one matters.
- **Invisible particles.** In the dileptonic WW example, missing transverse momentum constrains the vector sum of the two neutrino transverse momenta. The individual momenta are underconstrained. Introduce the conditional distribution only after explaining that ambiguity.
- **Transfer.** Specify the pretraining data, the target task, and how the model is adapted. A DELPHI classification-error plot supports a statement about decay-mode classification. A claim about spin sensitivity needs the spin analysis.
- **Performance.** Use the metric reported in the source, such as pairing efficiency, mass resolution, median expected upper limit, or local significance. An improvement in one metric does not establish improvement in the others.
- **Notation.** Expand an unfamiliar group acronym on first use if the name matters to the argument. Use the notation printed on the actual figure for kinematic variables and fit parameters. Use “missing transverse momentum” in prose and distinguish the vector from its magnitude when writing the constraint.

## Reusable drafting instruction

> Write English slide copy for an experimental particle physics seminar. Use the supplied figure, caption and speaker's point as the factual basis. Give a concise title, any essential figure annotation, and a separate spoken transition if needed. Retain the source terminology, baseline and qualifiers. If evidence for a stronger claim is missing, flag that in the drafting notes and use a descriptive title. Preserve the speaker's approved wording wherever it already works.

## Reference examples

- The speaker's [abstract and outline](outline.md) establish scope and voice.
- The [ATLAS Run 2 Higgs-pair paper](https://arxiv.org/abs/2405.20040) supplies process, final-state and statistical terminology.
- The [EveNet paper](https://arxiv.org/abs/2601.17126) supplies model, pretraining and downstream-task terminology.
- The [CCNU scaling slide](../../../EveNet-Presentation/CCNU_Seminar/slides/delphi-scaling.md) supplies the DELPHI comparison used above.
