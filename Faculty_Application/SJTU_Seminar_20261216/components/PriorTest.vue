<script setup>
// Backup: spin-prior test of the tau-pair analysis (study of 6-7 December 2026, expected fits, reduced configuration).
const rows = [
  ['Nominal simulation (KKMC)', 'Standard Model', '15.7σ', '4.7σ'],
  ['Pythia 8', 'Standard Model', '15.6σ', '4.7σ'],
  ['Pythia 8', 'switched off', '15.6σ', '4.7σ', true],
]
</script>

<template>
  <div class="pt">
    <div class="r head"><span>Neutrino model trained on</span><span>Spin correlations in training</span><span>Entanglement, expected</span><span>CHSH above 2, expected</span></div>
    <div v-for="r in rows" :key="r[0] + r[1]" class="r" :class="{ off: r[4] }"><span>{{ r[0] }}</span><span class="s">{{ r[1] }}</span><span class="n">{{ r[2] }}</span><span class="n">{{ r[3] }}</span></div>
    <p class="cap">Expected significances from fits without data, same analysis chain, configuration of 6 December 2026. Only the training sample of the neutrino model changes.</p>
  </div>
</template>

<style scoped>
.r { display:grid; grid-template-columns:1.3fr 1.2fr 1fr 1fr; gap:18px; align-items:center; padding:10px 0; border-bottom:1px solid var(--model-line); font-size:16px; color:var(--model-fg); }
.r.head { padding:0 0 6px; border-bottom:1.5px solid var(--model-fg); font-size:11px; font-weight:650; letter-spacing:.06em; text-transform:uppercase; color:var(--model-muted); }
.n { font-size:22px; font-weight:700; font-variant-numeric:tabular-nums; color:var(--task-cls); }
.off .s { font-weight:700; color:var(--model-accent); }
.cap { margin:8px 0 0; font-size:12px; color:var(--model-muted); }
</style>
