<script setup>
// Institute logos on the title and closing pages. Paths follow the deployment base.
const base = import.meta.env.BASE_URL
</script>

<template>
  <div class="cover-logos">
    <img :src="`${base}logos/sjtu.svg`" alt="Shanghai Jiao Tong University">
    <img :src="`${base}logos/uw.svg`" alt="University of Washington">
  </div>
</template>

<style scoped>
.cover-logos { position:absolute; left:0; bottom:30px; display:flex; align-items:center; gap:22px; }
.cover-logos img { height:46px; width:auto; }
.cover-logos img + img { height:34px; }
</style>
