<script setup>
import katex from 'katex'
defineProps({ highlight: Boolean })
// Single-Higgs branching fractions at 125 GeV (PDG Higgs review).
const modes = [
  ['bb','b\\bar b',.582], ['ww','WW^*',.214], ['tt','\\tau\\tau',.0627],
  ['zz','ZZ^*',.0262], ['aa','\\gamma\\gamma',.00227],
].map(([id,tex,br])=>({id,br,label:katex.renderToString(tex)}))
// Decay modes targeted by the ATLAS HH multilepton search, JHEP 08 (2024) 164.
const targets = new Set(['bb-zz','ww-ww','ww-tt','ww-zz','ww-aa','tt-tt','tt-zz','tt-aa','zz-zz','zz-aa'])
function percent(a,b) {
  const value = 100 * a.br * b.br * (a === b ? 1 : 2)
  return value < .001 ? '<0.001' : Number(value.toPrecision(2)).toString()
}
</script>
<template>
  <table :class="{highlight}" aria-label="Higgs pair decay branching fractions in percent">
    <thead><tr><th scope="col">%</th><th v-for="m in modes" :key="m.id" scope="col" v-html="m.label"/></tr></thead>
    <tbody><tr v-for="(a,i) in modes" :key="a.id">
      <th scope="row" v-html="a.label"/>
      <td v-for="(b,j) in modes" :key="b.id"><span v-if="j<=i" :class="{target:targets.has(b.id+'-'+a.id), fourW:a.id==='ww' && b.id==='ww'}">{{percent(a,b)}}</span></td>
    </tr></tbody>
  </table>
</template>
<style scoped>
table { width:100%; border-collapse:separate; border-spacing:3px; table-layout:fixed; font:600 15px/1.05 var(--font); font-variant-numeric:tabular-nums; text-align:center; }
th,td { padding:0; border:0; }
th { font-size:13px; color:var(--ink); font-weight:550; }
thead th { padding-bottom:3px; }
thead th:first-child { color:var(--muted); font-size:11px; }
td span { display:block; padding:5px 1px; color:var(--ink); background:color-mix(in srgb,var(--blue) 9%,var(--paper)); box-shadow:inset 0 -1.5px 0 transparent; transition:background .35s, color .35s, box-shadow .35s; }
.highlight td span.target { background:color-mix(in srgb,var(--burgundy) 13%,var(--paper)); color:var(--burgundy); box-shadow:inset 0 -1.5px 0 var(--burgundy); }
.highlight td .fourW { background:var(--burgundy); color:var(--paper); }
</style>
