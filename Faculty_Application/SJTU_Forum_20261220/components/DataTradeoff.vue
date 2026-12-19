<script setup>
// Why the pretrained model wins in the real-data search (EveNet paper, Fig. 3 and Methods). With few real events:
// the published analysis (PRL 135 (2025) 021902) generates a few engineered variables with a small model;
// our large model from scratch cannot learn; pretrained, it generates every muon in full (pT, E, eta, phi, impact
// parameter) plus the event, and the classifier then uses 5 variables (eta and impact parameter of both muons, HT).
const lanes = [
  { k: 'ref', who: 'Published analysis', how: 'small model on these few events', n: 3, vars: 'imitates 3 summary variables', sig: 6.4 },
  { k: 'scratch', who: 'EveNet, from scratch', how: 'too few events to learn from', n: 0, vars: 'cannot imitate the background', sig: 1.5 },
  { k: 'fm', who: 'EveNet, pretrained', how: 'already knows collision events', n: 5, vars: 'imitates every muon in full; the comparison uses 5 variables', sig: 7.6 },
]
</script>

<template>
  <div class="dt">
    <div v-for="(l, i) in lanes" :key="l.k" class="lane" :class="l.k" :style="{ '--d': (i * 0.35) + 's' }">
      <p class="who"><b>{{ l.who }}</b><span>{{ l.how }}</span></p>
      <p class="vars"><span class="chips"><i v-for="j in (l.n || 3)" :key="j" :class="{ x: !l.n }"></i></span><span class="vt">{{ l.vars }}</span></p>
      <p class="sig"><span class="bar"><i :style="{ width: (l.sig / 8.2 * 100) + '%' }"></i></span><b>{{ l.sig }}σ</b></p>
    </div>
  </div>
</template>

<style scoped>
.dt { display:grid; gap:6px; }
.lane { display:grid; grid-template-columns:1.05fr 1.35fr .9fr; gap:12px; align-items:center; padding:6px 12px; border:1px solid var(--hairline); border-radius:8px; opacity:0; animation:in .5s var(--d) forwards; }
.lane.fm { border:1.5px solid var(--sjtu); background:color-mix(in srgb, var(--sjtu) 5%, transparent); }
.lane p { margin:0; }
.who b { display:block; font-size:14px; line-height:1.2; color:var(--ink); }
.fm .who b { color:var(--sjtu); }
.who span { display:block; font-size:12px; line-height:1.2; color:var(--muted); }
.vars { display:grid; gap:3px; }
.chips { display:flex; gap:3px; }
.chips i { width:12px; height:12px; border-radius:3px; background:var(--muted); }
.fm .chips i { background:var(--sjtu); }
.chips i.x { background:transparent; border:1.5px dashed var(--muted); }
.vt { font-size:12px; line-height:1.2; color:var(--ink); }
.sig { display:grid; grid-template-columns:1fr 46px; gap:8px; align-items:center; }
.bar { height:13px; border-radius:3px; background:color-mix(in srgb, var(--muted) 12%, transparent); }
.bar i { display:block; height:100%; border-radius:3px; background:var(--muted); }
.fm .bar i { background:var(--sjtu); }
.sig b { font-size:16px; text-align:right; color:var(--ink); }
.fm .sig b { color:var(--sjtu); }
@keyframes in { to { opacity:1; } }
</style>
