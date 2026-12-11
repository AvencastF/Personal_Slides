<script setup>
// EveAgent, after Figs. 1 and 2 of the paper (Huang, Liu, Zhang, Chou, Hsu, Xu, December 2026):
// the physicist talks to the agent; the agent plans, executes and reviews; it stands on two things,
// the foundation model (EveNet) and a physics wiki. A highlight runs through plan, execute, review.
const stages = [
  { k: 'Plan', t: 'reads the data, writes the analysis plan', g: 'approved by the physicist' },
  { k: 'Execute', t: 'five agents: convert, fine-tune, predict, export, extract' },
  { k: 'Review', t: 'an independent agent recomputes the result blind' },
]
</script>

<template>
  <div class="ea">
    <div class="who"><b>Physicist</b><span class="q">“Measure the entanglement of top-quark pairs.”</span></div>
    <p class="link"><span>goal, approval ↓</span><span>↑ plan, result, caveats</span></p>
    <div class="agent">
      <p class="name">EveAgent <small>language-model agents</small></p>
      <div class="stages">
        <div v-for="(s, i) in stages" :key="s.k" class="stg" :style="{ '--i': i }"><b>{{ s.k }}</b><span>{{ s.t }}</span><i v-if="s.g">✓ {{ s.g }}</i></div>
      </div>
    </div>
    <p class="link up"><span>↓ adapts and runs</span><span>↓ looks up</span></p>
    <div class="base">
      <div class="fm">
        <p class="name"><EveNetMark /> <small>foundation model</small></p>
        <p class="d">One pretrained representation of a collision; the agent only chooses the heads.</p>
        <p class="chips"><span>classify</span><span>assign</span><span>generate</span></p>
      </div>
      <div class="wiki">
        <p class="name">Physics wiki <small>memory</small></p>
        <p class="d">What an experimentalist knows, kept across analyses.</p>
        <p class="chips"><span>papers</span><span>tools</span><span>procedures</span></p>
      </div>
    </div>
  </div>
</template>

<style scoped>
.ea { display:flex; flex-direction:column; }
.ea p { margin:0; }
.who { display:flex; align-items:baseline; gap:12px; padding:7px 12px; border:1.3px solid var(--model-line); border-radius:8px; background:var(--model-panel); }
.who b { font-size:15px; color:var(--model-fg); } .q { font-size:12.5px; font-style:italic; color:var(--task-cls); }
.link { display:flex; justify-content:space-around; padding:3px 0; font-size:11px; color:var(--model-muted); }
.agent { padding:8px 12px 10px; border:1.6px solid var(--model-accent); border-radius:9px; }
.name { font-size:16.5px; font-weight:700; color:var(--model-fg); }
.name small { margin-left:6px; font-size:10.5px; font-weight:650; letter-spacing:.06em; text-transform:uppercase; color:var(--model-muted); }
.stages { display:grid; grid-template-columns:repeat(3, 1fr); gap:8px; margin-top:6px; }
.stg { padding:6px 9px 7px; border:1.3px solid var(--model-line); border-radius:7px; background:var(--model-panel); animation:lit 7.5s calc(var(--i) * 2.5s) infinite; }
.stg b { display:block; font-size:14px; color:var(--model-fg); }
.stg span { display:block; font-size:11.5px; line-height:1.3; color:var(--model-muted); }
.stg i { display:block; margin-top:3px; font-size:11.5px; font-style:normal; font-weight:700; color:var(--model-accent); }
.base { display:grid; grid-template-columns:1.25fr 1fr; gap:10px; }
.fm, .wiki { padding:8px 12px 10px; border-radius:9px; }
.fm { border:2px solid var(--task-cls); background:color-mix(in srgb, var(--task-cls) 7%, transparent); }
.wiki { border:2px solid var(--brass); background:color-mix(in srgb, var(--brass) 8%, transparent); }
.d { margin-top:3px !important; font-size:12.5px; line-height:1.32; color:var(--model-fg); }
.chips { display:flex; flex-wrap:wrap; gap:5px; margin-top:6px !important; }
.chips span { padding:1px 9px; border-radius:20px; background:var(--model-bg); border:1px solid var(--model-line); font-size:11.5px; color:var(--model-muted); }
@keyframes lit { 0%, 30% { border-color:var(--model-accent); box-shadow:0 0 0 3px color-mix(in srgb, var(--model-accent) 14%, transparent); } 36%, 100% { border-color:var(--model-line); box-shadow:none; } }
</style>
