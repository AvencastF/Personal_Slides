<script setup>
const x = value => 46 + (value + 48) * 5
const y = density => 222 - density * 3300
function curve(sigma) {
  return Array.from({ length: 193 }, (_, i) => {
    const value = -48 + i / 2
    const density = Math.exp(-0.5 * (value / sigma) ** 2) / (sigma * Math.sqrt(2 * Math.PI))
    return (i ? 'L' : 'M') + x(value) + ' ' + y(density)
  }).join(' ')
}
</script>

<template>
  <svg viewBox="0 0 545 295" role="img" aria-label="Two illustrative Gaussian distributions centered at zero, one with width 8 GeV and one with width 16 GeV.">
    <text x="45" y="24" class="label">Probability density (GeV⁻¹)</text>
    <g v-for="tick in [0, .02, .04]" :key="tick">
      <line x1="46" x2="526" :y1="y(tick)" :y2="y(tick)" class="grid"/>
      <text x="37" :y="y(tick)+5" text-anchor="end">{{ tick.toFixed(2) }}</text>
    </g>
    <g v-for="tick in [-40,-20,0,20,40]" :key="tick">
      <line :x1="x(tick)" :x2="x(tick)" y1="222" y2="227" class="axis"/>
      <text :x="x(tick)" y="249" text-anchor="middle">{{ tick }}</text>
    </g>
    <path :d="curve(16)" class="wide"/>
    <path :d="curve(8)" class="narrow"/>
    <text x="363" y="79" class="narrow-label">8 GeV width</text>
    <line x1="351" y1="74" x2="329" y2="74" class="narrow"/>
    <text x="363" y="108">16 GeV width</text>
    <line x1="351" y1="103" x2="329" y2="103" class="wide"/>
    <text x="286" y="280" class="label" text-anchor="middle">Estimated minus true momentum (GeV)</text>
  </svg>
</template>

<style scoped>
svg { width: 100%; display: block; overflow: visible; font-family: var(--font); }
text { fill: var(--muted); font-size: 15px; }
.label { fill: var(--ink); font-size: 17px; }
.grid { stroke: var(--hairline); }
.axis { stroke: var(--muted); }
.wide, .narrow { fill: none; stroke-width: 3; }
.wide { stroke: var(--comparison, var(--blue)); stroke-dasharray: 7 4; }
.narrow { stroke: var(--signal, var(--burgundy)); }
path.narrow { fill: var(--curve-wash); }
.narrow-label { fill: var(--signal, var(--burgundy)); }
</style>
