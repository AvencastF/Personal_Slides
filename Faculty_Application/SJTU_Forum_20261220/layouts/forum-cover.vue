<script setup>
defineProps(['event', 'date', 'speaker', 'affiliation', 'option'])
</script>

<template>
  <main class="slidev-layout faculty fcover">
    <div class="art"><slot name="art"/></div>
    <div class="copy">
      <div class="logos"><slot name="logos"/></div>
      <p class="event"><template v-for="(l, i) in (event || '').split('|')" :key="i">{{ l }}<br></template></p>
      <div class="title"><slot/></div>
      <div class="who"><strong>{{ speaker }}</strong><span>{{ affiliation }}</span><time>{{ date }}</time></div>
    </div>
    <p v-if="option" class="opt">{{ option }}</p>
  </main>
</template>

<style scoped>
.slidev-layout.fcover { padding:0; background:var(--paper); color:var(--ink); }
.art { position:absolute; inset:0; }
.copy { position:absolute; left:58px; top:34px; }
.event { line-height:1.65; margin:0; font-size:11.5px; font-weight:650; letter-spacing:.14em; text-transform:uppercase; color:var(--sjtu); }
.title { margin-top:30px; animation:rise 1s .2s both; }
.title :deep(h1) { margin:0; font-family:Baskerville, 'Times New Roman', serif; font-size:60px; line-height:1.04; font-weight:400; letter-spacing:-.03em; color:var(--ink); }
.title :deep(h1 em) { font-style:normal; color:var(--sjtu); }
.title :deep(p) { margin:16px 0 0; font-size:24px; font-weight:500; letter-spacing:-.02em; color:var(--ink); }
.title :deep(p em) { font-style:normal; color:var(--sjtu); }
.who { margin-top:30px; padding-top:16px; border-top:1px solid var(--hairline); width:330px; display:flex; flex-direction:column; gap:2px; animation:rise 1s .5s both; }
.who strong { font-size:21px; font-weight:700; color:var(--ink); }
.who span { font-size:14.5px; color:var(--ink); }
.who time { margin-top:6px; font-size:13.5px; color:var(--muted); }
.logos { margin:0 0 20px; }
.logos :deep(p) { display:flex; align-items:center; gap:18px; margin:0; }
.opt { position:absolute; right:22px; bottom:16px; margin:0; padding:4px 10px; border-radius:4px; font-size:12px; font-weight:700; letter-spacing:.08em; text-transform:uppercase; color:#fff; background:var(--mine); }
.logos :deep(img) { height:34px; width:auto; mix-blend-mode:multiply; }
.logos :deep(img + img) { height:27px; }
@keyframes rise { from { opacity:0; transform:translateY(12px); } }
</style>
