<script setup>
// Slide 4: the research in one picture. The Standard Model Lagrangian in the middle; the two physics topics below it,
// each with its Feynman diagram; the methods track on top; the planned steps dashed. Fixed 900 x 400 canvas.
defineProps({ step: { type: Number, default: 3 } })

// gluon: a coil along a straight segment
function coil(x1, y1, x2, y2, n = 6, r = 4) {
  const dx = (x2 - x1) / n, dy = (y2 - y1) / n
  const L = Math.hypot(dx, dy), nx = -dy / L * r, ny = dx / L * r
  let d = `M${x1} ${y1}`
  for (let i = 0; i < n; i++) {
    const ax = x1 + dx * i, ay = y1 + dy * i
    d += ` C${ax + nx + dx * .1} ${ay + ny + dy * .1} ${ax + nx * 1.6 + dx * .9} ${ay + ny * 1.6 + dy * .9} ${ax + dx * .55} ${ay + dy * .55}`
    d += ` S${ax - nx + dx} ${ay - ny + dy} ${ax + dx} ${ay + dy}`
  }
  return d
}
// photon or Z: a wave along a horizontal segment
function wave(x1, x2, y, n = 6, a = 4) {
  const w = (x2 - x1) / n
  let d = `M${x1} ${y}`
  for (let i = 0; i < n; i++) d += ` q${w / 4} ${-a} ${w / 2} 0 t${w / 2} 0`
  return d
}
</script>

<template>
  <div class="bp">
    <!-- connectors -->
    <svg class="links" viewBox="0 0 900 360">
      <defs>
        <marker id="bpA" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" fill="#004098" /></marker>
        <marker id="bpG" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" fill="#b8791a" /></marker>
        <marker id="bpM" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" fill="#5b6573" /></marker>
      </defs>
      <!-- methods track -->
      <g :class="{ off: step < 2 }">
        <line x1="203" y1="31" x2="230" y2="31" class="trk" marker-end="url(#bpA)" />
      </g>
      <g :class="{ off: step < 3 }">
        <line x1="436" y1="31" x2="463" y2="31" class="trk dash" marker-end="url(#bpA)" />
        <line x1="669" y1="31" x2="695" y2="31" class="trk dash" marker-end="url(#bpA)" />
      </g>
      <!-- Lagrangian terms to the physics boxes -->
      <g :class="{ off: step < 1 }">
        <path d="M352 268 L290 268" class="lg" marker-end="url(#bpG)" />
        <path d="M548 202 L612 202" class="lb" marker-end="url(#bpA)" />
      </g>
      <!-- the physics problems motivated the methods -->
      <g :class="{ off: step < 2 }">
        <path d="M60 100 L60 64" class="up" marker-end="url(#bpM)" />
        <path d="M232 100 C250 82 280 72 312 64" class="up" marker-end="url(#bpM)" />
        <path d="M690 100 C620 82 470 84 400 64" class="up" marker-end="url(#bpM)" />
        <text x="68" y="86" class="ul">rare signal, large background</text>
        <text x="286" y="98" class="ul">a new model for every analysis</text>
        <text x="702" y="92" class="ul">invisible neutrinos to infer</text>
      </g>
    </svg>

    <!-- methods track -->
    <div class="st s1" :class="{ off: step < 2 }"><i>since 2019</i><b>ML for Higgs searches</b><small>one classifier per analysis</small></div>
    <div class="st s2 eve" :class="{ off: step < 2 }"><i>since 2024</i><p><img :src="`${$slidev.configs.base ?? '/'}evenet-logo-color.svg`" alt="" /><b>EveNet</b></p><small>pretrained once, many tasks</small></div>
    <div class="st s3 plan" :class="{ off: step < 3 }"><i>next 3 to 5 years</i><b>Beyond colliders</b><small>neutrinos, dark matter, cosmology</small></div>
    <div class="st s4 plan" :class="{ off: step < 3 }"><i>10 years and beyond</i><b>A world model for physics</b><small>physics inside a language model</small></div>

    <!-- the Standard Model -->
    <div class="sm">
      <p class="smh">The Standard Model</p>
      <div class="eq">
        <p><LaTeX formula="\mathcal{L} = -\tfrac14 F_{\mu\nu}F^{\mu\nu}" /></p>
        <p><span class="ring rb"><LaTeX formula="+\, i\bar\psi \not{D} \psi" /></span></p>
        <p><LaTeX formula="+\, \bar\psi_i\, y_{ij}\, \psi_j\, \phi + \text{h.c.}" /></p>
        <p><span class="ring rg"><LaTeX formula="-\,V(\phi)" /></span> <LaTeX formula="+\, |D_\mu \phi|^2" /></p>
      </div>
      <p class="smf">confirmed so far, yet incomplete</p>
    </div>
    <p class="open" :class="{ off: step < 3 }">not explained: dark matter, neutrino mass</p>

    <!-- physics A: Higgs boson pairs -->
    <div class="ph pa" :class="{ off: step < 1 }">
      <p class="pt"><b>Higgs boson pairs</b><span>the shape of the Higgs potential <em class="g">V(φ)</em>:<br>its self-coupling</span></p>
      <svg viewBox="0 0 250 92" class="fd">
        <path :d="coil(10, 14, 62, 34)" class="gl" />
        <path :d="coil(10, 78, 62, 58)" class="gl" />
        <path d="M62 34 L62 58 L96 46 Z" class="fl" />
        <line x1="96" y1="46" x2="150" y2="46" class="hs" />
        <line x1="150" y1="46" x2="214" y2="14" class="hs" />
        <line x1="150" y1="46" x2="214" y2="78" class="hs" />
        <circle cx="150" cy="46" r="9" class="vx" />
        <text x="2" y="10" class="fl1">g</text><text x="2" y="90" class="fl1">g</text>
        <text x="68" y="30" class="fl3">t</text>
        <text x="112" y="40" class="fl3">H*</text>
        <text x="220" y="16" class="fl1">H</text><text x="220" y="84" class="fl1">H</text>
        <text x="136" y="28" class="fl2">κ</text><text x="145" y="31" class="fl5">λ</text>
      </svg>
      <p class="mine">2.6σ observed (1.2σ expected) in bbττ: the highest for Higgs pairs to date</p>
      <p class="tags"><span>matter–antimatter?</span><span>phase transition?</span></p>
    </div>

    <!-- physics B: the spin state of particle pairs -->
    <div class="ph pb" :class="{ off: step < 1 }">
      <p class="pt"><b>Spins of particle pairs</b><span>a state fixed by the <em class="b">Z–lepton coupling</em>:<br>entangled? Bell&#8209;nonlocal?</span></p>
      <svg viewBox="0 0 250 92" class="fd">
        <line x1="10" y1="12" x2="56" y2="46" class="fm" />
        <line x1="10" y1="80" x2="56" y2="46" class="fm" />
        <path :d="wave(56, 118, 46, 5, 4)" class="zb" />
        <line x1="118" y1="46" x2="168" y2="16" class="fm tau" />
        <line x1="118" y1="46" x2="168" y2="76" class="fm tau" />
        <line x1="168" y1="16" x2="222" y2="6" class="vis" />
        <line x1="168" y1="16" x2="214" y2="32" class="nu" />
        <line x1="168" y1="76" x2="222" y2="86" class="vis" />
        <line x1="168" y1="76" x2="214" y2="60" class="nu" />
        <path d="M140 23 l9 -9 M149 14 l-5 0 M149 14 l0 5" class="spin" />
        <path d="M140 69 l9 9 M149 78 l-5 0 M149 78 l0 -5" class="spin" />
        <path d="M148 30 Q158 46 148 62" class="ent" />
        <text x="160" y="50" class="fl4">spins</text>
        <text x="0" y="10" class="fl1">e⁻</text>
        <text x="0" y="90" class="fl1">e⁺</text>
        <text x="80" y="34" class="fl1">Z</text>
        <text x="146" y="10" class="fl1">τ⁻</text>
        <text x="146" y="90" class="fl1">τ⁺</text>
        <text x="216" y="38" class="fl3">ν</text><text x="216" y="62" class="fl3">ν̄</text>
        <text x="226" y="10" class="fl4">π, ℓ</text>
      </svg>
      <p class="mine">Proposed in JHEP 04 (2026) 190, co-first author; LEP measurement in progress</p>
    </div>
  </div>
</template>

<style scoped>
.bp { position:relative; width:900px; height:360px; margin:0 auto; }
.links { position:absolute; inset:0; width:100%; height:100%; overflow:visible; }
.off { opacity:0 !important; }
.links g, .st, .ph { transition:opacity .5s; }
.trk { stroke:#004098; stroke-width:1.6; } .trk.dash { stroke-dasharray:4 4; }
.lg { fill:none; stroke:#b8791a; stroke-width:1.8; }
.lb { fill:none; stroke:#004098; stroke-width:1.8; }
.up { fill:none; stroke:#5b6573; stroke-width:1.3; stroke-dasharray:3 3; }
.ul { font-size:12.5px; font-style:italic; fill:#1c2a3f; }
.al { font-size:11.5px; font-weight:600; text-anchor:middle; } .al.g { fill:#9a6410; } .al.b { fill:#004098; }
.pl { stroke:#004098; stroke-dasharray:4 4; }

/* methods track */
.st { position:absolute; top:2px; width:202px; height:60px; padding:5px 11px; border-radius:8px; border:1.5px solid var(--sjtu); background:var(--paper); box-sizing:border-box; }
.st i { display:block; font-style:normal; font-size:10px; font-weight:700; letter-spacing:.08em; text-transform:uppercase; color:var(--muted); }
.st b { display:block; font-size:13.5px; line-height:1.2; color:var(--sjtu); }
.st small { display:block; font-size:11px; line-height:1.2; color:var(--muted); }
.st p { margin:0; display:flex; align-items:center; gap:6px; }
.st img { width:19px; height:19px; }
.eve b { font-size:16px; line-height:1.15 !important; }
.s1 { left:0; } .s2 { left:233px; } .s3 { left:466px; } .s4 { left:698px; }
.plan { border-style:dashed; }
.plan { background:color-mix(in srgb, var(--sjtu) 5%, var(--paper)); }
.eve { background:var(--sjtu); } .eve b, .eve i, .eve small { color:var(--paper) !important; } .eve i { opacity:.8; }
.eve img { background:#fff; border-radius:50%; }

/* the Standard Model card */
.sm { position:absolute; left:352px; top:132px; width:196px; height:180px; padding:10px 12px; border-radius:10px; background:#1c2a3f; box-sizing:border-box; }
.smh { margin:0 0 6px; font-size:11.5px; font-weight:700; letter-spacing:.1em; text-transform:uppercase; color:#aab4c3; }
.eq p { margin:0 0 4px; height:24px; display:flex; align-items:center; gap:4px; font-size:14px; line-height:24px; color:#fff; white-space:nowrap; }
.eq :deep(.katex) { color:#fff; font-size:1em; }
.ring { display:inline-block; padding:0 4px; border-radius:12px; border:1.8px solid; }
.rg { border-color:#e0a33a; background:rgba(224,163,58,.16); } .rb { border-color:#6fa0e0; background:rgba(111,160,224,.16); }
.smf { position:absolute; left:12px; right:12px; bottom:7px; margin:0; font-size:11.5px; line-height:1.25; color:#aab4c3; }

/* physics boxes */
.ph { position:absolute; top:100px; width:286px; height:260px; padding:9px 12px; border-radius:10px; border:1px solid var(--hairline); background:color-mix(in srgb, var(--paper) 70%, #fff); box-sizing:border-box; }
.pa { left:0; } .pb { left:614px; }
.pt { margin:0; }
.pt b { display:block; font-size:15.5px; line-height:1.2; color:var(--ink); }
.pt span { display:block; font-size:12px; color:var(--muted); }
.fd { display:block; width:100%; height:auto; margin:8px 0 6px; }
.gl, .fl, .fm, .zb { fill:none; stroke:#1c2a3f; stroke-width:1.4; }
.hs { stroke:#1c2a3f; stroke-width:1.5; stroke-dasharray:5 3; }
.vx { fill:none; stroke:#e0a33a; stroke-width:2.2; }
.tau { stroke:#004098; stroke-width:1.8; }
.vis { stroke:#1c2a3f; stroke-width:1.3; }
.nu { stroke:#5b6573; stroke-width:1.2; stroke-dasharray:3 3; }
.spin { fill:none; stroke:#004098; stroke-width:1.6; }
.ent { fill:none; stroke:#004098; stroke-width:1; stroke-dasharray:2 2; }
.fl1 { font-size:12px; font-style:italic; fill:#1c2a3f; font-family:'Times New Roman', serif; }
.fl2 { font-size:14px; font-style:italic; fill:#b8791a; font-family:'Times New Roman', serif; }
.fl3 { font-size:12px; font-style:italic; fill:#5b6573; font-family:'Cambria Math', 'STIX Two Math', 'Times New Roman', serif; }
.fl5 { font-size:10px; font-style:italic; fill:#b8791a; font-family:'Times New Roman', serif; }
.pt em { font-style:normal; font-weight:650; } .pt em.g { color:#9a6410; } .pt em.b { color:#004098; }
.fl4 { font-size:10px; fill:#5b6573; font-family:inherit; }
.open { position:absolute; left:352px; top:324px; width:196px; margin:0; padding:3px 8px; box-sizing:border-box; font-size:12px; line-height:1.25; text-align:center; color:var(--sjtu); border:1px dashed var(--sjtu); border-radius:8px; background:var(--paper); transition:opacity .5s; }
.mine { margin:0 0 7px; font-size:12.5px; line-height:1.3; font-weight:600; color:var(--mine-text); }
.tags { margin:0; display:flex; flex-wrap:wrap; gap:5px; }
.tags span { padding:1px 8px; border-radius:10px; font-size:12px; color:var(--muted); border:1px dashed var(--muted); }
</style>
