<template>
  <svg viewBox="0 0 430 218" role="img" aria-label="Two charged leptons and their opening angle, with two illustrative neutrino transverse-momentum partitions. In each case the two vectors add tip to tail to the same measured missing transverse momentum.">
    <text x="19" y="24" class="label">Missing momentum in the transverse plane</text>
    <g class="grid">
      <path d="M60 67 H369 M60 112 H369 M60 157 H369 M121 43 V174 M199 43 V174 M277 43 V174"/>
    </g>
    <g class="leptons">
      <path d="M61 138 L26 67 l1 9 M26 67 l7 6 M61 138 L84 61 l-6 8 M84 61 l1 10"/>
      <path class="angle" d="M48 111 A30 30 0 0 1 70 109"/>
    </g>
    <text x="19" y="52">Charged leptons</text>
    <g class="upper">
      <path class="legs" d="M61 138 L191 49 L344 98"/>
      <path class="heads" d="M184 50 L191 49 L187 57 M337 92 L344 98 L336 99"/>
    </g>
    <g class="lower">
      <path class="legs" d="M61 138 L216 165 L344 98"/>
      <path class="heads" d="M209 160 L216 165 L208 168 M336 98 L344 98 L339 106"/>
    </g>
    <g class="measured">
      <path d="M61 138 L344 98 M334 94 L344 98 L336 105"/>
      <circle cx="61" cy="138" r="3"/>
    </g>
    <g class="legend">
      <path class="key measured" d="M19 199 h23"/><text x="48" y="203">Measured sum</text>
      <path class="key upper" d="M180 199 h20"/><path class="key lower" d="M202 199 h20"/>
      <text x="228" y="203">Two possible splits</text>
    </g>
  </svg>
</template>
<style scoped>
svg { display:block; width:100%; }
text { font:14px var(--font); fill:var(--ink); }
.label { font-size:15px; }
.grid { fill:none; stroke:var(--ink); opacity:.1; }
.leptons { stroke:var(--ink); stroke-width:2; fill:none; stroke-linecap:round; stroke-linejoin:round; }
.angle { opacity:.7; stroke-width:1; }
.upper { stroke:var(--blue); }
.lower { stroke:color-mix(in srgb, var(--brass) 80%, var(--ink)); }
.legs, .heads, .measured, .key { fill:none; stroke-width:2; stroke-linejoin:round; stroke-linecap:round; }
.legs, .key.upper, .key.lower { stroke-dasharray:5 5; }
.measured { stroke:var(--burgundy); stroke-width:3.2; }
.measured circle { fill:var(--burgundy); }
</style>
