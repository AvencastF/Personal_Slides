<script setup>
defineProps(['series', 'speaker', 'affiliation', 'date'])
</script>

<template>
  <main class="slidev-layout faculty faculty-cover">
    <div class="art"><slot name="art" /></div>
    <div class="cover-copy">
      <p class="eyebrow">{{ series }}</p>
      <slot />
      <div class="byline"><strong>{{ speaker }}</strong><span>{{ affiliation }}</span></div>
      <time>{{ date }}</time>
    </div>
  </main>
</template>
