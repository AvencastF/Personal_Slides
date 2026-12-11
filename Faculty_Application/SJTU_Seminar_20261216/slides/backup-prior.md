---
layout: model
---

# Backup · Is the entanglement put in by the model?

::subtitle::

<LaTeX formula="Z\to\tau^+\tau^-" /> in DELPHI data · the neutrino model is trained on simulation: does its assumption decide the answer?

::stage::

<PriorTest />

<div class="roomy" style="margin-top:14px">

- **The test**: train the neutrino model on taus *without* spin correlations
  - the expected sensitivity does not change
- **Why**: the spin coefficients come from a *fit*, not from the sampled neutrinos
  - simulated templates pass through the same inference as the data
  - what the model assumes pulls both sides equally, and cancels
- **Closure**: pseudo-experiments with known input return it
  - residual bias at most 0.2σ, in the two longitudinal polarisations only

</div>

<!--
This is the test behind the one line on the results slide.

The worry is simple. The neutrinos are not measured: they are sampled by a model trained on simulation, and that simulation contains the Standard Model spin correlations. So perhaps the model simply returns what it was taught.

To test it we produced a second simulation, with Pythia, in which the spin correlations between the two taus are switched off, and a third with them switched on, from the same generator. We trained a neutrino model on each, and ran the same analysis. The expected significance for entanglement and for the CHSH value is the same in all three cases.

The reason is the way the result is extracted. We do not compute the spin correlations from the sampled neutrinos and quote them. We fit the data with templates from simulation, and those templates go through exactly the same model as the data. If the model pulls the neutrinos towards what it saw in training, it pulls the templates in the same way. We do see that pull in the raw quantities: with the spin-off model they are smaller. But it is absorbed in the fit.

Finally, pseudo-experiments generated with known coefficients return them. The only residual bias is at most 0.2 sigma, in the two longitudinal polarisations, and it is documented.
-->
