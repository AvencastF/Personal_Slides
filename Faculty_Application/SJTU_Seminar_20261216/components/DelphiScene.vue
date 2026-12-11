<script setup>
// Wireframe of a barrel detector with one e+ e- -> Z -> tau+ tau- event, drawn on a canvas.
// Illustrative geometry only: not the DELPHI layout to scale, not a simulated event.
import { computed, onMounted, onBeforeUnmount, ref, watch } from 'vue'
import { useSlideContext } from '@slidev/client'
const canvas = ref(), root = ref()
const { $nav, $page, $renderContext } = useSlideContext()
const hidden = ref(false)
const active = computed(() => $nav.value.currentPage === $page.value && ['slide', 'presenter'].includes($renderContext.value) && !hidden.value)
const W = 600, H = 430, CX = 300, CY = 186
let ctx, frame = 0, last = 0, time = 6.2, col = {}
const labels = ref([])

function project([x, y, z], t) {
  const turn = .62 + Math.sin(t * .16) * .2, tilt = .34
  const a = x * Math.cos(turn) + z * Math.sin(turn), b = -x * Math.sin(turn) + z * Math.cos(turn)
  const c = y * Math.cos(tilt) - b * Math.sin(tilt), d = y * Math.sin(tilt) + b * Math.cos(tilt)
  const q = 900 / (900 + d)
  return [CX + a * q * .86, CY + c * q * .86, d]
}
const cyl = (r, a, z) => [r * Math.cos(a), r * Math.sin(a), z]
function stroke(points, t, color, width = 1, alpha = 1, dash = []) {
  ctx.beginPath(); points.forEach((p, i) => { const v = project(p, t); i ? ctx.lineTo(v[0], v[1]) : ctx.moveTo(v[0], v[1]) })
  ctx.globalAlpha = alpha; ctx.strokeStyle = color; ctx.lineWidth = width; ctx.setLineDash(dash); ctx.stroke(); ctx.setLineDash([]); ctx.globalAlpha = 1
}
function dot(p, t, r, color, alpha = 1) { const v = project(p, t); ctx.globalAlpha = alpha; ctx.fillStyle = color; ctx.beginPath(); ctx.arc(v[0], v[1], r, 0, 7); ctx.fill(); ctx.globalAlpha = 1 }
const ease = u => u < 0 ? 0 : u > 1 ? 1 : u * u * (3 - 2 * u)

// Detector layers: radius, half length, number of ribs, line weight.
const LAYERS = [[30, 80, 12, .34], [86, 150, 20, .22], [132, 170, 30, .16], [176, 190, 40, .12]]
// Tau flight directions (back to back) and their decay products.
const AX = [0.5, -0.74, 0.45]
const along = s => [AX[0] * s, AX[1] * s, AX[2] * s]

function render(t) {
  ctx.clearRect(0, 0, W, H)
  // barrel: rings, ribs
  for (const [r, hz, n, a] of LAYERS) {
    for (const z of [-hz, hz]) stroke(Array.from({ length: 73 }, (_, i) => cyl(r, i / 72 * Math.PI * 2, z)), t, col.ink, 1, a)
    for (let i = 0; i < n; i++) { const an = i / n * Math.PI * 2; stroke([cyl(r, an, -hz), cyl(r, an, hz)], t, col.ink, .7, a * .55) }
  }
  // end caps
  for (const z of [-214, 214]) {
    for (const r of [60, 110, 160]) stroke(Array.from({ length: 73 }, (_, i) => cyl(r, i / 72 * Math.PI * 2, z)), t, col.ink, .8, .2)
    for (let i = 0; i < 16; i++) { const an = i / 16 * Math.PI * 2; stroke([cyl(30, an, z), cyl(160, an, z)], t, col.ink, .6, .13) }
  }
  // beam line
  stroke([[0, 0, -300], [0, 0, 300]], t, col.muted, 1, .5, [3, 5])

  const u = (t % 9) / 9
  // 1 beams approach
  const inb = ease(u / .2)
  if (u < .22) { dot([0, 0, -290 * (1 - inb)], t, 4, col.blue); dot([0, 0, 290 * (1 - inb)], t, 4, col.accent) }
  // 2 Z flash
  const flash = Math.max(0, 1 - Math.abs(u - .22) / .06)
  if (flash > 0) { const v = project([0, 0, 0], t); const g = ctx.createRadialGradient(v[0], v[1], 0, v[0], v[1], 46); g.addColorStop(0, col.brass); g.addColorStop(1, 'transparent'); ctx.globalAlpha = flash * .8; ctx.fillStyle = g; ctx.fillRect(v[0] - 46, v[1] - 46, 92, 92); ctx.globalAlpha = 1 }
  // 3 taus fly out, 4 decay
  const fly = ease((u - .24) / .14), dec = ease((u - .4) / .22), fade = 1 - ease((u - .9) / .1)
  const L = 64 * fly
  if (u > .23) {
    const p1 = along(L), p2 = along(-L)
    stroke([[0, 0, 0], p1], t, col.blue, 4, fade); stroke([[0, 0, 0], p2], t, col.accent, 4, fade)
    // entanglement link: a standing wave between the two taus
    if (fly > .3) {
      const n = [-AX[1], AX[0], 0], k = 5
      const wave = Array.from({ length: 61 }, (_, i) => { const s = (i / 60 * 2 - 1) * L, w = Math.sin(i / 60 * Math.PI * k + t * 3) * 13 * Math.sin(i / 60 * Math.PI); return [AX[0] * s + n[0] * w, AX[1] * s + n[1] * w, AX[2] * s + w * .5] })
      stroke(wave, t, col.brass, 2.2, fade * .95)
    }
    // spins: opposite arrows turning together
    for (const [p, s, c] of [[p1, 1, col.blue], [p2, -1, col.accent]]) {
      const an = t * 1.1, sp = [Math.cos(an) * 22 * s, Math.sin(an) * 22 * s, 8 * s]
      stroke([[p[0] - sp[0], p[1] - sp[1], p[2] - sp[2]], [p[0] + sp[0], p[1] + sp[1], p[2] + sp[2]]], t, c, 1.6, fade * fly)
      dot([p[0] + sp[0], p[1] + sp[1], p[2] + sp[2]], t, 3, c, fade * fly); dot(p, t, 4.5, c, fade)
    }
    if (dec > 0) {
      // tau+ -> pi+ nu ; tau- -> pi- pi0 nu  (one visible track each, curved; neutrinos dashed)
      const track = (p, dir, bend, len) => Array.from({ length: 31 }, (_, i) => { const s = i / 30 * len * dec; return [p[0] + dir[0] * s + bend * s * s * .0016, p[1] + dir[1] * s, p[2] + dir[2] * s - bend * s * s * .001] })
      stroke(track(p1, [.62, -.7, .36], 1, 150), t, col.blue, 2.6, fade)
      stroke(track(p1, [.2, -.86, .46], 0, 190), t, col.muted, 1.3, fade * .9, [5, 5])
      stroke(track(p2, [-.66, .64, -.4], -1, 150), t, col.accent, 2.6, fade)
      stroke(track(p2, [-.3, .84, -.3], 0, 130), t, col.accent, 1.1, fade * .8, [1.5, 4])
      stroke(track(p2, [-.18, .78, -.6], 0, 190), t, col.muted, 1.3, fade * .9, [5, 5])
    }
  }
  const v0 = project([0, 0, 0], t), a = project(along(84), t), b = project(along(-84), t)
  const e1 = project([0, 0, -250], t), e2 = project([0, 0, 250], t)
  labels.value = [
    { f: 'e^-', x: e1[0], y: e1[1] - 16, o: u < .3 ? 1 : .35, c: 'blue' }, { f: 'e^+', x: e2[0], y: e2[1] - 16, o: u < .3 ? 1 : .35, c: 'accent' },
    { f: 'Z', x: v0[0] + 12, y: v0[1] - 22, o: flash > 0 || (u > .2 && u < .4) ? 1 : 0, c: 'brass' },
    { f: '\\tau^+', x: a[0] + 10, y: a[1] - 20, o: fly * fade, c: 'blue' }, { f: '\\tau^-', x: b[0] - 26, y: b[1] + 4, o: fly * fade, c: 'accent' },
  ]
}
function tick(now) { if (!active.value) return; if (last) time += Math.min(.05, (now - last) / 1000); last = now; render(time); frame = requestAnimationFrame(tick) }
function sync() { cancelAnimationFrame(frame); last = 0; if (active.value) frame = requestAnimationFrame(tick); else if (ctx) render(time) }
const visibility = () => { hidden.value = document.hidden }
onMounted(() => {
  const s = getComputedStyle(root.value), g = n => s.getPropertyValue(n).trim()
  col = { ink: g('--model-fg') || '#273b50', muted: g('--model-muted') || '#667', blue: g('--task-cls') || '#496d91', accent: g('--model-accent') || '#894456', brass: g('--brass') || '#b3925f' }
  const c = canvas.value, dpr = Math.min(2, window.devicePixelRatio || 1) * 1.5
  c.width = W * dpr; c.height = H * dpr; ctx = c.getContext('2d'); ctx.scale(dpr, dpr); ctx.lineCap = 'round'; ctx.lineJoin = 'round'
  document.addEventListener('visibilitychange', visibility); visibility(); sync()
})
watch(active, sync)
onBeforeUnmount(() => { cancelAnimationFrame(frame); document.removeEventListener('visibilitychange', visibility) })
</script>

<template>
  <div ref="root" class="delphi">
    <canvas ref="canvas" />
    <span v-for="l in labels" :key="l.f" class="lab" :class="l.c" :style="{ left: l.x / 6 + '%', top: l.y / 4.3 + '%', opacity: l.o }"><LaTeX :formula="l.f" /></span>
    <p class="cap"><i></i> the two <LaTeX formula="\tau" /> spins are entangled <b></b> neutrinos escape</p>
  </div>
</template>

<style scoped>
.delphi { position:relative; width:100%; aspect-ratio:600 / 430; }
canvas { display:block; width:100%; height:100%; }
.lab { position:absolute; font-size:19px; line-height:1; pointer-events:none; transition:opacity .25s; }
.lab.blue { color:var(--task-cls); } .lab.accent { color:var(--model-accent); } .lab.brass { color:var(--brass); font-weight:700; }
.cap { position:absolute; left:0; right:0; bottom:-4px; margin:0; display:flex; align-items:center; justify-content:center; gap:7px; font-size:12.5px; color:var(--model-muted); }
.cap i { width:22px; height:0; border-top:2px solid var(--brass); }
.cap b { width:22px; height:0; margin-left:16px; border-top:2px dashed var(--model-muted); }
</style>
