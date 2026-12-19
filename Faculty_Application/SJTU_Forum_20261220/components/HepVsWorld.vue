<script setup>
// Contrast: what industry world models lack, and what high-energy physics has.
const rows = [
  ['Real data', 'scarce: robot interactions are slow and costly to record', 'large datasets, recorded and calibrated'],
  ['Simulation', 'approximate: contact, sensors, appearance', 'from first principles, validated against data for decades'],
  ['Truth labels', 'expensive, often by hand', 'exact, in every simulated event'],
  ['Simulation vs reality', 'the "sim-to-real gap", hard to measure', 'measured, and carried as a systematic uncertainty'],
]
</script>

<template>
  <div class="vs">
    <p class="hd"><span></span><span>Robots and industry world models</span><span class="hep">High-energy physics</span></p>
    <p v-for="(r, i) in rows" :key="r[0]" class="r" :style="{ animationDelay: (0.25 + i * 0.25) + 's' }"><b>{{ r[0] }}</b><span class="w">{{ r[1] }}</span><span class="hep">{{ r[2] }}</span></p>
  </div>
</template>

<style scoped>
.vs { display:grid; }
.vs p { margin:0; display:grid; grid-template-columns:118px 1fr 1.08fr; gap:12px; align-items:center; }
.hd { padding-bottom:6px; border-bottom:1.5px solid var(--ink); font-size:12px; font-weight:700; letter-spacing:.04em; text-transform:uppercase; color:var(--muted); }
.hd .hep { color:var(--sjtu); }
.r { padding:8px 0; border-bottom:1px solid var(--hairline); font-size:13.5px; line-height:1.3; opacity:0; animation:in .5s forwards; }
.r b { font-size:14px; color:var(--ink); }
.r .w { color:var(--muted); }
.r .hep { padding:4px 9px; border-radius:6px; font-weight:600; color:var(--sjtu); background:color-mix(in srgb, var(--sjtu) 8%, transparent); }
@keyframes in { to { opacity:1; } }
</style>
