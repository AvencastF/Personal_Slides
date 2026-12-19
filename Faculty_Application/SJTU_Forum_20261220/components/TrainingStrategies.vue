<template>
  <div class="strategies">
    <h3>Signal extraction in three Run 2 subchannels</h3>
    <dl>
      <div><dt>Three leptons</dt><dd>One boosted decision tree (BDT) trained against all backgrounds</dd></div>
      <div><dt>Two same-charge leptons</dt><dd>Three background-specific BDTs feed a final classifier</dd></div>
      <div><dt>Two photons + two leptons or taus</dt><dd>Low event yields. The preselection defines the signal region.</dd></div>
    </dl>
    <p>Could each subchannel adapt a common model pretrained on simulated collisions?</p>
  </div>
</template>
<style scoped>
.strategies h3 { font-size: 18px; margin: 0 0 10px; font-weight: 600; color: var(--blue); }
.strategies dl { margin: 0; }
.strategies dl div { display: grid; grid-template-columns: 40% 1fr; gap: 18px; align-items: center; padding: 12px 0; border-top: 1px solid var(--hairline); font-size: 17px; line-height: 1.28; }
.strategies dt { font-weight: 590; }
.strategies dd { margin: 0; }
.strategies p { font-size: 19px; line-height: 1.31; color: var(--burgundy); border-left: 3px solid var(--brass); padding-left: 13px; margin-top: 16px; }
</style>
