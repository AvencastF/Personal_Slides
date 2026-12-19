<script setup>
// The plan at a glance: two stages with an intermediate target, ending at the open question.
const lanes = [
  { k: 's1', t: 'Stage 1: the foundation model as a tool', d: 'one model for many HEP experiments, used by physicists and by agents', a: 0, b: 55 },
  { k: 's2', t: 'Stage 2: a world model for physics', d: 'an LLM that really knows physics, with the physics model built in', a: 40, b: 100 },
  { k: 'g4', t: 'For example: Geant4, forward and backward', d: 'simulate the detector, and reconstruct from it', a: 52, b: 92 },
]
</script>

<template>
  <div class="pt">
    <div class="axis"><span style="left:0">now</span><span style="left:27%">3 years</span><span style="left:50%">5 years</span><span style="left:100%">10 years and beyond</span></div>
    <div v-for="(l, i) in lanes" :key="l.k" class="lane" :class="l.k">
      <div class="bar" :style="{ left: l.a + '%', width: (l.b - l.a) + '%', animationDelay: (0.2 + i * 0.35) + 's' }"><b>{{ l.t }}</b><small>{{ l.d }}</small></div>
    </div>
  </div>
</template>

<style scoped>
.pt { position:relative; display:grid; gap:12px; padding-top:22px; }
.axis { position:absolute; left:0; right:0; top:0; height:16px; border-bottom:1px solid var(--muted); }
.axis span { position:absolute; bottom:3px; transform:translateX(-50%); font-size:11.5px; color:var(--muted); white-space:nowrap; }
.axis span:first-child { transform:none; } .axis span:last-child { transform:translateX(-100%); }
.lane { position:relative; height:54px; }
.bar { position:absolute; top:0; bottom:0; padding:5px 12px; border-radius:7px; overflow:hidden; opacity:0; animation:in .55s forwards; }
.bar b { display:block; font-size:14px; line-height:1.2; white-space:nowrap; }
.bar small { display:block; font-size:11.5px; line-height:1.25; white-space:nowrap; overflow:hidden; text-overflow:ellipsis; }
.s1 .bar { background:color-mix(in srgb, var(--sjtu) 12%, var(--paper)); border:1px solid var(--sjtu); } .s1 b { color:var(--sjtu); } .s1 small { color:var(--ink); }
.g4 .bar { background:var(--paper); border:1.5px dashed var(--sjtu); }
.lane.g4 { margin-top:-4px; } .g4 b { color:var(--sjtu); } .g4 small { color:var(--ink); }
.s2 .bar { background:var(--sjtu); } .s2 b { color:var(--paper); } .s2 small { color:color-mix(in srgb, var(--paper) 85%, transparent); }
.goal { justify-self:end; font-size:17px; font-weight:700; color:var(--sjtu); }
@keyframes in { to { opacity:1; } }
</style>
