<script setup>
// Where we are in the talk: the four parts, the current one marked.
defineProps({ at: { type: Number, default: 0 } })
const parts = ['About me', 'Higgs physics at the LHC', 'Foundation model: EveNet', 'Research plan']
</script>

<template>
  <nav class="track"><span v-for="(p, i) in parts" :key="p" :class="{ on: at === i + 1, done: at > i + 1 }"><b>{{ i + 1 }}</b>{{ p }}</span></nav>
</template>

<style scoped>
.track { display:flex; gap:0; margin:0 0 10px; font-size:10.5px; font-weight:650; letter-spacing:.09em; text-transform:uppercase; color:var(--muted); }
.track span { display:flex; align-items:center; gap:6px; padding:0 16px 5px 0; margin-right:16px; border-bottom:1px solid var(--hairline); opacity:.7; }
.track b { font-size:10.5px; font-weight:700; color:var(--muted); }
.track .on { color:var(--sjtu); border-bottom-color:var(--sjtu); opacity:1; font-weight:750; }
.track .on b { color:var(--sjtu); }
</style>
