---
layout: forum
class: p4g
part: 4
cols: 1fr 1fr
---

# A concrete target on the way: learn Geant4

::left::

## Geant4: how particles pass through matter

- the standard simulation toolkit, used across particle physics and beyond (space, medical physics)
- each experiment describes its geometry and materials; Geant4 does the rest
- it is the slowest step in simulation for large experiments

## Today's fast simulations learn one detector each

- many generative models, compared in a community challenge (CaloChallenge: 31 submissions)
- each is trained for a single detector; a new detector needs a new model

::right::

## My target: one model for any geometry

<div class="ladder">
<p><span>1</span><b>one detector</b><small>reproduce its Geant4 showers, checked against test-beam data</small></p>
<p><span>2</span><b>many geometries and materials</b><small>one model, told the geometry as input</small></p>
<p class="end"><span>3</span><b>a detector it never saw</b><small>predict it without retraining</small></p>
</div>

## What it would change

- design of new experiments: try many detectors quickly
- reconstruction that knows the detector, with a differentiable simulator
- a model that **knows** how particles cross a given detector

::message::

A model that absorbs Geant4 **understands particles in matter**, for every experiment

<style>
.ladder { display:grid; gap:6px; margin:2px 0 4px; }
.ladder p { display:grid; grid-template-columns:26px 1fr; column-gap:10px; padding:6px 12px; border:1px solid var(--hairline); border-radius:8px; }
.ladder span { grid-row:span 2; align-self:center; display:grid; place-items:center; width:24px; height:24px; border-radius:50%; font-size:13px; font-weight:700; color:var(--paper); background:var(--muted); }
.ladder b { font-size:15px; color:var(--ink); }
.ladder small { font-size:12.5px; color:var(--muted); }
.ladder .end { border:1.5px solid var(--sjtu); background:color-mix(in srgb, var(--sjtu) 5%, transparent); }
.ladder .end span { background:var(--sjtu); } .ladder .end b { color:var(--sjtu); }
</style>

<!--
On the way, a concrete and checkable target: learn Geant4.

Geant4 is the standard toolkit for simulating how particles pass through matter. It is used across particle physics and beyond, in space and medical physics. Each experiment describes its geometry and materials, and Geant4 does the rest. For large experiments it is the slowest step of the simulation.

Fast simulations with machine learning already exist; a community challenge compared 31 of them. But each is trained for one detector, and a new detector needs a new model.

My target is one model for any geometry. First, reproduce one detector, checked against test-beam data. Then many geometries and materials, with the geometry given as input. Finally, a detector the model never saw.

If that works, it changes how experiments are designed, since many detectors can be tried quickly; it allows reconstruction with a differentiable simulator; and it gives a model that knows how particles cross a given detector.
-->
