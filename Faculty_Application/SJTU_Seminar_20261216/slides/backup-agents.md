---
layout: model
---

# Backup · Agents for collider analysis

::subtitle::

Three systems from 2026 · they answer different questions

::stage::

<div class="agt">
<div class="h"></div>
<div class="h"><b>JFC</b><i>MIT · arXiv:2603.20179</i></div>
<div class="h"><b>Dr.Sai</b><i>IHEP, BESIII · arXiv:2604.22541</i></div>
<div class="h me"><b>EveAgent</b><i>arXiv:2612.19233 · my preprint</i></div>

<div class="q">The agent produces</div>
<div>the full conventional analysis, written from scratch</div>
<div>configurations for expert templates in the BESIII software</div>
<div class="me">a fine-tuned foundation model, joined to standard tools</div>

<div class="q">The physicist decides</div>
<div>at one gate, before unblinding</div>
<div>the key parameters of the plan</div>
<div class="me">the plan, before anything runs</div>

<div class="q">Results are checked by</div>
<div>a panel of reviewer agents at every phase</div>
<div>a reflection agent, with retries</div>
<div class="me">an independent agent that recomputes blind</div>

<div class="q">Shown on</div>
<div>real open data: ALEPH, CMS · one new measurement</div>
<div>simulation: ten J/ψ branching fractions · eight language models compared</div>
<div class="me">simulation: top-quark entanglement, a charged Higgs search</div>
</div>

<p class="agt-n"><b>The difference</b> · the other two automate a conventional analysis. EveAgent gives the agent a pretrained physics model, so no network is built per analysis.</p>
<p class="agt-n next"><b>Not yet in EveAgent</b> · real data and systematic uncertainties</p>

<style>
.agt { display:grid; grid-template-columns:150px repeat(3,minmax(0,1fr)); column-gap:18px; margin-top:4px; font-size:14px; line-height:1.35; color:var(--model-fg); }
.agt > div { padding:9px 0; border-bottom:1px solid var(--model-line); }
.agt .h { padding:0 0 7px; border-bottom:1.5px solid var(--model-fg); }
.agt .h b { display:block; font-size:17px; font-weight:700; }
.agt .h i { display:block; font-style:normal; font-size:11px; color:var(--model-muted); }
.agt .q { font-size:12.5px; font-weight:600; color:var(--model-muted); }
.agt .me, .agt .h.me b, .agt .h.me i { color:var(--mine-text); }
.agt .me { font-weight:600; }
.agt-n { margin:14px 0 0; font-size:14.5px; line-height:1.45; color:var(--model-fg); }
.agt-n.next { margin-top:6px; color:var(--model-muted); }
</style>

<!--
These three systems answer different questions.

JFC, from MIT, asks how far an agent can go alone. It gets one sentence, and it writes the whole conventional analysis: selection, backgrounds, systematic uncertainties, the fit and the note. Review is done by other agents, and the physicist comes in once, before unblinding. It is shown on real open data from ALEPH and CMS.

Dr.Sai, from IHEP, works inside the BESIII software. The experts wrote templates and a small language for analyses, and the agent fills them in. They tested it carefully: ten branching fractions on simulation, and eight language models compared.

EveAgent asks a different question: what if the agent has a pretrained physics model? Then it does not build a classifier or a neutrino reconstruction for each analysis. It adapts one model. The physicist approves the plan before anything runs, and a separate agent recomputes the main result without seeing the first answer.

What we have not done yet is real data and systematic uncertainties. On that, the other two are ahead.
-->
