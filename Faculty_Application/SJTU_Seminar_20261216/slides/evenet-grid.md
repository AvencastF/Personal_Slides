---
layout: model
---

# Test 1 · Mass grid search

::subtitle::

Pretraining pays where examples are scarce · 121 mass hypotheses · <LaTeX formula="X\to YH\to b\bar b\,WW^*" /> · CMS full detector simulation

::stage::

<HowSteps :steps="['<strong>One</strong> pretrained model', 'Fine-tune it <strong>121 times</strong>, once per assumed mass', 'Only <strong>1,000 to 10,000</strong> signal examples each', 'Compare the search sensitivity']" />

<div class="gridfig">
<figure><div class="clip"><img src="/evenet/grid_sic_individual.svg" alt="Search sensitivity of EveNet and baselines at each of 121 mass hypotheses; a colour strip marks the best model at each point"></div><figcaption>Sensitivity (max SIC, <a href="https://doi.org/10.1007/JHEP04(2011)069">JHEP 04 (2011) 069</a>) at each of the 121 mass hypotheses. Strip: the best model.</figcaption></figure>
<div class="key">
<p class="k full"><i></i><b>Pretrained EveNet</b></p>
<p class="k scratch"><i></i>Same network, no pretraining</p>
<p class="k tools"><i></i><i></i><span>Boosted trees (XGBoost) and TabPFN, a tabular foundation model<br><a href="https://doi.org/10.1038/s41586-024-08328-6">Nature 637 (2025) 319</a></span></p>
<p class="note">A new signal, and a more realistic detector than the model was pretrained on.</p>
</div>
</div>

<div class="stats">
<div><b>+50%</b><span>average SIC over the <em>same network without pretraining</em></span></div>
<div><b>+20%</b><span>over boosted trees and <em>+10%</em> over TabPFN: without pretraining the network <em>loses</em> to both</span></div>
<div><b>3×</b><span>fewer training steps to reach its best</span></div>
</div>

<style>
.gridfig { display:grid; grid-template-columns:1fr 232px; gap:22px; align-items:center; }
.gridfig .clip { aspect-ratio:1500/518; overflow:hidden; }
.gridfig .key p { margin:0 0 9px; font-size:14px; line-height:1.25; color:var(--model-fg); display:flex; align-items:center; gap:7px; }
.gridfig .key i { flex:none; width:16px; height:4px; border-radius:2px; }
.gridfig .k.full i { background:#0072b2; height:5px; } .gridfig .k.full b { color:#0072b2; }
.gridfig .k.scratch i { background:#e69f00; }
.gridfig .k.tools i { background:#009e73; } .gridfig .k.tools i + i { background:#cc79a7; margin-left:-4px; }
.gridfig .key a { font-size:12.5px; }
.gridfig figcaption a { font-size:inherit; }
.gridfig .key .note { display:block; margin-top:13px; padding-top:10px; border-top:1px solid var(--model-line); font-size:13px; color:var(--model-muted); }
.stats { display:grid; grid-template-columns:1fr 1.35fr .9fr; gap:26px; margin-top:13px; padding-top:12px; border-top:1.5px solid var(--model-fg); }
.stats div { display:flex; align-items:center; gap:12px; }
.stats b { font-size:38px; line-height:1; font-weight:700; letter-spacing:-.04em; color:var(--task-cls); white-space:nowrap; }
.stats span { font-size:14.5px; line-height:1.28; color:var(--model-fg); }
</style>

<!--
The first test goes back to what I described in the Higgs pair search: many related tasks, and little data for each. Can a model that was trained once help?

Imagine a search for a new heavy particle whose mass is unknown. We have to repeat the search for every mass we consider: here, 121 combinations of two masses. Each one is its own classification problem, signal against background, and for each we have only one to ten thousand simulated signal examples. That is the situation of the hadronic tau channels I showed earlier: many related tasks, little data for each.

So the experiment is the one in the strip at the top. We take the one pretrained model and fine-tune it 121 times, once for each mass. Then we compare the search sensitivity with other methods. Two things make it harder: this signal does not appear anywhere in the pretraining sample, and the detector simulation is the full CMS one, more realistic than what the model was pretrained on.

In the figure, each point along the horizontal axis is one of the 121 mass hypotheses, and the height is the sensitivity. The measure is a standard one: the fraction of signal the classifier keeps, divided by the square root of the fraction of background it keeps, at its best working point. It is the factor by which the classifier improves the significance of a search. Dark blue is the pretrained model. Yellow is exactly the same network trained from scratch. Green and pink are the standard tools: boosted decision trees, and TabPFN, a foundation model for tabular data published in Nature last year. The coloured strip underneath shows which method is best at each point, and it is almost entirely blue. The lighter blue is a control pretrained with classification only.

The three numbers at the bottom are the result. The pretrained model is about 50 percent more sensitive than the same network without pretraining, about 20 percent above boosted trees, and about 10 percent above TabPFN. Without pretraining, this network is below both: on so few examples a large model cannot compete. With pretraining it wins, and it gets there in a third of the training steps.

So the gain from the foundation model appears exactly where each task has little data.
-->
