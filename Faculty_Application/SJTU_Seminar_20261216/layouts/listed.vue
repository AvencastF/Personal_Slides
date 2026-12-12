<script setup>
defineProps(['variant'])
</script>

<template>
  <main class="slidev-layout faculty listed" :class="variant">
    <header>
      <slot/>
      <div class="rule"></div>
      <div v-if="$slots.subtitle" class="subtitle"><slot name="subtitle"/></div>
    </header>
    <div class="body">
      <section class="left"><slot name="left"/></section>
      <section class="right"><slot name="right"/></section>
    </div>
    <div v-if="$slots.wide" class="wide"><slot name="wide"/></div>
    <div v-if="$slots.ask" class="ask"><slot name="ask"/></div>
    <footer v-if="$slots.sources" class="sources"><slot name="sources"/></footer>
    <span class="page"><SlideCurrentNo/></span>
  </main>
</template>

<style scoped>
.slidev-layout.listed { padding:23px 40px 20px; display:flex; flex-direction:column; }

/* Headline: title in the main colour on the page ground, a rule, then the subtitle. */
header { position:relative; }
header :deep(h1) { font-size:31px; line-height:1.12; font-weight:620; letter-spacing:-.032em; color:var(--ink); margin:0; }
.rule { position:relative; height:1px; margin:11px 0 7px; background:var(--hairline); }
.rule::before { content:''; position:absolute; left:0; top:-1px; width:58px; height:3px; background:var(--burgundy); }
.subtitle, .subtitle :deep(p) { font-size:14.5px; line-height:1.25; font-weight:500; color:var(--muted); }

.body { flex:1; min-height:0; display:grid; grid-template-columns:1fr 1fr; gap:34px; padding-top:13px; align-items:start; }
.body section { min-width:0; }
.page { position:absolute; right:40px; bottom:6px; font-size:10.5px; color:var(--muted); }

/* Two-level lists: one statement per line, details indented below it. */
.listed :deep(h2) { font-size:13.5px; font-weight:650; letter-spacing:.07em; text-transform:uppercase; color:var(--muted); margin:0 0 7px; }
.listed :deep(ul) { list-style:none; margin:0; padding:0; }
.listed :deep(ul > li) { position:relative; padding-left:21px; margin:0 0 9px; font-size:19px; line-height:1.27; font-weight:500; }
.listed :deep(ul > li::before) { content:''; position:absolute; left:1px; top:.44em; width:9px; height:9px; background:var(--burgundy); }
.listed :deep(ul ul) { margin:4px 0 0; }
.listed :deep(ul ul > li) { padding-left:17px; margin:0 0 3px; font-size:16.5px; line-height:1.3; font-weight:400; }
.listed :deep(ul ul > li::before) { left:2px; top:.56em; width:5px; height:5px; border-radius:50%; background:var(--muted); }
.listed :deep(strong) { color:var(--burgundy); font-weight:700; }
.listed :deep(em) { font-style:italic; color:var(--blue); }
.listed :deep(mark) { background:none; color:#a4601c; font-weight:700; }
.listed :deep(p) { margin:0; }
.listed :deep(.katex) { font-size:1.06em; }
.listed :deep(strong .katex) { font-weight:700; }
.listed :deep(a.ref) { font-style:italic; color:var(--blue); text-decoration:none; border-bottom:1px solid color-mix(in srgb, var(--blue) 45%, transparent); }

/* The question a slide hands to the next part of the talk. */
.ask { margin-top:9px; padding:8px 16px 9px; border:1.5px solid var(--burgundy); border-radius:7px; background:color-mix(in srgb, var(--burgundy) 5%, var(--paper)); }
.ask :deep(.context) { font-size:14.5px; line-height:1.3; color:var(--ink); white-space:nowrap; }
.ask :deep(.question) { margin-top:2px; font-size:22px; line-height:1.25; font-weight:700; letter-spacing:-.015em; color:var(--burgundy); white-space:nowrap; }

/* Slide 3 */
.intro .body { grid-template-columns:1fr 1fr; gap:30px; }
.intro .left :deep(ul ul > li) { font-size:16px; }
.intro .right { padding-left:26px; border-left:1px solid var(--hairline); align-self:stretch; }
.intro :deep(.rig) { display:grid; grid-template-columns:.62fr 1fr; gap:8px; align-items:center; margin:0 0 9px; }
.intro :deep(.rig img) { display:block; width:100%; height:158px; object-fit:contain; mix-blend-mode:multiply; }
.intro .left :deep(ul > li) { margin-bottom:10px; }
.intro :deep(.ggf) { display:block; width:100%; height:86px; object-fit:contain; margin:0 0 8px; mix-blend-mode:multiply; }
.intro .right :deep(h2:not(:first-child)) { margin-top:16px; }
.intro :deep(h2 + ul) { margin-bottom:9px; }
.intro .right :deep(ul > li) { font-size:17.5px; margin-bottom:0; }
.intro :deep(.br-note) { display:flex; align-items:center; gap:7px; font-size:15.5px; line-height:1.25; margin-top:8px; }
.intro :deep(.swatch) { flex:none; width:15px; height:11px; background:color-mix(in srgb, var(--burgundy) 13%, var(--paper)); border-bottom:2px solid var(--burgundy); }

/* Slide 4 */
.study .body { grid-template-columns:1.02fr 1fr; gap:32px; padding:13px 0 8px; align-items:stretch; }
.study .right { padding-left:25px; border-left:1px solid var(--hairline); }
.study :deep(h2) { font-size:20px; letter-spacing:-.02em; text-transform:none; line-height:1.2; color:var(--ink); margin:0 0 5px; }
.study :deep(figure) { margin:0; }
.study :deep(.map) { width:80%; margin:0 auto 7px; }
.study .left :deep(ul ul > li) { font-size:15.5px; margin-bottom:2px; }
.study :deep(.limits-heading) { display:flex; align-items:baseline; justify-content:space-between; gap:10px; }
.study :deep(.limits-heading a) { font-size:12px; line-height:1.3; white-space:nowrap; }
.study :deep(.limits .plot) { position:relative; width:302px; margin:0 auto; aspect-ratio:1800/1440; }
.study :deep(.limits img) { display:block; width:100%; height:100%; mix-blend-mode:multiply; }
.study :deep(.limits i) { position:absolute; left:.5%; width:99%; height:5.6%; border:1.4px solid var(--burgundy); background:color-mix(in srgb, var(--burgundy) 7%, transparent); }
.study :deep(.limits .row-3l) { top:31.1%; }
.study :deep(.limits .row-all) { top:85.9%; }
.study :deep(.combined) { padding-top:7px; margin-top:6px; border-top:1px solid var(--hairline); }
.study :deep(.combined > span) { font-size:13px; color:var(--muted); }
.study :deep(.combined > div) { display:flex; align-items:baseline; gap:7px; font-size:17px; }
.study :deep(.combined small) { font-size:13px; color:var(--muted); margin-right:14px; }
.study .ask { display:block; margin:0; padding:11px 0 4px; border:0; border-top:2px solid var(--burgundy); border-radius:0; background:none; }
.study :deep(.role) { display:grid; grid-template-columns:118px 1fr; column-gap:18px; align-items:baseline; }
.study :deep(.role > span) { grid-row:1 / 3; font-size:12.5px; font-weight:650; letter-spacing:.08em; text-transform:uppercase; color:var(--muted); }
.study :deep(.role p) { margin:0; font-size:17px; line-height:1.25; font-weight:400; color:var(--ink); white-space:nowrap; }
.study :deep(.role p strong) { color:var(--burgundy); font-weight:700; }
.study :deep(.role .sub) { margin-top:3px; }
.study .page { bottom:20px; }

/* HH channels and combinations */
.hh-combinations .body { grid-template-columns:.9fr 1.1fr; padding-top:20px; gap:30px; }
.hh-combinations .right { border-left:1px solid var(--hairline); padding-left:25px; }
.hh-combinations :deep(h2) { font-size:20px; color:var(--ink); text-transform:none; letter-spacing:-.02em; margin-bottom:14px; }
.hh-combinations :deep(ul > li) { margin-bottom:14px; }
.hh-combinations :deep(ul ul > li) { font-size:16px; margin-bottom:4px; }
.hh-combinations :deep(a.ref) { font-size:12px; white-space:nowrap; }
.hh-combinations .left :deep(ul > li) { font-size:16px; margin-bottom:6px; }
.hh-combinations :deep(.bbtt-score) { display:grid; grid-template-columns:minmax(0, 2.35fr) minmax(0,1fr); gap:11px; align-items:center; margin:9px 0 6px; }
.hh-combinations :deep(.bbtt-score img) { display:block; width:100%; max-height:220px; object-fit:contain; mix-blend-mode:multiply; }
.hh-combinations :deep(.bbtt-score figcaption) { font-size:14px; line-height:1.3; }
.hh-combinations :deep(.bbtt-score p) { margin:5px 0; }
.hh-combinations :deep(.bbtt-significance) { border-top:1px solid var(--hairline); padding-top:7px; font-size:15px; line-height:1.3; }
.hh-combinations :deep(.fit-reference) { color:var(--muted); font-size:13px; }
.hh-combinations :deep(.fit-reference) { margin-top:6px; }

/* Spin: role and question above, the three systems below. */
.spin .body { flex:none; grid-template-columns:1fr 270px; gap:36px; padding-top:13px; align-items:center; }
.spin .body { padding-top:20px; }
.spin .left :deep(ul > li) { margin-bottom:17px; }
.spin .left :deep(ul ul) { margin-top:5px; }
.spin .left :deep(ul ul > li) { margin-bottom:5px; }
.spin :deep(figure) { margin:0; }
.spin :deep(figcaption) { margin-top:3px; text-align:center; font-size:13px; line-height:1.25; font-weight:600; color:var(--burgundy); }
.wide { flex:1; display:flex; flex-direction:column; justify-content:center; }
.wide :deep(table) { width:100%; border-collapse:collapse; font-size:16px; line-height:1.25; }
.wide :deep(td), .wide :deep(th) { white-space:nowrap; }
.wide :deep(th) { text-align:left; padding:0 10px 5px 0; font-size:12.5px; font-weight:650; letter-spacing:.07em; text-transform:uppercase; color:var(--muted); border-bottom:1.5px solid var(--ink); }
.wide :deep(td) { padding:5px 10px 5px 0; border-bottom:1px solid var(--hairline); vertical-align:baseline; }
.wide :deep(td:first-child) { font-size:18px; font-weight:700; color:var(--burgundy); white-space:nowrap; }
.wide :deep(td:first-child .katex) { font-size:1.05em; }
.wide :deep(td:last-child) { color:var(--ink); }

/* EveNet reveal */
.stage .body { display:none; }
.stage .wide { justify-content:flex-start; padding-top:14px; }
</style>
