<script setup>
// Observed results of the tau-pair spin measurement in DELPHI 1992-1995 data (analysis in preparation).
// Numbers: final fit of 2026-12-08 and toy significances of 2026-12-10 (project status file); earlier
// measurements as drawn on the analysis summary figure (DELPHI 1997, ALEPH 1997, PDG average).
defineProps({ step: { type: Number, default: 0 } })
const corr = [
  { f: 'C_{TT}', lo: 0.55, hi: 1.35, sm: 0.968, gain: '2.4×', vs: 'more precise than the PDG average',
    rows: [['This work', 0.895, 0.050, 0.050, '0.895 ± 0.050', 'new'], ['PDG average', 1.01, 0.12, 0.12, '1.01 ± 0.12'], ['ALEPH 1997', 1.06, 0.14, 0.14, '1.06 ± 0.14'], ['DELPHI 1997', 0.87, 0.23, 0.22, '0.87 ± 0.23']] },
  { f: 'C_{TN}', lo: -0.4, hi: 0.4, sm: 0.0, gain: '2.7×', vs: 'more precise than the only earlier result',
    rows: [['This work', 0.005, 0.051, 0.051, '0.005 ± 0.051', 'new'], ['ALEPH 1997', 0.08, 0.14, 0.14, '0.08 ± 0.14']] },
]
const state = [
  { name: 'Entanglement witness', lo: -0.4, hi: 2, bound: 0, obs: 1.483, err: 0.098, txt: '1.48 ± 0.10', sig: '> 5σ', cap: 'entangled',
    note: 'Separable states give 0 or less.' },
  { name: 'Optimal CHSH value', lo: 1.4, hi: 3, bound: 2, obs: 2.643, err: 0.113, txt: '2.64 ± 0.11', sig: '5.2σ', cap: 'above 2',
    note: 'Maximised over the measurement axes. Significance from 5×10⁷ pseudo-experiments. Above 2 the state is Bell-nonlocal: a property of the state, not a test of local realism.' },
]
const P = (r, v) => (v - r.lo) / (r.hi - r.lo) * 100 + '%'
const Wd = (r, w) => w / (r.hi - r.lo) * 100 + '%'
</script>

<template>
  <div class="tau">
    <section class="col" :class="{ on: step >= 1 }">
      <h4>Same data, new model <small>grey line: Standard Model</small></h4>
      <div v-for="c in corr" :key="c.f" class="block">
        <div class="plot">
          <div v-for="([n, v, lo, hi, txt, k], i) in c.rows" :key="n" class="row" :class="k">
            <span class="n"><template v-if="!i"><LaTeX :formula="c.f" /> · </template>{{ n }}</span>
            <span class="track"><i class="sm" :style="{ left: P(c, c.sm) }"></i><i class="bar" :style="{ left: P(c, v - lo), width: Wd(c, lo + hi) }"></i><i class="mark" :style="{ left: P(c, v) }"></i></span>
            <span class="v">{{ txt }}</span>
          </div>
        </div>
        <div class="sig"><b>{{ c.gain }}</b><span>{{ c.vs }}</span></div>
      </div>
    </section>
    <section class="col right" :class="{ on: step >= 2 }">
      <h4>New: the quantum state of the pair</h4>
      <div v-for="(r, i) in state" :key="r.name" class="block st" :class="{ dim: step < i + 2 }">
        <div class="plot">
          <div class="head"><b>{{ r.name }}</b><span>{{ r.txt }}</span></div>
          <span class="track wide new"><i class="excl" :style="{ width: P(r, r.bound) }"></i><i class="bound" :style="{ left: P(r, r.bound) }"></i><i class="bar" :style="{ left: P(r, r.obs - r.err), width: Wd(r, 2 * r.err) }"></i><i class="mark" :style="{ left: P(r, r.obs) }"></i></span>
          <p>{{ r.note }}</p>
        </div>
        <div class="sig"><b>{{ r.sig }}</b><span>{{ r.cap }}</span></div>
      </div>
    </section>
  </div>
</template>

<style scoped>
.tau { display:grid; grid-template-columns:minmax(0, 1.22fr) minmax(0, 1fr); gap:0; align-items:start; }
.col { padding-right:26px; opacity:.12; transition:opacity .5s; }
.col.right { padding:0 0 0 26px; border-left:1px solid var(--model-line); }
.col.on { opacity:1; }
h4 small { margin-left:8px; font-size:11px; font-weight:400; color:var(--model-muted); }
h4 { margin:0 0 6px; font-size:17px; font-weight:700; color:var(--model-accent); }
.block { display:grid; grid-template-columns:minmax(0, 1fr) 112px; gap:14px; align-items:center; padding:8px 0; border-top:1px solid var(--model-line); transition:opacity .5s; }
.block.dim { opacity:.14; }
.row { display:grid; grid-template-columns:104px 1fr 96px; align-items:center; gap:10px; height:22px; font-size:13px; color:var(--model-muted); }
.row .n { white-space:nowrap; } .row .v { text-align:right; font-variant-numeric:tabular-nums; white-space:nowrap; }
.row.new { height:28px; font-size:15px; font-weight:700; color:var(--task-cls); }
.track { position:relative; display:block; height:100%; }
.track i { position:absolute; display:block; }
.track .sm { top:0; bottom:0; width:4px; margin-left:-2px; background:var(--model-muted); opacity:.28; }
.track .bar { top:50%; height:2px; margin-top:-1px; border-radius:2px; background:var(--model-muted); }
.track .mark { top:50%; width:8px; height:8px; margin:-4px 0 0 -4px; border-radius:50%; background:var(--model-muted); }
.new .bar { height:4px; margin-top:-2px; background:var(--task-cls); }
.new .mark { width:13px; height:13px; margin:-6.5px 0 0 -6.5px; background:var(--task-cls); }
.track.wide { height:30px; margin:6px 0 6px; border-bottom:1px solid var(--model-muted); }
.track .excl { left:0; top:3px; bottom:0; background:var(--model-accent); opacity:.1; }
.track .bound { top:0; bottom:-3px; width:2px; margin-left:-1px; background:var(--model-accent); }
.sig { text-align:right; }
.sig b { display:block; font-size:44px; line-height:1; font-weight:700; letter-spacing:-.045em; color:var(--task-cls); white-space:nowrap; }
.sig span { display:block; margin-top:5px; font-size:12px; line-height:1.25; color:var(--model-muted); }
.foot { margin:8px 0 0; font-size:11.5px; color:var(--model-muted); }
.head { display:flex; align-items:baseline; justify-content:space-between; gap:8px; }
.head b { font-size:14px; font-weight:700; color:var(--model-fg); white-space:nowrap; }
.head span { font-size:14px; font-weight:700; font-variant-numeric:tabular-nums; color:var(--task-cls); white-space:nowrap; }
.st p { margin:0; font-size:12px; line-height:1.38; color:var(--model-muted); }
</style>
