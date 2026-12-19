<script setup>
import engraving from '../assets/engraved-field.webp'
</script>

<template>
  <div class="inference-scene">
    <img :src="engraving" alt="Engraved collision tracks rise from a folded landscape, weave an open EveNet sphere, and unfold into a distant spiral galaxy.">
  </div>
</template>

<style scoped>
.inference-scene, .inference-scene img {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
}

.inference-scene::after {
  content: '';
  position: absolute;
  inset: 0;
  background: radial-gradient(ellipse 76% 94% at 7% 37%, var(--cover-bg) 8%,
    color-mix(in srgb, var(--cover-bg) 94%, transparent) 48%, transparent 87%);
}
</style>
