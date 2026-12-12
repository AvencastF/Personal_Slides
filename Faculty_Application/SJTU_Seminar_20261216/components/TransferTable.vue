<script setup>
// Outlook: the same question asked of other kinds of experiment. Experiment types, with TRIDENT and JUNO named as examples for neutrinos.
defineProps({ step: { type: Number, default: 0 } })
const rows = [
  { k: 'done', where: 'Colliders', sub: 'where it has transferred', see: 'particles in a detector', hid: 'neutrinos; which particle came from which', test: 'done', chain: ['fast simulation', 'LHC real data', 'LEP real data'] },
  { where: 'A neutrino experiment', sub: 'for example TRIDENT, JUNO', see: 'light on an array of sensors, in space and time', hid: 'the energy and direction of the neutrino', test: 'energy reconstruction' },
  { where: 'A rare-event search', sub: 'a large, quiet detector', see: 'a handful of small signals', hid: 'what kind of interaction made them', test: 'rare-signal identification with few examples' },
  { where: 'A sky survey', sub: 'cosmology', see: 'shapes and positions of galaxies', hid: 'the matter in between; the parameters of the Universe', test: 'parameter inference with uncertainties' },
]
</script>

<template>
  <div class="tt">
    <div class="r head"><span>Experiment</span><span>What is observed</span><span>What is hidden</span><span>First test</span></div>
    <div v-for="(r, i) in rows" :key="r.where" class="r" :class="[r.k, { off: i > step }]">
      <span class="w"><b>{{ r.where }}</b><small>{{ r.sub }}</small></span><span>{{ r.see }}</span><span class="h">{{ r.hid }}</span><span class="t"><template v-if="r.chain"><template v-for="(c, j) in r.chain" :key="c"><br v-if="j === 2"><i v-if="j">→</i><b>{{ c }}</b></template></template><template v-else>{{ r.test }}</template></span>
    </div>
  </div>
</template>

<style scoped>
.tt { margin-top:4px; }
.r { display:grid; grid-template-columns:minmax(0, 1.05fr) minmax(0, 1.1fr) minmax(0, 1.35fr) minmax(0, 1.3fr); gap:18px; align-items:center; padding:9px 0; border-bottom:1px solid var(--model-line); font-size:14.5px; line-height:1.3; color:var(--model-fg); transition:opacity .5s; }
.r.off { opacity:.1; }
.r.head { padding:0 0 6px; border-bottom:1.5px solid var(--model-fg); font-size:11px; font-weight:650; letter-spacing:.06em; text-transform:uppercase; color:var(--model-muted); }
.w b { display:block; font-size:16px; font-weight:700; color:var(--model-accent); }
.w small { display:block; font-size:11.5px; color:var(--model-muted); }
.h { color:var(--eve-orange); font-weight:600; }
.t { color:var(--task-cls); font-weight:600; }
.done .w b { color:var(--model-fg); } .done .t { color:var(--model-fg); font-size:14px; }
.done .t b { font-weight:700; white-space:nowrap; } .done .t i { margin:0 5px; font-style:normal; color:var(--model-accent); }
</style>
