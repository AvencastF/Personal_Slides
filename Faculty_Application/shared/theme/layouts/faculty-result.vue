<script setup>
defineProps(['section', 'citation', 'citationUrl'])
</script>

<template>
  <main class="slidev-layout faculty faculty-result">
    <p class="eyebrow">{{ section }}</p>
    <slot />
    <div class="result-grid">
      <figure><slot name="figure" /></figure>
      <aside class="interpretation"><slot name="interpretation" /></aside>
    </div>
    <footer v-if="citation">
      <a v-if="citationUrl" :href="citationUrl" target="_blank" rel="noopener noreferrer">{{ citation }}</a>
      <span v-else>{{ citation }}</span>
    </footer>
    <span class="page-number"><SlideCurrentNo /></span>
  </main>
</template>
