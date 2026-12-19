<script setup>
// Stage 1 against stage 2: the language model calls the physics model as a tool, or carries it inside as a physics core.
defineProps({ step: { type: Number, default: 1 } })
</script>

<template>
  <div class="tc">
    <div class="pane">
      <p class="hd"><span>Stage 1</span>calls it as a tool</p>
      <div class="flow">
        <div class="box llm"><b>Language model</b><small>reasons in words</small></div>
        <div class="gap"><i>text</i><svg viewBox="0 0 40 24"><path d="M2 8H34M28 3l6 5-6 5M38 17H6M12 12l-6 5 6 5" /></svg><i>numbers</i></div>
        <div class="box fm"><b>EveNet</b><small>reads physics data</small></div>
      </div>
      <p class="note">two models: a translation step between them</p>
    </div>
    <div class="pane two" :class="{ off: step < 1 }">
      <p class="hd"><span>Stage 2</span>thinks with it</p>
      <div class="one">
        <div class="box llm wide"><b>Language model</b>
          <div class="box fm in"><b>physics core</b><small>knows physics both ways</small></div>
        </div>
      </div>
      <p class="note">one model: one consistent picture, inside</p>
    </div>
  </div>
</template>

<style scoped>
.tc { display:grid; gap:10px; }
.pane { padding:9px 14px 8px; border:1px solid var(--hairline); border-radius:9px; transition:opacity .5s; }
.pane.two { border:1.5px solid var(--sjtu); background:color-mix(in srgb, var(--sjtu) 4%, transparent); }
.pane.off { opacity:0; }
.pane p { margin:0; }
.hd { font-size:15px; font-weight:700; color:var(--ink); margin-bottom:7px !important; }
.hd span { display:inline-block; margin-right:8px; padding:1px 8px; border-radius:4px; font-size:10.5px; letter-spacing:.1em; text-transform:uppercase; color:var(--paper); background:var(--muted); vertical-align:2px; }
.two .hd span { background:var(--sjtu); }
.flow { display:grid; grid-template-columns:1fr 96px 1fr; align-items:center; gap:6px; }
.box { padding:7px 10px; border-radius:7px; text-align:center; }
.box b { display:block; font-size:14.5px; line-height:1.2; }
.box small { display:block; font-size:11.5px; line-height:1.2; }
.llm { border:1px solid var(--muted); background:var(--paper); }
.llm b { color:var(--ink); } .llm small { color:var(--muted); }
.fm { background:var(--sjtu); } .fm b { color:var(--paper); } .fm small { color:color-mix(in srgb, var(--paper) 82%, transparent); }
.gap { display:grid; justify-items:center; gap:0; }
.gap i { font-size:10.5px; font-style:normal; color:var(--muted); }
.gap svg { width:46px; height:26px; }
.gap path { fill:none; stroke:var(--muted); stroke-width:1.6; stroke-dasharray:3 3; }
.one { display:flex; justify-content:center; }
.wide { width:78%; padding:7px 12px 10px; border-color:var(--sjtu); }
.in { margin:7px auto 0; width:62%; }
.note { margin-top:6px !important; font-size:12px; text-align:center; color:var(--muted); }
.two .note { color:var(--sjtu); font-weight:600; }
</style>
