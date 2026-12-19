<script setup>
// Part 4 opener: many task-specific models replaced by one pretrained model, in language and in proteins; physics asked as an open question.
defineProps({ step: { type: Number, default: 3 } })
const rows = [
  { f: 'Human language', small: ['translation', 'sentiment', 'OCR', 'summaries'], big: 'one language model', ex: 'ChatGPT, DeepSeek, Qwen', when: 'since 2022' },
  { f: 'Protein structure', small: ['physics-based folding', 'templates', 'contact maps'], big: 'AlphaFold', ex: 'Nobel Prize in Chemistry 2024', when: 'since 2020' },
  { f: 'Physics experiments', small: ['LHC', 'neutrinos', 'dark matter', 'cosmology'], big: '?', ex: 'one model for physics data?', when: 'next', q: true },
]
</script>

<template>
  <div class="mo">
    <div v-for="(r, i) in rows" :key="r.f" class="row" :class="{ off: i >= step, q: r.q }">
      <p class="f"><b>{{ r.f }}</b><small>{{ r.when }}</small></p>
      <p class="small"><span v-for="s in r.small" :key="s">{{ s }}</span><small>one model per task</small></p>
      <svg class="arr" viewBox="0 0 60 20"><path d="M2 10H52M44 3l9 7-9 7" /></svg>
      <p class="big"><b>{{ r.big }}</b><small>{{ r.ex }}</small></p>
    </div>
  </div>
</template>

<style scoped>
.mo { display:grid; gap:12px; }
.row { display:grid; grid-template-columns:200px 1fr 64px 290px; gap:16px; align-items:center; padding:12px 18px; border:1px solid var(--hairline); border-radius:10px; transition:opacity .5s, transform .5s; }
.row.off { opacity:0; transform:translateY(6px); }
.row p { margin:0; }
.f b { display:block; font-size:18px; color:var(--ink); }
.f small { font-size:12.5px; color:var(--muted); }
.small { display:flex; flex-wrap:wrap; gap:6px; align-items:center; }
.small span { padding:3px 9px; border:1px solid var(--hairline); border-radius:5px; font-size:13px; color:var(--muted); background:var(--paper); }
.small small { flex-basis:100%; font-size:11.5px; color:var(--muted); }
.arr { width:60px; height:20px; }
.arr path { fill:none; stroke:var(--sjtu); stroke-width:2; }
.big { padding:9px 14px; border-radius:8px; background:var(--sjtu); }
.big b { display:block; font-size:20px; line-height:1.2; color:var(--paper); }
.big small { font-size:12.5px; color:color-mix(in srgb, var(--paper) 82%, transparent); }
.q { border:1.5px solid var(--sjtu); background:color-mix(in srgb, var(--sjtu) 4%, transparent); }
.q .big { background:transparent; border:2px dashed var(--sjtu); }
.q .big b { color:var(--sjtu); font-size:26px; }
.q .big small { color:var(--sjtu); font-weight:600; }
.q .arr path { stroke-dasharray:5 4; }
</style>
