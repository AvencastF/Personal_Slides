<template>
  <main class="slidev-layout faculty ew-opening">
    <section class="stability">
      <header><slot/></header>
      <figure><slot name="universe"/></figure>
    </section>
    <div class="local-study">
      <figure class="plot"><slot name="scene"/></figure>
      <div class="physics">
        <section class="expansion"><slot name="expansion"/></section>
        <section class="collider"><slot name="transition"/></section>
      </div>
    </div>
    <div class="folio"><SlideCurrentNo/></div>
  </main>
</template>
<style scoped>
.slidev-layout.ew-opening { display:flex; flex-direction:column; padding:0; }
.stability { background:var(--ink); color:var(--paper); display:grid; grid-template-columns: .77fr 1.23fr; align-items:center; gap:24px; padding:20px 38px 12px; }
header :deep(h1) { font-size:43px; line-height:1.03; font-weight:500; letter-spacing:-.036em; text-wrap:balance; margin:0 0 15px; }
header :deep(p) { font-size:18px; line-height:1.35; }
figure { margin:0; }
.stability figure :deep(p) { text-align:right; font-size:12px; margin:-9px 15px 0 0; color:var(--paper); }
.local-study { display:grid; grid-template-columns: .53fr 1fr; gap:36px; padding:10px 38px 0; flex:1; align-items:center; }
.plot { --plot-label:var(--ink); }
.plot :deep(p) { font-size:13px; text-align:center; color:var(--muted); margin:-2px 0 0; }
.physics :deep(h2) { font-size:24px; line-height:1.15; letter-spacing:-.025em; font-weight:600; margin:0; }
.expansion :deep(.katex-display) { margin:12px 0 7px; font-size:21px; }
.expansion :deep(.katex-display > .katex) { text-align:left; }
.expansion :deep(p) { font-size:14px; color:var(--muted); }
.collider { margin-top:13px; padding-top:11px; border-top:1px solid var(--hairline); }
.collider :deep(p) { font-size:18px; line-height:1.3; margin:0; }
.collider :deep(p + p) { margin-top:5px; font-size:15px; }
.collider :deep(strong) { font-weight:600; color:var(--burgundy); }
.folio { margin:6px 38px 12px; text-align:right; color:var(--muted); font-size:10.5px; line-height:1.2; }
</style>
