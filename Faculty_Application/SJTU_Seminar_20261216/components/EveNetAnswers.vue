<script setup>
// Closing slide of the EveNet block: the two questions of the opening slide, restated in full, each with its evidence.
// Numbers: EveNet paper, Nat. Mach. Intell. 8 (2026) 1682.
defineProps({ step: { type: Number, default: 0 } })
const cols = [
  { k: 'qa', q: 'What can we learn once and reuse across analyses?',
    a: ['One pretrained model, reused across analyses.', 'The gain is largest where data are scarce.'],
    rows: [
      { tag: 'Mass grid search', n: '+50%', d: 'sensitivity over 121 searches with few examples' },
      { tag: 'Convergence', n: '3×', d: 'fewer training steps to reach its best' },
      { tag: 'Real data', n: '7.6σ', d: 'in CMS collisions, published 6.4σ' },
    ] },
  { k: 'qb', q: 'What can we infer from incomplete observations?',
    a: ['The invisible particles are sampled, not guessed:', 'precisely enough to measure entanglement.'],
    rows: [
      { tag: 'Entanglement', n: '3.33%', d: 'uncertainty, published 5.26%' },
      { tag: 'With little data', n: '3.88%', d: 'with only 1.5% of the training events' },
      { tag: 'Robustness', n: '5×', d: 'more stable under calibration shifts' },
    ] },
]
const refs = [
  ['Nature 637 (2025) 319', 'https://doi.org/10.1038/s41586-024-08328-6'],
  ['Phys. Rev. Lett. 135 (2025) 021902', 'https://doi.org/10.1103/vvv3-5kkl'],
  ['Eur. Phys. J. C 82 (2022) 285', 'https://doi.org/10.1140/epjc/s10052-022-10245-9'],
]
</script>

<template>
  <div class="answers">
    <div class="pair">
      <section v-for="(c, i) in cols" :key="c.k" :class="[c.k, { shown: step > i }]">
        <h3>{{ c.q }}</h3>
        <p class="ans"><span v-for="l in c.a" :key="l">{{ l }}</span></p>
        <div class="nums">
          <div v-for="(r, j) in c.rows" :key="r.n" :style="{ '--j': j }">
            <span class="lab">{{ r.tag }}</span><span class="n">{{ r.n }}</span><span class="d">{{ r.d }}</span>
          </div>
        </div>
      </section>
    </div>
    <footer>
      <p class="rule"><em>Public datasets, published benchmarks:</em> each gain is measured against the same network without pretraining.</p>
      <p class="atlas mywork"><strong>Now in use in the ATLAS Higgs pair analysis I coordinate</strong> · results not yet public</p>
      <p class="refs">Compared with <template v-for="([n, u], i) in refs" :key="n"><a :href="u" target="_blank">{{ n }}</a><span v-if="i < refs.length - 1"> · </span></template></p>
    </footer>
  </div>
</template>

<style scoped>
.answers { display:flex; flex-direction:column; height:100%; padding-top:22px; }
.pair { display:grid; grid-template-columns:1fr 1fr; }
section { --c:var(--eve-blue); min-width:0; padding-right:34px; }
section.qb { --c:var(--eve-orange); padding:0 0 0 34px; border-left:1px solid var(--model-line); }
h3 { margin:0; font-size:17.5px; line-height:1.2; font-weight:700; letter-spacing:-.02em; color:var(--c); white-space:nowrap; }
h3::after { content:''; display:block; width:44px; height:3px; margin-top:12px; background:var(--c); }
.ans { margin:16px 0 0; font-size:16.5px; line-height:1.45; font-weight:500; color:var(--model-fg); opacity:0; transition:opacity .5s; }
.ans span { display:block; white-space:nowrap; }
.nums { display:grid; grid-template-columns:repeat(3, minmax(0, 1fr)); gap:18px; margin-top:38px; }
.nums > div { display:flex; flex-direction:column; opacity:0; transform:translateY(10px); transition:opacity .5s calc(var(--j) * .15s + .2s), transform .5s calc(var(--j) * .15s + .2s); }
.shown .ans { opacity:1; } .shown .nums > div { opacity:1; transform:none; }
.lab { font-size:10.5px; font-weight:650; letter-spacing:.06em; text-transform:uppercase; color:var(--model-muted); white-space:nowrap; }
.n { margin:7px 0 8px; font-size:40px; line-height:1; font-weight:700; letter-spacing:-.045em; color:var(--c); white-space:nowrap; }
.d { font-size:13.5px; line-height:1.35; color:var(--model-fg); }
footer { margin-top:auto; padding:14px 0 6px; border-top:1px solid var(--model-line); text-align:center; }
footer p { margin:0; }
.rule { font-size:15px; color:var(--model-fg); }
.answers .rule em { font-style:normal; font-weight:700; color:var(--model-accent); }
.atlas { margin-top:5px !important; font-size:16.5px; }
.refs { margin-top:5px !important; font-size:11px; color:var(--model-muted); }
.answers .refs a { font-size:11px; font-style:italic; color:var(--blue); text-decoration:none; border:none; }
</style>
