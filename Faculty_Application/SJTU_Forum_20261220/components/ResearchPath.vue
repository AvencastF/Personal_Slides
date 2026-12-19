<script setup>
// How the research grows: electroweak physics at the LHC, then a foundation model, then other experiments.
const steps = [
  { when: 'since 2019', t: 'Electroweak physics at the LHC', d: ['Higgs boson pairs, quantum entanglement'] },
  { when: 'since 2024', t: 'A foundation model: EveNet', d: ['Pretrained once, adapted to many tasks'] },
  { when: 'next 5 years', t: 'Foundation models beyond colliders', d: ['Neutrinos, dark matter and cosmology', 'AI agents use the models as tools'], plan: true },
  { when: '10 to 20 years', t: 'A world model for physics', d: ['Infers hidden physical states from partial observations', 'Shared across fields, connected to language models'], plan: true, goal: true },
]
</script>

<template>
  <div class="rp">
    <p class="cap">My research path</p>
    <div v-for="(s, i) in steps" :key="s.t" class="st" :class="{ plan: s.plan, goal: s.goal }" :style="{ animationDelay: .35 + i * .4 + 's' }">
      <span class="when">{{ s.when }}</span>
      <span class="rail"><i></i></span>
      <div class="txt"><b>{{ s.t }}</b><span v-for="x in s.d" :key="x">{{ x }}</span></div>
    </div>
  </div>
</template>

<style scoped>
.rp { padding-top:2px; }
.cap { margin:0 0 10px 130px; font-size:11px; font-weight:650; letter-spacing:.12em; text-transform:uppercase; color:var(--muted); }
.st { display:grid; grid-template-columns:100px 18px 1fr; column-gap:12px; animation:in .55s both; }
.when { padding-top:3px; font-size:11px; font-weight:650; letter-spacing:.08em; text-transform:uppercase; color:var(--sjtu); text-align:right; white-space:nowrap; }
.rail { position:relative; }
.rail::before { content:''; position:absolute; left:8px; top:0; bottom:0; width:1.5px; background:var(--sjtu); }
.st:first-of-type .rail::before { top:8px; }
.st:last-child .rail::before { bottom:auto; height:8px; }
.st:nth-of-type(3) .rail::before { background:none; border-left:1.5px dashed var(--sjtu); }
.rail i { position:absolute; left:3px; top:4px; width:11px; height:11px; border-radius:50%; background:var(--sjtu); box-shadow:0 0 0 3px var(--paper); }
.plan .rail i { background:var(--paper); border:2px solid var(--sjtu); }
.txt { padding-bottom:19px; }
.goal .rail i { background:var(--sjtu); }
.st:nth-of-type(2) .rail::before { background:none; border-left:1.5px dashed var(--sjtu); }
.txt b { display:block; margin-bottom:3px; font-size:17px; white-space:nowrap; line-height:1.2; font-weight:680; letter-spacing:-.012em; color:var(--ink); }
.plan .txt b { color:var(--sjtu); }
.txt span { display:block; font-size:14.5px; line-height:1.45; color:var(--muted); }
@keyframes in { from { opacity:0; transform:translateY(8px); } }
</style>
