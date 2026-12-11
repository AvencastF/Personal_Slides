<script setup>
const multilepton = ['4ℓ + 2b', '3ℓ', '2ℓ same-charge', '2ℓ same-charge + τ', '2ℓ + 2τ', 'ℓ + 2τ']
const photon = ['γγ + ℓ', 'γγ + τ', 'γγ + 2(ℓ, τ)']
</script>
<template>
  <div class="channel-map" aria-label="All nine published Run 2 search subchannels">
    <div v-for="(channels, column) in [multilepton, photon]" :key="column">
      <h3>{{ column ? 'Diphoton + multilepton' : 'Multilepton' }}</h3>
      <ul>
        <li v-for="channel in channels" :key="channel" :class="{ thesis: channel === '3ℓ' }">
          {{ channel }}
          <small v-if="channel === '3ℓ'">PhD analysis</small>
        </li>
      </ul>
    </div>
    <p>ℓ = electron or muon · τ = hadronic tau decay · b = b jet</p>
  </div>
</template>
<style scoped>
.channel-map { display: grid; grid-template-columns: 1fr 1fr; gap: 13px 22px; }
.channel-map h3 { font-size: 17px; font-weight: 600; color: var(--blue); margin: 0 0 7px; }
.channel-map ul { margin: 0; padding: 0; list-style: none; }
.channel-map li { margin: 0; padding: 3px 9px; border-top: 1px solid var(--hairline); font-size: 19px; line-height: 1.4; display: flex; align-items: center; justify-content: space-between; }
.channel-map li.thesis { background: var(--curve-wash); color: var(--burgundy); box-shadow: inset 3px 0 var(--burgundy); }
.channel-map small { font-size: 14px; }
.channel-map p { grid-column: 1 / -1; font-size: 15px; color: var(--muted); }
</style>
