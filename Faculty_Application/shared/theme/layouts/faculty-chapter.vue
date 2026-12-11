<script setup>
defineProps(['section'])
</script>

<template>
  <main class="slidev-layout faculty faculty-chapter">
    <p class="eyebrow">{{ section }}</p>
    <slot />
  </main>
</template>
