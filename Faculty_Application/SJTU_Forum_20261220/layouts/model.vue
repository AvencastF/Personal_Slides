<script setup>
defineProps({ part: { type: Number, default: 3 } })
// EveNet pages. All colours come from the --model-* and --task-* tokens in shared/theme/tokens.css.
</script>

<template>
  <main class="slidev-layout faculty model">
    <Track :at="part" />
    <header>
      <slot/>
      <div class="rule"></div>
      <div v-if="$slots.subtitle" class="subtitle"><slot name="subtitle"/></div>
    </header>
    <div class="stage"><slot name="stage"/></div>
    <span class="page"><SlideCurrentNo/></span>
  </main>
</template>

<style scoped>
.slidev-layout.model { padding:16px 40px 18px; display:flex; flex-direction:column; background:var(--model-bg); color:var(--model-fg); }
header, .stage { position:relative; }
header :deep(h1) { font-size:30px; line-height:1.14; font-weight:620; letter-spacing:-.032em; color:var(--ink); margin:0; }
.rule { position:relative; height:1px; margin:10px 0 6px; background:var(--hairline); }
.rule::before { content:''; position:absolute; left:0; top:-1px; width:58px; height:3px; background:var(--sjtu); }
.subtitle, .subtitle :deep(p) { font-size:14.5px; line-height:1.25; font-weight:500; color:var(--model-muted); margin:0; }
.stage { flex:1; min-height:0; padding-top:8px; padding-bottom:14px; }
header :deep(.mp) { top:auto; bottom:12px; display:flex; align-items:baseline; gap:8px; padding:3px 10px; }
header :deep(.mp p) { margin:0; }
.page { position:absolute; right:40px; bottom:6px; font-size:10.5px; color:var(--model-muted); }

/* Result pages: figure and a short list, same list language as the rest of the deck. */
.stage :deep(.cols) { display:grid; grid-template-columns:var(--cols, 1fr 1fr); gap:34px; align-items:center; height:100%; }
.stage :deep(.cols.top) { align-items:start; }
.stage :deep(figure) { margin:0; }
.stage :deep(figure img) { display:block; width:100%; height:auto; mix-blend-mode:multiply; }
.stage :deep(figcaption) { margin-top:5px; font-size:12px; line-height:1.3; font-style:italic; color:var(--model-muted); text-align:center; }
.stage :deep(h2) { font-size:13px; font-weight:650; letter-spacing:.07em; text-transform:uppercase; color:var(--model-muted); margin:0 0 8px; }
.stage :deep(ul) { list-style:none; margin:0; padding:0; }
.stage :deep(ul > li) { position:relative; padding-left:21px; margin:0 0 13px; font-size:18.5px; line-height:1.27; font-weight:500; }
.stage :deep(ul > li::before) { content:''; position:absolute; left:1px; top:.44em; width:9px; height:9px; background:var(--model-accent); }
.stage :deep(ul ul) { margin:4px 0 0; }
.stage :deep(ul ul > li) { padding-left:17px; margin:0 0 3px; font-size:16px; line-height:1.3; font-weight:400; }
.stage :deep(ul ul > li::before) { left:2px; top:.56em; width:5px; height:5px; border-radius:50%; background:var(--model-muted); }
.stage :deep(strong) { color:var(--model-accent); font-weight:700; }
.stage :deep(em) { font-style:italic; color:var(--blue); }
.stage :deep(mark) { background:none; color:var(--task-cls); font-weight:700; }
.stage :deep(a) { font-style:italic; color:var(--blue); text-decoration:none; border-bottom:1px solid color-mix(in srgb, var(--blue) 45%, transparent); }
.stage :deep(.katex) { font-size:1.04em; white-space:nowrap; }
.stage :deep(table) { width:100%; border-collapse:collapse; font-size:16px; line-height:1.25; }
.stage :deep(th) { text-align:left; padding:0 12px 7px 0; font-size:12.5px; font-weight:650; letter-spacing:.07em; text-transform:uppercase; color:var(--model-muted); border-bottom:1.5px solid var(--model-fg); white-space:nowrap; }
.stage :deep(td) { padding:11px 12px 11px 0; border-bottom:1px solid var(--model-line); vertical-align:middle; }
.stage :deep(.roomy td) { padding-top:17px; padding-bottom:17px; }
.stage :deep(td:first-child) { font-size:17.5px; font-weight:700; color:var(--model-accent); white-space:nowrap; }
.stage :deep(td small) { display:block; margin-top:2px; font-size:13px; font-weight:400; color:var(--model-muted); }
.stage :deep(td.num) { white-space:nowrap; font-variant-numeric:tabular-nums; }
.stage :deep(td.win) { font-size:19px; font-weight:700; color:var(--task-cls); white-space:nowrap; }
.stage :deep(.tag) { display:inline-block; min-width:26px; padding:1px 6px; border:1.2px solid var(--model-accent); border-radius:4px; font-size:12px; font-weight:700; color:var(--model-accent); text-align:center; }
.stage :deep(.tag.plain) { border-color:var(--model-line); color:var(--model-muted); }
</style>
