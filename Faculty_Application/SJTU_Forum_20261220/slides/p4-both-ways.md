---
layout: forum
class: p4b
part: 4
clicks: 2
---

# Stage 2: what does it mean to know the physics?

::top::

<BothWays :step="$clicks" />

::left::

## Today: a separate tool for each arrow

- event generators, Geant4, reconstruction software, unfolding
- each built and validated on its own, by different people

::right::

## Already in EveNet, at small scale

- **forward**: it generated realistic background events (Test 2)
- **inverse**: it inferred the invisible neutrinos (Test 4, LEP)

::wide::

<p class="ms"><span>Milestone</span><b>Learn Geant4, and invert it</b>: how particles cross matter, for any detector geometry given as input; checked against Geant4 and test-beam data. Pay-off: fast simulation, reconstruction that knows the detector, and the design of new experiments</p>

::message::

Knowing physics: **forward and backward in one model**, with Geant4 as the hardest test

<style>
:global(.p4b .top) { padding-top:14px !important; }
:global(.p4b .body) { padding-top:16px !important; }
.ms { margin:0; padding:8px 14px; font-size:14px; line-height:1.38; color:var(--ink); border:1.5px solid var(--sjtu); border-radius:8px; }
.ms span { display:inline-block; margin-right:8px; padding:1px 8px; border-radius:4px; font-size:10.5px; letter-spacing:.1em; text-transform:uppercase; color:var(--paper); background:var(--sjtu); vertical-align:2px; }
.ms b { color:var(--sjtu); }
</style>

<!--
So what does it mean for a model to know the physics? I propose a working definition we can test.

Our field has a chain. From a theory, event generators produce the true particles. Geant4 then follows them through the matter of the detector, and gives the signals we record. That is the forward direction: simulation and generation.

[click] And we go backward: reconstruction turns signals into particles, and inference or unfolding turns particles into a statement about the theory. That is the inverse direction.

[click] A model that knows the physics should do both directions, in one model, consistently.

Today each arrow is a separate tool, built and validated on its own. EveNet already does a little of both: it generated realistic background events in Test 2, and inferred the invisible neutrinos in Test 4 and at LEP.

The concrete milestone is Geant4: learn how particles cross matter, for any detector geometry given as input, and invert it. It can be checked against Geant4 itself and against test-beam data. The pay-off is fast simulation, reconstruction that knows the detector, and a quicker way to design new experiments. Geant4 is the hardest and best-validated part of the chain, so it is the right test.
-->
