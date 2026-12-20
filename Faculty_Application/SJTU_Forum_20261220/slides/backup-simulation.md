---
layout: forum
class: bsim
part: 4
---

# Backup: what if the simulation is imperfect?

::top::

<p class="lead">It matters, and we never assume it is perfect. HEP's advantage is that the mismatch is <b>measured</b>, and a foundation model makes it easier to handle</p>

::left::

## Why a foundation model helps

- **Pretraining** only teaches the general structure of events, not the final answer
- **Fine-tuning** can use real data, even without labels: the self-supervised part needs none
- **The final result** is calibrated on data, with the mismatch carried as a systematic uncertainty

## How the field handles it

- calibrate on data; propagate simulation uncertainties to the result
- train to be robust to it: the FAIR Universe HiggsML challenge <MyPaper inline j="NeurIPS 2025" r="co-organiser" />

::right::

## Evidence from EveNet

<div class="ev">
<p><b>Generic detector simulation, then real CMS data</b><span>pretrained without the real detector, still 7.6σ in Test 2</span></p>
<p><b>Self-supervised pretraining alone: 7.4σ</b><span>the part that needs no labels can learn from data itself</span></p>
<p><b>LEP: a different detector and energy</b><span>a much larger mismatch than usual, and it still transferred</span></p>
<p><b>DELPHI, spin correlations switched off in training</b><span>same expected result: the training simulation does not put in the answer</span></p>
</div>

::message::

Simulation is never perfect: HEP **measures** the mismatch, and EveNet **transferred across** it

<style>
:global(.bsim .body) { padding-top:12px !important; }
.lead { margin:0; padding:7px 14px; font-size:15px; line-height:1.35; color:var(--ink); border-left:3px solid var(--sjtu); background:color-mix(in srgb, var(--sjtu) 5%, transparent); }
.lead b { color:var(--sjtu); }
.ev { display:grid; gap:7px; }
.ev p { margin:0; padding:7px 12px; border:1px solid var(--hairline); border-radius:8px; }
.ev b { display:block; font-size:14.5px; color:var(--sjtu); }
.ev span { display:block; font-size:13px; line-height:1.3; color:var(--ink); }
</style>

<!--
Simulation is never perfect, and we never assume it is. The claim on the earlier slide is that the mismatch is measured, not absent.

A foundation model makes this easier. Pretraining only teaches the general structure of events. Fine-tuning can use real data, even without labels, because the self-supervised part needs none. And the final result is calibrated on data with the mismatch as a systematic uncertainty, as in any analysis.

The evidence from EveNet: pretrained on a generic detector simulation, it reached 7.6 sigma on real CMS data. Self-supervised pretraining alone gave 7.4 sigma. At LEP it transferred to a different detector and energy. And for DELPHI, training with the spin correlations switched off gives the same expected result, so the training simulation does not put the answer in.

The field's general tools: calibration on data, propagating simulation uncertainties, and training that is robust to them, which is exactly what the FAIR Universe HiggsML challenge that I co-organised benchmarks.
-->
