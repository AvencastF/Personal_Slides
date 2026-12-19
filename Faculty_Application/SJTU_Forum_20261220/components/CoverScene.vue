<script setup>
// Title-page scene, drawn live: particle tracks leave a collision (left), are gathered by the foundation
// model, an open rotating sphere (centre), and unfold into a spiral galaxy (right): colliders -> model -> AI for physics.
import { onMounted, onBeforeUnmount, ref } from 'vue'
const cv = ref(null)
let raf = 0, alive = true
onMounted(() => {
  const c = cv.value, g = c.getContext('2d')
  let W = 0, H = 0
  const fit = () => { const d = Math.min(2, window.devicePixelRatio || 1); W = c.offsetWidth; H = c.offsetHeight; c.width = W * d; c.height = H * d; g.setTransform(d, 0, 0, d, 0, 0) }
  fit()
  const C = () => [W * .13, H * .80], S = () => [W * .53, H * .60], G = () => [W * .85, H * .36]
  const RS = () => H * .17
  const rnd = (a, b) => a + Math.random() * (b - a)
  const N = 520
  const P = Array.from({ length: N }, () => ({ t: Math.random(), v: rnd(.0011, .0021), a0: rnd(-1.25, .35), k: rnd(-.9, .9), th: rnd(0, Math.PI), ph: rnd(0, 2 * Math.PI), arm: Math.random() < .5 ? 0 : Math.PI, ga: rnd(.4, 2.2 * Math.PI), gj: rnd(-7, 7), px: null, py: null }))
  const stars = Array.from({ length: 150 }, () => [Math.random(), Math.random(), rnd(.3, 1.2), rnd(0, 6.28)])
  const arms = Array.from({ length: 420 }, () => ({ a: rnd(.2, 2.4 * Math.PI), arm: Math.random() < .5 ? 0 : Math.PI, j: rnd(-6, 6), s: rnd(.5, 1.5), p: rnd(0, 6.28) }))
  const lerp = (a, b, u) => a + (b - a) * u, ease = u => u * u * (3 - 2 * u)
  const gal = (a, arm, rot, j) => { const [gx, gy] = G(), r = (7 + 21 * a) * H / 552; return [gx + r * Math.cos(a + arm + rot) + j, gy + r * .44 * Math.sin(a + arm + rot) - r * .13 * Math.cos(a + arm + rot) + j * .4] }
  const sph = (th, ph, rot) => { const [sx, sy] = S(), R = RS(); const x = Math.sin(th) * Math.cos(ph + rot), y = Math.cos(th), z = Math.sin(th) * Math.sin(ph + rot); const yy = y * Math.cos(.35) - z * Math.sin(.35), zz = y * Math.sin(.35) + z * Math.cos(.35); return [sx + R * x, sy + R * yy, zz] }
  let T = 0
  const frame = () => {
    if (!alive) return
    T += 1
    if (c.offsetWidth !== W) fit()
    g.fillStyle = 'rgba(4,22,52,.16)'; g.fillRect(0, 0, W, H)
    const rot = T * .004, grot = T * .0011
    const [cx, cy] = C(), [sx, sy] = S(), [gx, gy] = G(), R = RS()
    // sky
    for (const [x, y, r, p] of stars) { g.fillStyle = `rgba(190,215,255,${.10 + .10 * Math.sin(T * .02 + p)})`; g.beginPath(); g.arc(x * W, y * H * .8, r, 0, 6.3); g.fill() }
    // detector rings around the collision
    g.lineWidth = 1
    for (let i = 1; i <= 3; i++) { g.strokeStyle = `rgba(150,190,255,${.05 + .03 * i})`; g.beginPath(); g.arc(cx, cy, i * H * .055, 0, 6.3); g.stroke() }
    const pulse = (T % 150) / 150
    g.strokeStyle = `rgba(255,220,160,${.5 * (1 - pulse)})`; g.beginPath(); g.arc(cx, cy, pulse * H * .2, 0, 6.3); g.stroke()
    g.fillStyle = 'rgba(255,232,190,.95)'; g.beginPath(); g.arc(cx, cy, 3.2, 0, 6.3); g.fill()
    // the model: great circles and a few linked nodes
    for (let i = 0; i < 5; i++) {
      g.strokeStyle = 'rgba(170,205,255,.10)'; g.beginPath()
      for (let j = 0; j <= 60; j++) { const [x, y] = sph(j / 60 * Math.PI * 2 > Math.PI ? 2 * Math.PI - j / 60 * 2 * Math.PI : j / 60 * 2 * Math.PI, i * 1.26 + (j > 30 ? Math.PI : 0), rot); j ? g.lineTo(x, y) : g.moveTo(x, y) }
      g.stroke()
    }
    g.strokeStyle = 'rgba(170,205,255,.16)'; g.beginPath(); g.arc(sx, sy, R, 0, 6.3); g.stroke()
    const nodes = [[.9, .3], [1.6, 1.4], [2.2, 2.9], [1.2, 4.1], [.6, 5.2], [2.0, 5.6], [1.5, 3.3]].map(([a, b]) => sph(a, b, rot))
    g.strokeStyle = 'rgba(200,225,255,.13)'
    nodes.forEach((n, i) => { const m = nodes[(i + 2) % nodes.length]; g.beginPath(); g.moveTo(n[0], n[1]); g.lineTo(m[0], m[1]); g.stroke() })
    nodes.forEach(n => { g.fillStyle = `rgba(235,244,255,${.45 + .4 * n[2]})`; g.beginPath(); g.arc(n[0], n[1], 2.3, 0, 6.3); g.fill() })
    // galaxy core
    const core = g.createRadialGradient(gx, gy, 0, gx, gy, H * .09); core.addColorStop(0, 'rgba(255,238,205,.22)'); core.addColorStop(1, 'rgba(255,238,205,0)')
    g.fillStyle = core; g.beginPath(); g.arc(gx, gy, H * .09, 0, 6.3); g.fill()
    for (const s of arms) { const [x, y] = gal(s.a, s.arm, grot, s.j * (1 + s.a * .25)); g.fillStyle = `rgba(225,235,255,${.20 + .16 * Math.sin(T * .03 + s.p)})`; g.beginPath(); g.arc(x, y, s.s * .9, 0, 6.3); g.fill() }
    // particles: track -> sphere -> galaxy
    for (const p of P) {
      p.t += p.v; if (p.t >= 1) { p.t = 0; p.px = null }
      let x, y, col
      if (p.t < .34) {
        const u = p.t / .34, r = u * H * .34, a = p.a0 + p.k * u * 1.4
        const tx = cx + r * Math.cos(a), ty = cy + r * Math.sin(a), [ex, ey] = sph(p.th, p.ph, rot), w = ease(Math.max(0, (u - .45) / .55))
        x = lerp(tx, ex, w); y = lerp(ty, ey, w); col = `rgba(255,${205 + 30 * u | 0},${150 + 90 * u | 0},${.25 + .6 * Math.sin(u * 3.14)})`
      } else if (p.t < .6) {
        const u = (p.t - .34) / .26; const [ex, ey, ez] = sph(p.th, p.ph + u * 2.2, rot)
        x = ex; y = ey; col = `rgba(215,232,255,${.35 + .45 * (ez + 1) / 2})`
      } else {
        const u = (p.t - .6) / .4; const [ex, ey] = sph(p.th, p.ph + 2.2, rot), [qx, qy] = gal(p.ga, p.arm, grot, p.gj), w = ease(Math.min(1, u / .6))
        x = lerp(ex, qx, w) + (1 - w) * w * 60 * Math.sin(p.ph); y = lerp(ey, qy, w) - (1 - w) * w * 90
        col = `rgba(${225 + 30 * w | 0},${232 + 8 * w | 0},${255 - 40 * w | 0},${.75 * (1 - Math.max(0, (u - .85) / .15))})`
      }
      if (p.px !== null) { g.strokeStyle = col; g.lineWidth = 1.1; g.beginPath(); g.moveTo(p.px, p.py); g.lineTo(x, y); g.stroke() }
      p.px = x; p.py = y
    }
    raf = requestAnimationFrame(frame)
  }
  g.fillStyle = 'rgb(4,22,52)'; g.fillRect(0, 0, W, H)
  frame()
})
onBeforeUnmount(() => { alive = false; cancelAnimationFrame(raf) })
</script>

<template>
  <div class="scene">
    <canvas ref="cv"></canvas>
    <span class="lab l1">Colliders</span><span class="lab l2">Foundation model</span><span class="lab l3">AI for physics</span>
  </div>
</template>

<style scoped>
.scene, canvas { position:absolute; inset:0; width:100%; height:100%; }
.scene { background:rgb(4,22,52); overflow:hidden; }
.lab { position:absolute; transform:translateX(-50%); font-size:12.5px; font-weight:650; letter-spacing:.14em; text-transform:uppercase; color:rgba(205,224,255,.72); white-space:nowrap; }
.l1 { left:13%; top:93%; } .l2 { left:53%; top:82%; } .l3 { left:85%; top:63%; }
</style>
