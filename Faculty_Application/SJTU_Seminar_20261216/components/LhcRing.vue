<template>
  <svg viewBox="0 0 150 158" role="img" aria-label="The Large Hadron Collider ring with its four experiments. ATLAS is highlighted.">
    <ellipse cx="75" cy="76" rx="59" ry="52" class="ring"/>
    <path d="M41 30 l9 0 -6 7z" class="beam"/>
    <g class="other">
      <circle cx="75" cy="24" r="4"/><text x="75" y="15" text-anchor="middle">CMS</text>
      <circle cx="24" cy="102" r="4"/><text x="2" y="122" text-anchor="start">ALICE</text>
      <circle cx="126" cy="102" r="4"/><text x="148" y="122" text-anchor="end">LHCb</text>
    </g>
    <circle cx="75" cy="128" r="6.5" class="atlas"/>
    <text x="75" y="149" text-anchor="middle" class="atlas-label">ATLAS</text>
    <text x="75" y="72" text-anchor="middle" class="name">LHC</text>
    <text x="75" y="88" text-anchor="middle" class="size">27 km · p–p</text>
  </svg>
</template>
<style scoped>
svg { display:block; width:100%; height:158px; font-family:var(--font); }
.ring { fill:none; stroke:var(--ink); stroke-width:2.2; }
.beam { fill:var(--ink); }
.other circle { fill:var(--paper); stroke:var(--muted); stroke-width:1.6; }
.other text { fill:var(--muted); font-size:10.5px; }
.atlas { fill:var(--burgundy); }
.atlas-label { fill:var(--burgundy); font-size:13px; font-weight:700; }
.name { fill:var(--ink); font-size:17px; font-weight:650; }
.size { fill:var(--muted); font-size:10.5px; }
</style>
