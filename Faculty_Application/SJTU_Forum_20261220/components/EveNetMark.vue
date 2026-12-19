<script setup>
// The EveNet name with its mark in one colour: <EveNetMark /> wherever the model is named in a title.
const logo = `url(${import.meta.env.BASE_URL}evenet-logo-color.svg)`
</script>

<template>
  <span class="evenet-mark"><i :style="{ maskImage: logo, WebkitMaskImage: logo }" aria-hidden="true"></i>EveNet</span>
</template>

<style scoped>
.evenet-mark { white-space:nowrap; }
i { display:inline-block; width:.86em; height:.86em; margin-right:.07em; vertical-align:-.1em; background:currentColor; mask-size:contain; mask-repeat:no-repeat; mask-position:center; -webkit-mask-size:contain; -webkit-mask-repeat:no-repeat; -webkit-mask-position:center; }
</style>
