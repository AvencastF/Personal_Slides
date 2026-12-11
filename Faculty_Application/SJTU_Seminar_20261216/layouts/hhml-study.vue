<template>
  <main class="slidev-layout faculty hhml-study">
    <header><div class="sample">ATLAS multilepton search <span>13 TeV · 140 fb⁻¹</span></div><slot/></header>
    <div class="study">
      <section class="three"><slot name="three"/></section>
      <section class="tau"><slot name="tau"/></section>
      <section class="transfer"><slot name="transfer"/></section>
    </div>
    <div class="result"><slot name="result"/></div>
    <footer><slot name="sources"/><SlideCurrentNo/></footer>
  </main>
</template>

<style scoped>
.slidev-layout.hhml-study { padding:25px 36px 13px; display:flex; flex-direction:column; }
.sample { color:var(--muted); font-size:13px; line-height:1.2; }
.sample span { margin-left:12px; border-left:1px solid var(--hairline); padding-left:12px; }
header :deep(h1) { font-size:35px; font-weight:550; letter-spacing:-.035em; line-height:1.12; margin:8px 0 0; }
.study { flex:1; display:grid; grid-template-columns:.8fr 1.28fr .98fr; gap:24px; align-content:center; }
.study section { min-width:0; border-top:2px solid var(--hairline); padding-top:12px; }
.study section:last-child { border-color:var(--brass); }
.study :deep(h2) { font-size:21px; font-weight:600; line-height:1.2; margin:0 0 14px; letter-spacing:-.025em; }
.study :deep(p) { margin:0 0 12px; font-size:17px; line-height:1.36; }
.three :deep(p:first-of-type) { font-size:42px; line-height:1.1; color:var(--burgundy); margin:0 0 11px; }
.three :deep(p:last-child) { font-size:15px; color:var(--muted); margin-top:15px; }
.tau :deep(img) { display:block; width:100%; height:200px; object-fit:contain; object-position:left center; }
.tau :deep(p:last-child) { font-size:16px; margin:8px 0 0; }
.transfer :deep(p:last-child) { color:var(--burgundy); }
.result { border-top:1px solid var(--hairline); padding:10px 0 0; font-size:16px; }
footer { display:flex; justify-content:space-between; margin-top:12px; color:var(--muted); font-size:11px; line-height:1.2; }
footer :deep(a) { color:inherit; text-decoration:none; }
</style>
