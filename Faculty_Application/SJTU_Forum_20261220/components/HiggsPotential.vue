<script setup>
import { useId } from 'vue'

const titleId = useId()
const tau = 2 * Math.PI
const cut = 0.58
const extent = 1.44
const center = [227, 203]

// Two real field components in units of v. The height is proportional to
// (r² − 1)², the vacuum-subtracted tree-level SM potential.
function project(r, angle) {
  return [
    center[0] + 144 * r * Math.cos(angle),
    center[1] + 47 * r * Math.sin(angle) - 101 * (r * r - 1) ** 2,
  ]
}
function line(points) {
  return 'M' + points.map(p => p.map(x => x.toFixed(2)).join(',')).join('L')
}
const samples = (count, f) => Array.from({ length: count }, (_, i) => f(i / (count - 1)))
const sweep = tau - 1.56
const start = cut + 1.56
const rows = 29, sectors = 86
const tiles = []
for (let j = 0; j < rows; j++) {
  const r = extent * j / rows
  const s = extent * (j + 1) / rows
  for (let k = 0; k < sectors; k++) {
    const a = start + sweep * k / sectors
    const b = start + sweep * (k + 1) / sectors
    const mid = (a + b) / 2
    const radius = (r + s) / 2
    const slope = 4 * radius * (radius ** 2 - 1)
    const light = (1 + slope * (.55 * Math.cos(mid) - .50 * Math.sin(mid))) / Math.hypot(1, slope)
    tiles.push({
      depth: radius * Math.sin(mid),
      shade: Math.round(16 + 23 * light),
      face: line([project(r, a), project(s, a), project(s, b), project(r, b)]) + 'Z',
      ring: line([project(s, a), project(s, b)]),
      radial: k % 3 === 0 ? line([project(r, a), project(s, a)]) : '',
    })
  }
}
// Paint far to near so engraving lines disappear behind the near rim.
tiles.sort((a, b) => a.depth - b.depth)
const profile = line(samples(101, t => project(t * extent, cut)))
const [vx, vy] = project(1, cut)
</script>

<template>
  <svg viewBox="0 0 460 295" role="img" :aria-labelledby="titleId">
    <title :id="titleId">Cutaway view of the zero-temperature Higgs potential. The gold radial section passes through an electroweak vacuum on the ring of minima.</title>
    <g aria-hidden="true">
      <g v-for="(tile, i) in tiles" :key="i">
        <path :d="tile.face" :style="{'--tone': Math.max(2, tile.shade) + '%'}" class="face" />
        <path :d="tile.ring" class="etch" />
        <path v-if="tile.radial" :d="tile.radial" class="mesh" />
      </g>
      <path :d="profile" class="profile" />
      <path :d="'M'+vx+','+vy+' l-22,35 h-116'" class="leader" />
      <circle :cx="vx" :cy="vy" r="4.8" class="marker" />
      <text :x="vx-138" :y="vy+55">Electroweak vacuum</text>
    </g>
  </svg>
</template>

<style scoped>
svg { width:100%; height:auto; display:block; }
.face { fill:color-mix(in srgb, var(--paper) var(--tone), var(--ink)); stroke:color-mix(in srgb, var(--paper) var(--tone), var(--ink)); stroke-width:.7; }
.etch, .mesh, .profile, .leader { fill:none; }
.etch { stroke:var(--paper); stroke-width:.65; opacity:.65; }
.mesh { stroke:var(--paper); stroke-width:.52; opacity:.28; }
.profile { stroke:var(--brass); stroke-width:2.9; stroke-linejoin:round; }
.leader { stroke:var(--brass); stroke-width:.9; }
.marker { fill:var(--brass); stroke:var(--ink); stroke-width:1.6; }
text { font:18px var(--font); fill:var(--plot-label, var(--paper)); }
</style>
