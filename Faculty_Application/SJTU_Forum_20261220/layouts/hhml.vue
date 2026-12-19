<script setup>
defineProps(['variant', 'section', 'sample', 'citation', 'citationUrl'])
</script>

<template>
  <main class="slidev-layout faculty hhml-page" :class="variant">
    <header>
      <div class="meta"><span>{{ section }}</span><span>{{ sample }}</span></div>
      <slot/>
    </header>
    <div class="pair">
      <section><slot name="left"/></section>
      <section><slot name="right"/></section>
    </div>
    <div class="conclusion"><slot name="reading"/></div>
    <footer><div><slot name="sources"><a :href="citationUrl" target="_blank" rel="noopener noreferrer">{{ citation }}</a></slot></div><SlideCurrentNo/></footer>
  </main>
</template>

<style scoped>
.slidev-layout.hhml-page { padding:0; display:flex; flex-direction:column; }
header { padding:22px 38px 13px; }
.meta, footer { display:flex; justify-content:space-between; align-items:baseline; gap:16px; color:var(--muted); }
.meta { font-size:13px; font-weight:500; }
header :deep(h1) { margin:8px 0 0; font-size:34px; line-height:1.12; letter-spacing:-.035em; }
.channels header { color:var(--paper); background:var(--ink); padding-bottom:19px; }
.channels .meta { color:var(--paper); }
.pair { display:grid; grid-template-columns:1fr 1fr; gap:30px; margin:0 38px; flex:1; align-items:center; min-height:0; }
.pair section { min-width:0; }
.pair :deep(h2) { font-size:19px; font-weight:600; line-height:1.2; margin:0 0 8px; letter-spacing:-.025em; }
.pair :deep(img) { display:block; width:100%; height:250px; object-fit:contain; }
.pair :deep(p) { margin:6px 0 0; font-size:16px; line-height:1.32; }
.channels header, .methods header { padding:16px 32px 9px; }
.channels header :deep(h1), .methods header :deep(h1) { font-size:30px; margin-top:4px; }
.channels .pair, .methods .pair { margin:0 32px; align-items:start; padding-top:10px; }
.channels .pair { grid-template-columns:.95fr 1.05fr; gap:25px; }
.channels .pair section + section { padding-left:16px; border-left:1px solid var(--hairline); }
.channels .pair :deep(h2), .methods .pair :deep(h2) { margin:0 0 5px; font-size:18px; }

.channels .pair :deep(.ggf) { height:76px; object-fit:contain; }
.channels :deep(.loop-labels) { display:flex; justify-content:space-evenly; font-size:12px; color:var(--muted); margin:2px 0 9px; }
.channels .pair :deep(.yield-summary) { font-size:18px; line-height:1.28; margin-top:11px; padding-top:8px; border-top:1px solid var(--hairline); }
.channels .pair :deep(.yield-summary strong) { color:var(--burgundy); font-weight:610; }
.channels .pair :deep(.explorer img) { height:100%; }
.channels :deep(.br-note) { display:flex; align-items:center; gap:6px; font-size:12px; line-height:1.2; color:var(--muted); margin:5px 0 0; }
.channels :deep(.swatch) { width:14px; height:9px; background:var(--curve-wash); border-bottom:2px solid var(--burgundy); }
.hhml-page :deep(ul) { padding-left:1.1em; list-style:disc; margin:6px 0 8px; }
.hhml-page :deep(li) { font-size:16px; line-height:1.28; margin:4px 0; padding-left:2px; }
.hhml-page :deep(li::marker), .hhml-page :deep(li strong) { color:var(--burgundy); }
.channels .conclusion, .methods .conclusion { margin:3px 32px 0; padding-top:6px; }
.methods .pair { grid-template-columns:1fr 1fr; gap:27px; }
.methods .pair :deep(img) { height:208px; }
.methods .pair :deep(li) { font-size:16px; line-height:1.24; }
.channels footer, .methods footer { margin:6px 32px 9px; }
footer :deep(a) { color:inherit; text-decoration:none; }
.spin .pair { grid-template-columns:1.06fr .94fr; gap:30px; }
.spin .pair section:first-child { background:var(--ink); color:var(--paper); padding:17px 12px 2px; }
.spin .pair :deep(.decay) { margin-left:18px; }
.spin .pair :deep(.decay p) { font-size:23px; }
.spin .pair :deep(h2) { font-size:24px; }
.spin .pair section:last-child :deep(p) { font-size:19px; line-height:1.35; }
.spin .pair :deep(.katex-display) { font-size:20px; margin:20px 0 9px; }
.spin .pair :deep(.katex-display > .katex) { text-align:left; }
.conclusion { margin:8px 38px 0; padding-top:10px; border-top:1px solid var(--brass); font-size:17px; line-height:1.28; }
.conclusion :deep(strong) { color:var(--burgundy); font-weight:650; }
.spin .conclusion { margin:7px 0 0; padding:10px 38px; color:var(--paper); background:var(--ink); border:0; }
.spin .conclusion :deep(strong) { color:var(--paper); font-size:20px; font-weight:500; }
footer { margin:8px 38px 12px; font-size:11px; line-height:1.25; }
footer a { color:inherit; text-decoration:none; }
</style>
