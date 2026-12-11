<script setup>
const x = value => 34 + (value + 8) * 22
const intervals = [
  { label: 'Observed', low: -6.2, high: 11.6, y: 93 },
  { label: 'Expected for SM signal + background', low: -4.5, high: 9.6, y: 173 },
]
</script>
<template>
  <svg class="hh-figure" viewBox="0 0 540 310" role="img" aria-label="95 percent intervals for the Higgs self-coupling relative to the Standard Model. Observed minus 6.2 to 11.6. Expected minus 4.5 to 9.6.">
    <text x="10" y="23" style="font-size: 18px" font-weight="600">Higgs self-coupling · 95% confidence intervals</text>
    <path :d="'M'+x(1)+' 56V224'" stroke="var(--brass)" stroke-width="2"/>
    <g v-for="(row, index) in intervals" :key="row.label">
      <text x="10" :y="row.y-19" style="font-size: 16px">{{ row.label }}</text>
      <line :x1="x(row.low)" :x2="x(row.high)" :y1="row.y" :y2="row.y" :stroke="index ? 'var(--blue)' : 'var(--burgundy)'" stroke-width="3" :stroke-dasharray="index ? '7 4' : undefined"/>
      <g v-for="end in [row.low,row.high]" :key="end">
        <circle :cx="x(end)" :cy="row.y" r="4" :fill="index ? 'var(--blue)' : 'var(--burgundy)'"/>
        <text :x="x(end)" :y="row.y+22" text-anchor="middle" style="font-size: 16px">{{ end.toString().replace('-', '−') }}</text>
      </g>
    </g>
    <path d="M34 224H507" stroke="var(--muted)"/>
    <g v-for="tick in [-8,-4,0,4,8,12]" :key="tick">
      <path :d="'M'+x(tick)+' 224v5'" stroke="var(--muted)"/>
      <text :x="x(tick)" y="247" text-anchor="middle" style="font-size: 15px">{{ tick }}</text>
    </g>
    <text x="270" y="275" text-anchor="middle" style="font-size: 18px">κλ = λ₃ / λ₃<tspan baseline-shift="super" style="font-size: 12px">SM</tspan></text>
    <text x="270" y="302" text-anchor="middle" class="muted" style="font-size: 15px">Gold line: Standard Model (κλ = 1). Other couplings fixed.</text>
  </svg>
</template>
