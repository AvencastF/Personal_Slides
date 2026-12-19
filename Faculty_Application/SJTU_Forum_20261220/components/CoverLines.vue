<script setup>
// Title page, drawn live in thin lines: a wireframe field with a fold (the Higgs field) and a collision in it;
// threads rise from the collision, weave through an open wireframe sphere (the foundation model) and unfold
// into a wireframe spiral galaxy (physics beyond colliders). Lines only, on the paper ground.
import { onMounted, onBeforeUnmount, ref } from 'vue'
const cv = ref(null)
let raf = 0, alive = true
onMounted(() => {
  const c = cv.value, g = c.getContext('2d')
  let W = 0, H = 0
  const fit = () => { const d = Math.max(2, window.devicePixelRatio || 1); W = c.offsetWidth; H = c.offsetHeight; c.width = W * d; c.height = H * d; g.setTransform(d, 0, 0, d, 0, 0) }
  fit()
  const css = getComputedStyle(c), INK = css.getPropertyValue('--ln').trim() || '0,64,152', GOLD = '176,138,74'
  const ln = (a) => `rgba(${INK},${a})`
  const P = (x, y) => [x * W / 980, y * H / 552]
  const C = [372, 470], S = [622, 318], G = [838, 138], RS = 92
  const bez = (p, t) => { const u = 1 - t; return [0, 1].map(i => u * u * u * p[0][i] + 3 * u * u * t * p[1][i] + 3 * u * t * t * p[2][i] + t * t * t * p[3][i]) }
  const A = [C, [470, 470], [520, 380], S], B = [S, [720, 250], [760, 250], G]
  const at = t => t < .5 ? bez(A, t * 2) : bez(B, t * 2 - 1)
  const K = [-1, -.8, -.6, -.4, -.2, 0, .2, .4, .6, .8, 1]
  const strand = (k, t, ph) => { const [x, y] = at(t), [x2, y2] = at(Math.min(1, t + .004)), [x1, y1] = at(Math.max(0, t - .004)); const L = Math.hypot(x2 - x1, y2 - y1) || 1; const o = 30 * Math.pow(Math.sin(Math.PI * t), .75) * k * Math.cos(2.3 * Math.PI * t + ph); return [x - (y2 - y1) / L * o, y + (x2 - x1) / L * o] }
  const path = (pts, a, w = 1) => { g.strokeStyle = ln(a); g.lineWidth = w; g.beginPath(); pts.forEach(([x, y], i) => { const [px, py] = P(x, y); i ? g.lineTo(px, py) : g.moveTo(px, py) }); g.stroke() }
  const tracks = Array.from({ length: 13 }, (_, i) => ({ a: -2.9 + i * .23 + (i % 3) * .05, k: (i % 2 ? 1 : -1) * (.5 + (i * 37 % 10) / 14), r: 46 + (i * 53 % 40) }))
  const t0 = performance.now()
  const frame = (now) => {
    if (!alive) return
    if (c.offsetWidth !== W) fit()
    const T = Math.max(0, (now - t0) / 1000), intro = Math.min(1, T / 3.2), e = intro * intro * (3 - 2 * intro)
    g.clearRect(0, 0, W, H)
    // the field: a wireframe sheet in perspective with a fold at the collision
    const z = (x, d) => 26 * Math.exp(-((x - C[0]) ** 2 + (d * 260) ** 2) / 5200) + 3.5 * Math.sin(x / 70 + d * 5 + T * .5)
    for (let j = 0; j < 9; j++) { const d = j / 8 - .45, pts = []; for (let x = 150; x <= 980; x += 10) pts.push([x + d * 70, 480 + d * 120 + z(x, d)]); path(pts, .10 + .16 * (1 - Math.abs(d) * 1.6) * e, .8) }
    for (let i = 0; i < 22; i++) { const x = 170 + i * 38, pts = []; for (let d = -.45; d <= .55; d += .05) pts.push([x + d * 70, 480 + d * 120 + z(x, d)]); path(pts, .07 * e, .7) }
    // the collision: curved tracks leaving one point
    const pulse = (T % 3.2) / 3.2
    for (const k of tracks) { const pts = []; const n = 22, grow = Math.min(1, e * 1.4); for (let i = 0; i <= n * grow; i++) { const u = i / n, r = u * k.r, a = k.a + k.k * u * 1.1; pts.push([C[0] + r * Math.cos(a), C[1] - 26 + r * Math.sin(a) * .9]) } path(pts, .42, .9) }
    { const [px, py] = P(C[0], C[1] - 26); g.strokeStyle = ln(.35 * (1 - pulse)); g.lineWidth = 1; g.beginPath(); g.ellipse(px, py, pulse * 70 * W / 980, pulse * 44 * W / 980, 0, 0, 6.3); g.stroke(); g.fillStyle = `rgba(${GOLD},.95)`; g.beginPath(); g.arc(px, py, 3, 0, 6.3); g.fill() }
    // threads: collision -> sphere -> galaxy
    const A0 = [C[0], C[1] - 26]; A[0] = A0
    K.forEach((k, i) => { const pts = []; const n = 150; for (let j = 0; j <= n * e; j++) pts.push(strand(k, j / n, .3 + T * .12)); path(pts, k === 0 ? .55 : .22 + .12 * (1 - Math.abs(k)), k === 0 ? 1.3 : .8)
      if (e >= 1) for (let m = 0; m < 2; m++) { const u = ((T * .055 + i * .137 + m * .5) % 1), [x, y] = strand(k, u, .3 + T * .12), [px, py] = P(x, y); g.fillStyle = `rgba(${GOLD},${.85 * Math.sin(u * 3.14)})`; g.beginPath(); g.arc(px, py, 1.9, 0, 6.3); g.fill() } })
    // the model: an open wireframe sphere, slowly turning
    const rot = T * .22, tilt = .42
    const sp = (th, ph) => { const x = Math.sin(th) * Math.cos(ph + rot), y = Math.cos(th), zz = Math.sin(th) * Math.sin(ph + rot); return [S[0] + RS * x, S[1] + RS * (y * Math.cos(tilt) - zz * Math.sin(tilt)), y * Math.sin(tilt) + zz * Math.cos(tilt)] }
    const seg = (pts) => { for (let i = 1; i < pts.length; i++) { const a = pts[i - 1], b = pts[i]; g.strokeStyle = ln((.10 + .34 * ((a[2] + 1) / 2)) * e); g.lineWidth = .9; const [x1, y1] = P(a[0], a[1]), [x2, y2] = P(b[0], b[1]); g.beginPath(); g.moveTo(x1, y1); g.lineTo(x2, y2); g.stroke() } }
    for (let i = 0; i < 9; i++) seg(Array.from({ length: 49 }, (_, j) => sp(j / 48 * Math.PI, i * Math.PI * 2 / 9)))
    for (let i = 1; i < 6; i++) seg(Array.from({ length: 61 }, (_, j) => sp(i * Math.PI / 6, j / 60 * 2 * Math.PI)))
    const nodes = [[1.05, .4], [1.57, 1.8], [2.09, 3.1], [1.05, 4.2], [.52, 5.4], [2.09, 5.6], [1.57, 3.5]].map(([a, b]) => sp(a, b))
    nodes.forEach((n, i) => { const m = nodes[(i + 3) % 7]; const [x1, y1] = P(n[0], n[1]), [x2, y2] = P(m[0], m[1]); g.strokeStyle = `rgba(${GOLD},${.28 * e})`; g.lineWidth = .8; g.beginPath(); g.moveTo(x1, y1); g.lineTo(x2, y2); g.stroke() })
    nodes.forEach(n => { const [x, y] = P(n[0], n[1]); g.fillStyle = `rgba(${GOLD},${(.45 + .5 * (n[2] + 1) / 2) * e})`; g.beginPath(); g.arc(x, y, 2.6, 0, 6.3); g.fill() })
    // the galaxy: wireframe arms and rings, slowly turning
    const gr = T * .05
    const gp = (r, a) => [G[0] + r * Math.cos(a + gr), G[1] + r * .42 * Math.sin(a + gr) - r * .13 * Math.cos(a + gr)]
    for (let arm = 0; arm < 4; arm++) for (const kk of [1, .88]) { const pts = []; for (let i = 0; i <= 80 * e; i++) { const a = i / 80 * 2.5 * Math.PI; pts.push(gp((5 + 15.5 * a) * kk, a + arm * Math.PI / 2)) } path(pts, arm % 2 ? .22 : .42, .9) }
    for (const r of [26, 58, 92, 124]) path(Array.from({ length: 73 }, (_, i) => gp(r, i / 72 * 2 * Math.PI)), .09 * e, .7)
    for (let i = 0; i < 46; i++) { const a = i * 2.399, r = 12 + (i * 29 % 110), [x, y] = gp(r, a), [px, py] = P(x, y); g.fillStyle = i % 5 ? ln(.5 * e) : `rgba(${GOLD},${.9 * e})`; g.beginPath(); g.arc(px, py, i % 5 ? 1.1 : 1.8, 0, 6.3); g.fill() }
    raf = requestAnimationFrame(frame)
  }
  raf = requestAnimationFrame(frame)
})
onBeforeUnmount(() => { alive = false; cancelAnimationFrame(raf) })
</script>

<template>
  <div class="lines">
    <canvas ref="cv"></canvas>
    <span class="lab l1">Colliders</span><span class="lab l2">Foundation model</span><span class="lab l3">AI for physics</span>
  </div>
</template>

<style scoped>
.lines, canvas { position:absolute; inset:0; width:100%; height:100%; }
canvas { --ln:0,64,152; }
.lab { position:absolute; transform:translateX(-50%); font-size:11px; font-weight:650; letter-spacing:.16em; text-transform:uppercase; color:var(--muted); white-space:nowrap; animation:lab 1s 2.6s both; }
.l1 { left:38%; top:93.5%; } .l2 { left:63.5%; top:76%; } .l3 { left:85.5%; top:44.5%; }
@keyframes lab { from { opacity:0; } }
</style>
