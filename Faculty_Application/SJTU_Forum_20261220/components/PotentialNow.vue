<script setup>
// Two small plots for the Higgs-pair slide.
// Left: the Higgs potential V(phi) at fixed v and m_H, in the Standard Model plus a (H^dagger H)^3 term, so that
//   V / (m_H^2 v^2) = A x^2 + B x^4 + C x^6 with x = phi / v and A = -(7 - 3k)/16, B = (5 - 3k)/16, C = (k - 1)/16,
//   k = kappa_lambda. The band is the envelope for lo < k < hi (default: ATLAS single + double Higgs, PLB 843 (2023) 137745).
// The global shape is a choice of model: the data constrain only the third derivative at the vacuum, so the band is drawn near
//   the vacuum and fades out. Right: a schematic at the critical temperature: a pure quartic (no barrier) and two degenerate
//   minima with a barrier (first-order transition).
const props = defineProps({ lo: { type: Number, default: -0.4 }, hi: { type: Number, default: 6.3 } })
const f = (x, k) => (-(7 - 3 * k) / 16) * x * x + ((5 - 3 * k) / 16) * x ** 4 + ((k - 1) / 16) * x ** 6
const V = (x, k) => f(x, k) - f(1, k)
const X0 = 34, X1 = 250, YT = 22, YB = 118, xmax = 1.42, ymin = -0.16, ymax = 0.3
const px = x => X0 + (x / xmax) * (X1 - X0)
const py = v => YB - ((Math.max(ymin, Math.min(ymax, v)) - ymin) / (ymax - ymin)) * (YB - YT)
const xs = Array.from({ length: 72 }, (_, i) => (i / 71) * xmax)
const ks = Array.from({ length: 41 }, (_, i) => props.lo + (i / 40) * (props.hi - props.lo))
const top = xs.map(x => Math.max(...ks.map(k => V(x, k)))), bot = xs.map(x => Math.min(...ks.map(k => V(x, k))))
const band = 'M' + xs.map((x, i) => `${px(x).toFixed(1)},${py(top[i]).toFixed(1)}`).join(' L') + ' L' + xs.map((x, i) => `${px(x).toFixed(1)},${py(bot[i]).toFixed(1)}`).reverse().join(' L') + ' Z'
const sm = 'M' + xs.map(x => `${px(x).toFixed(1)},${py(V(x, 1)).toFixed(1)}`).join(' L')
// right panel
const R0 = 322, R1 = 540
const rx = x => R0 + (x / 1.3) * (R1 - R0), ry = v => 108 - v * 185
const ts = Array.from({ length: 60 }, (_, i) => (i / 59) * 1.22)
const first = 'M' + ts.map(x => `${rx(x).toFixed(1)},${ry(1.9 * x * x * (x - 1) * (x - 1)).toFixed(1)}`).join(' L')
const smooth = 'M' + ts.map(x => `${rx(x).toFixed(1)},${ry(0.115 * x ** 4).toFixed(1)}`).join(' L')
</script>

<template>
  <svg class="pn" viewBox="0 0 560 134" role="img" aria-label="Left: the Higgs potential near today's vacuum, with the range of shapes compatible with the measured self-coupling. Right: schematic of the potential at the critical temperature in the early Universe, with and without a barrier.">
    <defs><linearGradient id="pn-fade" x1="0" x2="1" y1="0" y2="0"><stop offset="0" stop-color="#fff" stop-opacity="0" /><stop offset=".3" stop-color="#fff" stop-opacity="1" /><stop offset=".88" stop-color="#fff" stop-opacity="1" /><stop offset="1" stop-color="#fff" stop-opacity="0" /></linearGradient>
      <mask id="pn-mask"><rect :x="px(0.3)" :y="YT - 6" :width="px(1.4) - px(0.3)" :height="YB - YT + 6" fill="url(#pn-fade)" /></mask></defs>
    <text class="h" x="34" y="12">Today: how loosely the shape is known</text>
    <path :d="band" class="band" mask="url(#pn-mask)" />
    <line :x1="X0" :x2="X1" :y1="py(0)" :y2="py(0)" class="zero" />
    <path :d="sm" class="sm" />
    <circle :cx="px(1)" :cy="py(0)" r="4" class="vac" />
    <line :x1="X0" :x2="X1" :y1="YB" :y2="YB" class="ax" /><line :x1="X0" :x2="X0" :y1="YT" :y2="YB" class="ax" />
    <text class="t" :x="X0 - 5" :y="YT + 8" text-anchor="end">V</text>
    <text class="t" :x="px(0)" y="131" text-anchor="middle">0</text><text class="t" :x="px(1)" y="131" text-anchor="middle">v, today’s vacuum</text>
    <text class="lab sml" :x="px(0.05)" :y="py(V(0.05, 1)) - 5">Standard Model</text>
    <text class="lab grey" :x="px(0.03)" :y="YB - 5">grey: 95% CL range, model-dependent</text>

    <text class="h" x="322" y="12">Early Universe: how the field switched on</text>
    <line x1="322" x2="340" y1="26" y2="26" class="sm" /><text class="lab sml" x="345" y="29.5">Standard Model: no barrier (smooth)</text>
    <line x1="322" x2="340" y1="40" y2="40" class="fo" /><text class="lab red" x="345" y="43.5">with a barrier: first-order transition</text>
    <path :d="smooth" class="sm" />
    <path :d="first" class="fo" />
    <line :x1="R0" :x2="R1" :y1="YB" :y2="YB" class="ax" /><line :x1="R0" :x2="R0" :y1="50" :y2="YB" class="ax" />
    <text class="t" :x="R0 - 5" y="58" text-anchor="end">V</text>
    <text class="t" :x="R0" y="131" text-anchor="middle">0</text>
    <text class="t" :x="R0 + 14" y="131" text-anchor="start">Higgs field, at the critical temperature (schematic)</text>
  </svg>
</template>

<style scoped>
.pn { display:block; width:100%; height:auto; overflow:visible; }
.h { font-size:11.5px; font-weight:680; fill:var(--ink); }
.t { font-size:9.5px; fill:var(--muted); }
.band { fill:color-mix(in srgb, var(--muted) 42%, transparent); }
.zero { stroke:var(--hairline); stroke-width:1; }
.ax { stroke:var(--ink); stroke-width:1; }
.sm { fill:none; stroke:var(--sjtu); stroke-width:2.2; stroke-linecap:round; }
.fo { fill:none; stroke:var(--mine); stroke-width:2.2; stroke-linecap:round; stroke-dasharray:5 3; }
.vac { fill:#b08a4a; stroke:var(--paper); stroke-width:1.5; }
.lab { font-size:10px; font-weight:650; }
.sml { fill:var(--sjtu); } .grey { fill:var(--muted); } .red { fill:var(--mine-text); }
</style>
