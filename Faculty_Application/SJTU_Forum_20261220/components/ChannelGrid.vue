<script setup>
// The nine channels of the ATLAS HH multilepton search, arranged as in
// JHEP 08 (2024) 164, Fig. 3: light-lepton count against hadronic-tau count.
// Shapes are drawn in a 290 × 116 frame; labels are set in LaTeX on top of it.
const W = 290, H = 116
const x = n => 30 + 52 * n
const y = t => 60 - 29 * t
const boxes = [
  { n: 1, t: 2, tex: '\\ell{+}2\\tau_{\\mathrm{had}}', kind: 'lep' },
  { n: 2, t: 2, tex: '2\\ell{+}2\\tau_{\\mathrm{had}}', kind: 'lep' },
  { n: 2, t: 1, tex: '2\\ell\\mathrm{SC}{+}\\tau_{\\mathrm{had}}', kind: 'lep' },
  { n: 2, t: 0, tex: '2\\ell\\mathrm{SC}', kind: 'lep', dx: 22, w: 26 },
  { n: 3, t: 0, tex: '3\\ell', kind: 'mine' },
  { n: 4, t: 0, tex: '4\\ell{+}2b', kind: 'lep' },
  { n: 0, t: 1, tex: '\\gamma\\gamma{+}\\tau_{\\mathrm{had}}', kind: 'pho' },
  { n: 1, t: 0, tex: '\\gamma\\gamma{+}\\ell', kind: 'pho' },
  // One channel, a photon pair plus any two of (lepton, hadronic tau), covers three cells.
  { n: 0, t: 2, tex: '', kind: 'pho' },
  { n: 1, t: 1, tex: '\\gamma\\gamma{+}2(\\ell,\\tau_{\\mathrm{had}})', kind: 'pho wide' },
  { n: 2, t: 0, tex: '', kind: 'pho', w: 20 },
].map(b => ({ ...b, x: x(b.n) + (b.dx ?? 0), y: y(b.t), w: b.w ?? 48, h: 25 }))
const pct = (v, of) => (100 * v / of) + '%'
const place = b => ({ left: pct(b.x, W), top: pct(b.y, H), width: pct(b.w, W), height: pct(b.h, H) })
</script>

<template>
  <div class="grid" role="img" aria-label="The nine search channels arranged by number of light leptons and number of hadronic taus. The three-lepton channel is highlighted. The channels in the upper two rows contain hadronic taus and have few simulated signal events.">
    <svg :viewBox="`0 0 ${W} ${H}`" aria-hidden="true">
      <path d="M66 20 L94 38 M120 49 L142 67" class="neck-edge"/>
      <rect v-for="(b, i) in boxes" :key="i" :x="b.x" :y="b.y" :width="b.w" :height="b.h" rx="5" :class="b.kind"/>
      <path d="M62 17.5 L98 40.5 M116 46.5 L146 70" class="neck"/>
      <path d="M26 0 V89 H290" class="axis"/>
      <path d="M190 3 h5 v52 h-5" class="bracket"/>
    </svg>
    <span v-for="(b, i) in boxes.filter(b => b.tex)" :key="i" class="label" :class="b.kind" :style="place(b)"><LaTeX :formula="b.tex" /></span>
    <span v-for="n in 5" :key="'x' + n" class="tick" :style="{ left: pct(x(n - 1), W), top: pct(90, H), width: pct(48, W) }">{{ n - 1 }}</span>
    <span v-for="t in 3" :key="'y' + t" class="tick ytick" :style="{ left: pct(12, W), top: pct(y(t - 1), H), width: pct(12, W), height: pct(25, H) }">{{ t - 1 }}</span>
    <span class="axis-label xlab">Number of <LaTeX formula="e,\,\mu" /></span>
    <span class="axis-label ylab">Number of <LaTeX formula="\tau_{\mathrm{had}}" /></span>
    <span class="note" :style="{ left: pct(199, W), top: pct(5, H), width: pct(91, W) }"><LaTeX formula="\tau_{\mathrm{had}}" /> channels:<br>few simulated<br>signal events</span>
  </div>
</template>

<style scoped>
.grid { position:relative; width:100%; aspect-ratio:290/116; font-family:var(--font); color:var(--ink); }
svg { position:absolute; inset:0; width:100%; height:100%; }
.lep { fill:color-mix(in srgb, var(--blue) 15%, var(--paper)); stroke:var(--blue); stroke-width:1; }
.pho { fill:color-mix(in srgb, var(--brass) 18%, var(--paper)); stroke:var(--brass); stroke-width:1; }
rect.mine { fill:var(--burgundy); stroke:var(--burgundy); }
.neck-edge { fill:none; stroke:var(--brass); stroke-width:11; }
.neck { fill:none; stroke:color-mix(in srgb, var(--brass) 18%, var(--paper)); stroke-width:9; }
.axis { fill:none; stroke:var(--muted); stroke-width:1; }
.bracket { fill:none; stroke:#a4601c; stroke-width:1.4; }
.label.lep, .label.pho { fill:none; stroke:none; }
.label { position:absolute; display:grid; place-items:center; font-size:7.9px; line-height:1; white-space:nowrap; background:none; border:0; }
.label :deep(.katex) { font-size:1.1em; }
.label.mine { color:var(--paper); font-size:11.5px; }
.label.wide { font-size:6.9px; }
.tick { position:absolute; text-align:center; font-size:9px; line-height:1; color:var(--muted); }
.ytick { display:flex; align-items:center; justify-content:flex-end; }
.axis-label { position:absolute; font-size:9px; line-height:1; color:var(--muted); white-space:nowrap; }
.xlab { right:0; bottom:0; }
.ylab { left:0; top:38%; transform-origin:left top; transform:rotate(-90deg) translate(-50%, 0); }
.note { position:absolute; font-size:9.6px; line-height:1.22; font-weight:650; color:#a4601c; }
</style>
