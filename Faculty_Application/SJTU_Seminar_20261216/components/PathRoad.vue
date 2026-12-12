<script setup>
// The research path as a line drawing that answers the title-page engraving: threads rise from a fold in
// the landscape (the Higgs field), weave through an open sphere (the foundation model) and unfold into a
// spiral galaxy (physics beyond colliders). Lines only: no filled shapes, no background.
import { computed } from 'vue'
const props = defineProps({ step: { type: Number, default: 0 } })
const bez = (p, t) => { const u = 1 - t; return [0, 1].map(i => u * u * u * p[0][i] + 3 * u * u * t * p[1][i] + 3 * u * t * t * p[2][i] + t * t * t * p[3][i]) }
const A = [[250, 402], [335, 402], [385, 304], [470, 246]], B = [[470, 246], [570, 178], [620, 206], [740, 104]]
const at = t => t < .5 ? bez(A, t * 2) : bez(B, t * 2 - 1)
const N = 120
const strand = k => {
  let d = ''
  for (let i = 0; i <= N; i++) {
    const t = i / N, [x, y] = at(t), [x2, y2] = at(Math.min(1, t + .004)), [x1, y1] = at(Math.max(0, t - .004))
    const L = Math.hypot(x2 - x1, y2 - y1) || 1, nx = -(y2 - y1) / L, ny = (x2 - x1) / L
    const o = 21 * Math.pow(Math.sin(Math.PI * t), .7) * k * Math.cos(2.4 * Math.PI * t + .3)
    d += `${i ? 'L' : 'M'}${(x + nx * o).toFixed(1)} ${(y + ny * o).toFixed(1)}`
  }
  return d
}
const strands = [-1, -.78, -.56, -.34, -.12, .12, .34, .56, .78, 1].map(strand)
const core = strand(0)
// landscape: thin lines with a fold where the threads start
const land = [0, 1, 2, 3, 4].map(j => { let d = ''; for (let x = 0; x <= 940; x += 10) { const y = 386 + j * 6 + (18 - j * 3) * Math.exp(-((x - 250) ** 2) / 7000) + (3 + j) * Math.sin(x / (110 + j * 14) + j); d += `${x ? 'L' : 'M'}${x} ${y.toFixed(1)}` } return d })
// open sphere: great circles as ellipses
const S = { x: 470, y: 246, r: 60 }
const rings = [[60, 60, 0], [60, 22, -28], [60, 34, 40], [24, 60, 12], [60, 46, 78], [42, 60, -40]]
const nodes = [[-34, -30], [22, -42], [44, 8], [-12, 14], [-46, 22], [12, 46], [30, -12]]
// spiral galaxy: thin arms, seen at an angle
const G = { x: 740, y: 104 }
const arm = (ph, k) => { let d = ''; for (let i = 0; i <= 70; i++) { const a = i / 70 * 2.3 * Math.PI, r = (5 + 16 * a) * k, x = G.x + r * Math.cos(a + ph), y = G.y + r * .42 * Math.sin(a + ph) - r * .12 * Math.cos(a + ph); d += `${i ? 'L' : 'M'}${x.toFixed(1)} ${y.toFixed(1)}` } return d }
const arms = [0, Math.PI].flatMap(ph => [1, .9, .8].map(k => arm(ph, k)))
const gp = (a, ph, k = .9) => { const r = (5 + 16 * a) * k; return [G.x + r * Math.cos(a + ph), G.y + r * .42 * Math.sin(a + ph) - r * .12 * Math.cos(a + ph)] }
const stars = [
  { p: gp(1.75 * Math.PI, Math.PI), t: 'neutrinos', l: [628, 34], anchor: 'end' },
  { p: gp(1.3 * Math.PI, 0), t: 'rare events', l: [770, 22], anchor: 'middle' },
  { p: gp(2.1 * Math.PI, 0), t: 'the cosmos', l: [880, 50], anchor: 'middle' },
]
const dust = Array.from({ length: 26 }, (_, i) => ({ x: 570 + (i * 97) % 360, y: 10 + (i * 53) % 190, r: .7 + (i % 3) * .35 }))
const pw = t => t.length * 6.25 + 16
const lep = at(.7), s1 = at(.83), s2 = at(.9)
const here = computed(() => at([0, .5, .7, .86, 1][Math.min(props.step, 4)]))
</script>

<template>
  <svg class="path" viewBox="0 0 940 430">
    <path v-for="(d, i) in land" :key="'l' + i" class="land" :d="d" :style="{ opacity: .5 - i * .08 }" />
    <path v-for="(d, i) in strands" :key="'s' + i" class="thread" :d="d" />
    <path class="core" :d="core" />

    <g class="grp" :class="{ on: step >= 0 }">
      <circle class="node big" :cx="A[0][0]" :cy="A[0][1]" r="5" />
      <text class="t" x="244" y="338" text-anchor="end">Where I started: the Higgs</text>
      <text class="d" x="244" y="356" text-anchor="end">Higgs pair searches in ATLAS, end to end</text>
      <g class="pp" :transform="`translate(${244},${373})`"><rect :x="-pw(`JHEP · PRD · PRL (2024) · PLB (2023)`)" y="-13" :width="pw(`JHEP · PRD · PRL (2024) · PLB (2023)`)" height="18" rx="5" /><text :x="-8" text-anchor="end">JHEP · PRD · PRL (2024) · PLB (2023)</text></g>
      <g class="pp" :transform="`translate(${244},${395})`"><rect :x="-pw(`arXiv:2607.26879`)" y="-13" :width="pw(`arXiv:2607.26879`)" height="18" rx="5" /><text :x="-8" text-anchor="end">arXiv:2607.26879</text></g>
    </g>

    <g class="grp" :class="{ on: step >= 1 }">
      <ellipse v-for="([rx, ry, rot], i) in rings" :key="'r' + i" class="ring" :cx="S.x" :cy="S.y" :rx="rx" :ry="ry" :transform="`rotate(${rot} ${S.x} ${S.y})`" />
      <circle v-for="([dx, dy], i) in nodes" :key="'n' + i" class="node" :cx="S.x + dx" :cy="S.y + dy" r="2.6" />
      <text class="t" x="392" y="226" text-anchor="end">What I built: EveNet</text>
      <text class="d" x="392" y="244" text-anchor="end">one pretrained model, reused across analyses</text>
      <g class="pp" :transform="`translate(${392},${261})`"><rect :x="-pw(`Nature Machine Intelligence (2026)`)" y="-13" :width="pw(`Nature Machine Intelligence (2026)`)" height="18" rx="5" /><text :x="-8" text-anchor="end">Nature Machine Intelligence (2026)</text></g>
      <text class="over" x="20" y="26">Why start at colliders</text>
      <text class="why" x="20" y="47">Real data in abundance, and simulation we control:</text>
      <text class="why" x="20" y="66">every process chosen, the true answer always known.</text>
    </g>

    <g class="grp" :class="{ on: step >= 2 }">
      <circle class="node big" :cx="lep[0]" :cy="lep[1]" r="4.5" />
      <line class="tick" :x1="lep[0]" :y1="lep[1] - 8" :x2="lep[0]" :y2="lep[1] - 44" />
      <text class="t" :x="lep[0] - 8" :y="lep[1] - 84" text-anchor="end">What it has done: a measurement</text>
      <text class="d" :x="lep[0] - 8" :y="lep[1] - 66" text-anchor="end">entangled τ pairs in archived LEP data</text>
      <text class="d" :x="lep[0] - 8" :y="lep[1] - 50" text-anchor="end">2.4× the PDG precision · preliminary</text>
      <g class="pp" :transform="`translate(${lep[0] - 8},${lep[1] - 33})`"><rect :x="-pw(`proposed in JHEP 04 (2026) 190`)" y="-13" :width="pw(`proposed in JHEP 04 (2026) 190`)" height="18" rx="5" /><text :x="-8" text-anchor="end">proposed in JHEP 04 (2026) 190</text></g>
    </g>

    <g class="grp sign" :class="{ on: step >= 3 }">
      <line class="tick" :x1="s1[0] + 6" :y1="s1[1] + 8" :x2="s1[0] + 30" :y2="s1[1] + 40" />
      <text class="st" :x="s1[0] + 36" :y="s1[1] + 50">EveAgent</text>
      <text class="d" :x="s1[0] + 36" :y="s1[1] + 66">anyone can ask</text>
      <g class="pp" :transform="`translate(${s1[0] + 36},${s1[1] + 82})`"><rect :x="0" y="-13" :width="pw(`arXiv:2612.XXXXX`)" height="18" rx="5" /><text :x="8">arXiv:2612.XXXXX</text></g>
      <g class="also">
        <rect x="20" y="86" width="238" height="117" rx="7" />
        <text class="over ao" x="32" y="103">Also on the way</text>
        <text class="d" x="32" y="120">uncertainty-aware AI, FAIR Universe</text>
        <text class="ap" x="32" y="135">NeurIPS 2025 · arXiv:2604.14451</text>
        <text class="d" x="32" y="152">new experiments, dark sector</text>
        <text class="ap" x="32" y="167">Front. Phys. (2026) · arXiv:2604.10257</text>
        <text class="ap" x="32" y="181">Sci. China PMA (2023)</text>
        <text class="ap" x="32" y="196">EPJ Plus (2025) · white paper</text>
      </g>
      <line class="tick" :x1="s2[0] + 8" :y1="s2[1] + 6" :x2="s2[0] + 92" :y2="s2[1] + 30" />
      <text class="st" :x="s2[0] + 98" :y="s2[1] + 38">Inference as a service</text>
      <text class="d" :x="s2[0] + 98" :y="s2[1] + 54">anyone can run</text>
    </g>

    <g class="grp" :class="{ on: step >= 4 }">
      <circle v-for="(d, i) in dust" :key="'d' + i" class="dust" :cx="d.x" :cy="d.y" :r="d.r" />
      <path v-for="(d, i) in arms" :key="'a' + i" class="arm" :d="d" />
      <g v-for="(s, i) in stars" :key="s.t">
        <circle class="node big tw" :cx="s.p[0]" :cy="s.p[1]" r="4" :style="{ animationDelay: i * .7 + 's' }" />
        <line class="tick" :x1="s.p[0]" :y1="s.p[1]" :x2="s.l[0] + (s.anchor === 'end' ? 6 : s.anchor === 'start' ? -6 : 0)" :y2="s.l[1] + (s.anchor === 'middle' ? 6 : -4)" />
        <text class="sl" :x="s.l[0]" :y="s.l[1]" :text-anchor="s.anchor">{{ s.t }}</text>
      </g>
      <text class="over" x="920" y="296" text-anchor="end">What I want to build</text>
      <text class="goal near" x="920" y="319" text-anchor="end"><tspan class="lab">First</tspan> the transfer: to neutrinos (TRIDENT, JUNO), to cosmology</text>
      <text class="goal" x="920" y="344" text-anchor="end"><tspan class="lab">Ultimately</tspan> a world model for physics</text>
      <text class="wm" x="920" y="363" text-anchor="end">starting from fundamental interactions, learned at colliders</text>
    </g>

    <circle class="here" r="6" :style="{ transform: `translate(${here[0]}px, ${here[1]}px)` }" />
  </svg>
</template>

<style scoped>
.path { display:block; width:100%; height:auto; overflow:visible; }
text { font-family:inherit; }
path, ellipse, line { fill:none; }
.land { stroke:var(--model-fg); stroke-width:.7; }
.thread { stroke:var(--model-fg); stroke-width:.75; opacity:.5; }
.core { stroke:var(--brass); stroke-width:1.5; stroke-dasharray:3 9; animation:flow 1.8s linear infinite; }
.grp { opacity:.07; transition:opacity .7s; } .grp.on { opacity:1; }
.ring { stroke:var(--task-cls); stroke-width:.9; opacity:.8; }
.arm { stroke:var(--model-fg); stroke-width:.7; opacity:.6; }
.node { fill:var(--brass); } .node.big { stroke:var(--paper); stroke-width:1.5; }
.tw { animation:tw 2.8s ease-in-out infinite; }
.dust { fill:var(--brass); opacity:.5; }
.tick { stroke:var(--model-muted); stroke-width:.9; }
.t { font-size:17px; font-weight:700; fill:var(--model-accent); }
.d { font-size:12.5px; fill:var(--model-muted); }
.pp rect { fill:color-mix(in srgb, var(--mine) 9%, var(--model-bg)); stroke:var(--mine); stroke-width:1.3; }
.also rect { fill:color-mix(in srgb, var(--mine) 5%, var(--model-bg)); stroke:var(--mine); stroke-width:1.2; }
.ao { fill:var(--mine) !important; }
.ap { font-size:11.5px; font-weight:750; fill:var(--mine); }
.pp text { font-size:12px; font-weight:750; fill:var(--mine); }
.st { font-size:14.5px; font-weight:700; fill:var(--task-cls); }
.sl { font-size:15px; font-weight:700; fill:var(--model-fg); }
.over { font-size:13px; font-weight:700; letter-spacing:.08em; text-transform:uppercase; fill:var(--model-accent); }
.wm { font-size:13.5px; font-style:italic; fill:var(--model-fg); }
.why { font-size:14px; fill:var(--model-fg); }
.goal { font-size:17px; font-weight:700; fill:var(--model-fg); } .goal.near { font-size:14.5px; font-weight:500; }
.lab { font-size:11px; font-weight:700; letter-spacing:.07em; text-transform:uppercase; fill:var(--model-accent); }
.here { fill:none; stroke:var(--eve-orange); stroke-width:2.2; transition:transform 1s ease-in-out; }
@keyframes flow { to { stroke-dashoffset:-24; } }
@keyframes tw { 50% { opacity:.35; } }
</style>
