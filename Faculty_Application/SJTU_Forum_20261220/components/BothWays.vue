<script setup>
// Knowing the physics, operationally: the forward chain (simulation) and the inverse chain (reconstruction, inference), today done by separate tools.
defineProps({ step: { type: Number, default: 2 } })
const nodes = [['Theory', 'parameters, new physics'], ['True particles', 'what is produced'], ['Detector signals', 'what is recorded']]
</script>

<template>
  <div class="bw">
    <div class="row">
      <template v-for="(n, i) in nodes" :key="n[0]">
        <div class="node"><b>{{ n[0] }}</b><small>{{ n[1] }}</small></div>
        <div v-if="i < 2" class="arrows">
          <p class="fw"><span>{{ i === 0 ? 'event generators' : 'Geant4' }}</span><svg viewBox="0 0 100 12" preserveAspectRatio="none"><path d="M2 6H94M86 1l9 5-9 5" /></svg></p>
          <p class="bk" :class="{ off: step < 1 }"><svg viewBox="0 0 100 12" preserveAspectRatio="none"><path d="M98 6H6M14 1l-9 5 9 5" /></svg><span>{{ i === 0 ? 'inference, unfolding' : 'reconstruction' }}</span></p>
        </div>
      </template>
    </div>
    <div class="lbl">
      <p class="fw"><b>forward</b>: simulation and generation</p>
      <p class="bk" :class="{ off: step < 1 }"><b>inverse</b>: reconstruction and inference</p>
    </div>
    <div class="one" :class="{ off: step < 2 }"><b>A physics foundation model</b> does both directions, in one model, consistently</div>
  </div>
</template>

<style scoped>
.bw { display:grid; gap:8px; }
.row { display:grid; grid-template-columns:1fr 1.25fr 1fr 1.25fr 1fr; align-items:center; gap:6px; }
.node { padding:10px 8px; border:1.5px solid var(--ink); border-radius:9px; text-align:center; background:var(--paper); }
.node b { display:block; font-size:16px; color:var(--ink); }
.node small { display:block; font-size:12px; color:var(--muted); }
.arrows { display:grid; gap:4px; }
.arrows p { margin:0; display:grid; gap:1px; text-align:center; font-size:12.5px; font-weight:600; transition:opacity .5s; }
.arrows svg { width:100%; height:12px; }
.arrows path { fill:none; stroke-width:2; vector-effect:non-scaling-stroke; }
.fw { color:var(--muted); } .fw path { stroke:var(--muted); }
.bk { color:var(--sjtu); } .bk path { stroke:var(--sjtu); }
.lbl { display:flex; justify-content:center; gap:36px; }
.lbl p { margin:0; font-size:13px; transition:opacity .5s; }
.off { opacity:0; }
.one { padding:8px 14px; border-radius:8px; text-align:center; font-size:15px; color:var(--paper); background:var(--sjtu); transition:opacity .5s; }
.one b { color:var(--paper); }
</style>
