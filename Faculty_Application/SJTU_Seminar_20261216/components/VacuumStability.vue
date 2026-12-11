<template>
  <svg viewBox="0 0 540 235" role="img" aria-label="Two schematic Higgs potentials share today's electroweak minimum. Only the metastable case has a deeper minimum at large field values.">
    <g fill="none">
      <path class="guide" d="M32 121 H511" stroke-dasharray="3 5"/>
      <path class="axes" d="M22 189 V24 l-3 5 m3 -5 l3 5 M22 189 H519 l-5 -3 m5 3 l-5 3"/>
      <path class="shared" d="M39 86 C54 87 63 121 89 121 S135 65 181 65"/>
      <path class="stable" d="M181 65 C231 65 282 61 328 33 Q348 21 364 10"/>
      <path class="metastable" d="M181 65 C238 65 241 45 278 45 C343 45 352 165 413 165 Q453 165 478 88"/>
      <path class="leader" d="M89 127 v18 h21 M413 169 l-12 8 h-40"/>
      <circle class="dot" cx="89" cy="121" r="4.6"/>
    </g>
    <g class="labels">
      <text x="24" y="16">Higgs potential</text>
      <text x="117" y="150">Today’s vacuum</text>
      <text x="379" y="19">Stable</text>
      <text x="416" y="81" class="gold">Metastable</text>
      <text x="355" y="181" text-anchor="end">Deeper minimum</text>
      <text x="519" y="212" text-anchor="end">Higgs field value</text>
    </g>
  </svg>
</template>
<style scoped>
svg { display:block; width:100%; }
.axes, .guide { stroke:var(--paper); stroke-width:.85; }
.axes { opacity:.65; } .guide { opacity:.34; }
.shared, .stable { stroke:var(--paper); stroke-width:2.7; }
.metastable { stroke:var(--brass); stroke-width:3.1; stroke-dasharray:7 4; }
.dot { fill:var(--brass); stroke:var(--ink); stroke-width:1.3; }
.leader { stroke:var(--brass); stroke-width:1; }
.labels { font:14px var(--font); fill:var(--paper); }
.gold { fill:color-mix(in srgb, var(--brass) 75%, var(--paper)); }
</style>
