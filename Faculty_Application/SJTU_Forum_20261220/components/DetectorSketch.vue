<template>
  <svg viewBox="0 0 450 550" preserveAspectRatio="xMidYMid slice" class="chamber" role="img" aria-label="Schematic cross section of a particle detector with curved tracks">
    <g transform="translate(285 270)" fill="none">
      <g class="structure">
        <circle v-for="r in [22,38,55,82,108,135,163,181,202,226,235]" :key="r" :r="r"/>
        <path v-for="n in 60" :key="n" d="M182 -7 L201 -8 L201 8 L182 7 Z" :transform="'rotate('+n*6+')'"/>
        <path v-for="n in 30" :key="n" d="M207 -18 L225 -19 L225 19 L207 18 Z" :transform="'rotate('+n*12+')'"/>
      </g>
      <g class="tracks">
        <path d="M0 0 Q88 -38 123 -133 T110 -223"/>
        <path d="M0 0 Q61 32 77 113 T54 219"/>
        <path d="M0 0 Q-37 8 -82 55 T-127 176"/>
        <path d="M0 0 Q-55 -35 -127 -26 T-212 25"/>
      </g>
      <path class="featured" d="M0 0 Q-59 -18 -103 -69 T-155 -160"/>
      <g class="hits"><circle cx="0" cy="0" r="4.5"/><circle cx="-103" cy="-69" r="3"/><circle cx="-155" cy="-160" r="3"/></g>
    </g>
  </svg>
</template>

<style scoped>
.chamber { width: 100%; height: 100%; }
.structure { stroke: var(--cover-fg); stroke-width: .8; opacity: .22; }
.structure path { fill: var(--detector-fill, var(--brass)); }
.tracks { stroke: var(--track-color, var(--blue)); opacity: .54; stroke-width: 1.5; }
.featured { stroke: var(--cover-detail, var(--burgundy)); stroke-width: 2.2; }
.hits { fill: var(--cover-detail, var(--burgundy)); }
</style>
