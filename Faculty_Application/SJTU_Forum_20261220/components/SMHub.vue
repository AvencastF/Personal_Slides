<script setup>
// One theory tested from many angles: a few HEP experiment types around the Standard Model.
const inner = [['Colliders', 'LHC, LEP'], ['Neutrinos', 'JUNO, TRIDENT'], ['Dark matter', 'PandaX'], ['Cosmology', 'sky surveys']]
const pos = [[23, 15], [77, 15], [77, 85], [23, 85]]
</script>

<template>
  <div class="hub">
    <svg viewBox="0 0 100 100" preserveAspectRatio="none">
      <line v-for="(p, i) in pos" :key="i" x1="50" y1="50" :x2="p[0]" :y2="p[1]" class="sp" :style="{ animationDelay: (0.2 + i * 0.15) + 's' }" />
    </svg>
    <div class="core"><b>Standard Model</b><small>one theory</small></div>
    <div v-for="(n, i) in inner" :key="n[0]" class="node" :style="{ left: pos[i][0] + '%', top: pos[i][1] + '%', animationDelay: (0.2 + i * 0.15) + 's' }"><b>{{ n[0] }}</b><small>{{ n[1] }}</small></div>
  </div>
</template>

<style scoped>
.hub { position:relative; width:100%; margin:4px auto 0; aspect-ratio:1.4; }
svg { position:absolute; inset:0; width:100%; height:100%; }
.sp { stroke:var(--sjtu); stroke-width:1.5; vector-effect:non-scaling-stroke; opacity:0; animation:in .5s forwards; }
.core { position:absolute; left:50%; top:50%; transform:translate(-50%, -50%); padding:10px 14px; border-radius:10px; text-align:center; background:var(--sjtu); }
.core b { display:block; font-size:16px; color:var(--paper); white-space:nowrap; }
.core small { font-size:12px; color:color-mix(in srgb, var(--paper) 80%, transparent); }
.node { position:absolute; transform:translate(-50%, -50%); padding:6px 14px; border:1.5px solid var(--sjtu); border-radius:8px; text-align:center; background:var(--paper); opacity:0; animation:in .5s forwards; }
.node b { display:block; font-size:15.5px; line-height:1.2; color:var(--sjtu); white-space:nowrap; }
.node small { display:block; font-size:11.5px; color:var(--muted); white-space:nowrap; }
@keyframes in { to { opacity:1; } }
</style>
