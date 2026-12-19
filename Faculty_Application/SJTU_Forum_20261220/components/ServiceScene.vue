<script setup>
// Inference as a service, drawn: many CPU nodes send requests to a shared GPU server and get results back.
const nodes = [0, 1, 2, 3, 4, 5].map(i => ({ i, y: 46 + i * 50 }))
const models = ['track finding', 'foundation models']
</script>

<template>
  <figure class="svc">
    <svg viewBox="0 0 560 372">
      <text class="cap" x="75" y="22" text-anchor="middle">many CPU nodes</text>
      <text class="cap" x="445" y="22" text-anchor="middle">a few shared GPUs</text>
      <g v-for="n in nodes" :key="n.i">
        <path :id="`svc${n.i}`" class="wire" :d="`M150 ${n.y + 17} C 250 ${n.y + 17}, 250 ${150 + n.i * 14}, 350 ${150 + n.i * 14}`" />
        <rect class="node" x="10" :y="n.y" width="140" height="34" rx="6" />
        <text class="nl" x="80" :y="n.y + 22" text-anchor="middle">{{ n.i < 4 ? 'experiment software' : 'a physicist’s analysis' }}</text>
        <circle class="req" r="4.5"><animateMotion :dur="`${2.6 + (n.i % 3) * .5}s`" :begin="`${n.i * .37}s`" repeatCount="indefinite"><mpath :href="`#svc${n.i}`" /></animateMotion></circle>
        <circle class="res" r="4.5"><animateMotion :dur="`${2.6 + (n.i % 3) * .5}s`" :begin="`${n.i * .37 + 1.3}s`" repeatCount="indefinite" keyPoints="1;0" keyTimes="0;1" calcMode="linear"><mpath :href="`#svc${n.i}`" /></animateMotion></circle>
      </g>
      <rect class="server" x="350" y="60" width="200" height="262" rx="10" />
      <text class="st" x="450" y="88" text-anchor="middle">Inference server</text>
      <text class="ss" x="450" y="106" text-anchor="middle">queues and balances the requests</text>
      <g v-for="(m, j) in models" :key="m">
        <rect class="model" :class="{ next: j === 1 }" x="372" :y="124 + j * 62" width="156" height="34" rx="17" />
        <text class="ml" :class="{ ours: j === 1 }" x="450" :y="146 + j * 62" text-anchor="middle">{{ m }}</text>
        <text class="tag" x="450" :y="172 + j * 62" text-anchor="middle">{{ j ? 'the goal' : 'being tested in ATLAS today' }}</text>
      </g>
      <g v-for="g in 3" :key="g"><rect class="gpu" :x="372 + (g - 1) * 54" y="268" width="48" height="36" rx="4" /><text class="gl" :x="396 + (g - 1) * 54" y="291" text-anchor="middle">GPU</text></g>
      <g class="key"><circle class="req" cx="165" cy="358" r="4.5" /><text x="176" y="362">request</text><circle class="res" cx="260" cy="358" r="4.5" /><text x="271" y="362">result</text></g>
    </svg>
  </figure>
</template>

<style scoped>
.svc { margin:0; } svg { display:block; width:100%; height:auto; overflow:visible; }
text { font-family:inherit; fill:var(--model-muted); font-size:12px; }
.cap { font-size:13px; font-weight:700; fill:var(--model-fg); }
.wire { fill:none; stroke:var(--model-line); stroke-width:1.3; }
.node { fill:var(--model-panel); stroke:var(--model-muted); stroke-width:1.1; }
.nl { font-size:11.5px; }
.server { fill:color-mix(in srgb, var(--task-cls) 6%, transparent); stroke:var(--task-cls); stroke-width:1.6; }
.st { font-size:15px; font-weight:700; fill:var(--model-fg); } .ss { font-size:10.5px; }
.model { fill:var(--model-bg); stroke:var(--model-muted); stroke-width:1.1; }
.model.next { stroke:var(--task-cls); stroke-width:1.6; stroke-dasharray:5 3; } .tag { font-size:10.5px; font-weight:400; }
.ml { font-size:12.5px; fill:var(--model-fg); } .ml.ours { font-weight:700; fill:var(--task-cls); }
.gpu { fill:var(--model-fg); } .gl { font-size:10.5px; font-weight:700; fill:var(--model-bg); }
.req { fill:var(--eve-blue); } .res { fill:var(--eve-orange); }
</style>
