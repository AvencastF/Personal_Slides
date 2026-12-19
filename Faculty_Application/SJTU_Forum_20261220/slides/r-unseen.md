---
layout: forum
class: runs
part: 3
---

# Tests 3 and 4: new tasks, against specialised models

::left::

<p class="qt"><span>Test 3</span>Adapts to a signal it never saw</p>

- an exotic Higgs decay, $H\to aa\to 4b$
- compared with **SPANet**, a transformer built and trained for this task <span class="rf">Commun. Phys. 7 (2024) 139</span>

<HBars :max="4.4" note="search sensitivity, higher is better" :rows="[['SPANet, task-specific', 1.4, '1.4', 'ref'], ['EveNet, from scratch', 1.6, '1.6', 'scratch'], ['EveNet', 4.1, '4.1', 'fm']]" />

<p class="tk">EveNet: <b>2.9×</b> the sensitivity of the specialised model</p>

::right::

<p class="qt"><span>Test 4</span>Infers what is not observed</p>

- an invisible quantity from a partial observation: the two neutrinos in top-quark pairs, needed for the entanglement observable $\Delta$
- trained with only **1.5%** of the examples:

<HBars :max="6" note="uncertainty on Δ, lower is better" :rows="[['EveNet from scratch, 1.5% of data', 5.58, '5.58%', 'scratch'], ['Published method', 5.26, '5.26%', 'ref'], ['EveNet, 1.5% of data', 3.88, '3.88%', 'fm']]" />

<p class="tk">With <b>1.5%</b> of the data, EveNet is already better than the published method</p>

::message::

<span class="ck">✓</span>**Generalises to new tasks**: EveNet beats a specialised transformer, and infers the invisible with little data

<style>
:global(.runs .body) { margin-top:4px; column-gap:40px !important; }
.qt { margin:0 0 4px; font-size:17px; font-weight:700; line-height:1.25; color:var(--sjtu); }
.qt span { display:inline-block; margin-right:8px; padding:1px 8px; border-radius:4px; font-size:11px; letter-spacing:.1em; text-transform:uppercase; color:var(--paper); background:var(--sjtu); vertical-align:2px; }
.rf { font-size:11.5px; color:var(--muted); white-space:nowrap; }
.tk { margin:22px 0 0; padding:9px 14px; font-size:15px; line-height:1.3; color:var(--ink); border-left:3px solid var(--sjtu); background:color-mix(in srgb, var(--sjtu) 5%, transparent); }
.tk b { font-size:22px; color:var(--sjtu); }
:global(.runs .hb) { margin-top:22px; gap:14px !important; }
:global(.runs .hb .r) { font-size:15px !important; grid-template-columns:240px 1fr 66px !important; }
:global(.runs .hb .t) { height:22px !important; }
:global(.runs .hb b) { font-size:18px !important; }
</style>

<!--
Two more tests, each against a specialised model.

Test three: a signal the model never saw in pretraining, an exotic Higgs decay into four b quarks. The comparison is SPANet, a transformer built and trained specifically for this task, and the best published model for it. SPANet reaches a sensitivity of 1.4; the same network as ours, trained from scratch, 1.6; pretrained EveNet, 4.1. Almost three times the specialised model. This is the point of the definition earlier: the architecture is similar; the pretraining makes the difference.

Test four is an example of inferring an invisible quantity from a partial observation: the neutrinos. In top-quark pairs two neutrinos escape; the model infers them, and we measure the entanglement observable. What if training examples are scarce? With only 1.5 percent of them, the model trained from scratch gives an uncertainty of 5.6 percent, worse than the published method at 5.3. The pretrained model gives 3.9: with 1.5 percent of the data it is already better than the published method. With all the data it reaches 3.3.
-->
