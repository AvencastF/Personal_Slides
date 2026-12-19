<script setup>
const intervals = [
  { label: 'Single H', low: -4.0, high: 10.3 },
  { label: 'HH', low: -0.6, high: 6.6 },
  { label: 'H + HH', low: -0.4, high: 6.3 },
]
const ticks = [-4, 0, 4, 8, 12]
const x = kappa => 75 + (kappa + 4) * 18.3
const number = value => value.toFixed(1).replace('-', '−')
</script>

<template>
  <figure class="comparison">
    <figcaption>Observed 95% CL intervals on <LaTeX formula="\kappa_\lambda" /></figcaption>
    <svg viewBox="0 0 407 119" role="img" aria-label="Observed intervals on kappa lambda. Single Higgs, minus 4.0 to 10.3. Higgs pairs, minus 0.6 to 6.6. Combined, minus 0.4 to 6.3.">
      <path :d="`M${x(1)},13 v80`" class="sm-line" />
      <text :x="x(1)" y="10" text-anchor="middle" class="axis-label">SM</text>
      <g v-for="(row, i) in intervals" :key="row.label" :transform="`translate(0,${29+i*28})`" :class="{joint:i===2}">
        <text x="0" y="4">{{ row.label }}</text>
        <path :d="`M${x(row.low)},-4 v8 m0,-4 H${x(row.high)} m0,-4 v8`" class="interval" />
        <text :x="x(row.low)-6" y="4" text-anchor="end">{{ number(row.low) }}</text>
        <text :x="x(row.high)+6" y="4">{{ number(row.high) }}</text>
      </g>
      <path :d="`M${x(-4)},99 H${x(12)}`" class="axis" />
      <g v-for="v in ticks" :key="v" :transform="`translate(${x(v)},99)`">
        <path d="M0,0 v4" class="axis" />
        <text y="17" text-anchor="middle" class="axis-label">{{ v }}</text>
      </g>
    </svg>
  </figure>
</template>

<style scoped>
.comparison { margin:8px 0 0; }
figcaption { font-size:14px; font-weight:600; }
svg { display:block; width:100%; margin-top:3px; color:var(--blue); }
text { fill:currentColor; font:12px var(--font); }
.joint { color:var(--burgundy); }
.joint text { font-weight:700; }
.interval, .axis, .sm-line { fill:none; stroke:currentColor; }
.interval { stroke-width:2.4; }
.axis, .sm-line, .axis-label { color:var(--muted); }
.sm-line { stroke-dasharray:3 3; }
.axis-label { font-size:10px; }
</style>
