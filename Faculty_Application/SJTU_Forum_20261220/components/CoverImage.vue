<script setup>
// Title-page art: one of the engraved images, with a slow camera drift and light travelling along the
// path of the picture (collision -> model -> Universe). `path` is an SVG path in the image's 1672x941 frame.
const imgs = import.meta.glob('../assets/*.webp', { eager: true, import: 'default' })
const props = defineProps({ name: String, path: String, from: { type: String, default: '70% 60%' }, veil: { type: String, default: '7% 34%' }, tone: { type: String, default: '255,236,190' } })
const src = imgs[`../assets/${props.name}.webp`]
</script>

<template>
  <div class="ci" :style="{ '--from': from, '--veil': veil }">
    <div class="cam">
      <img :src="src" alt="">
      <svg v-if="path" viewBox="0 0 1672 941" preserveAspectRatio="xMidYMid slice">
        <path :id="'p-' + name" :d="path" fill="none" :stroke="`rgba(${tone},.55)`" stroke-width="1.6" class="draw" pathLength="1" />
        <g v-for="i in 5" :key="i">
          <circle r="9" :fill="`rgba(${tone},.22)`"><animateMotion :dur="'7s'" :begin="(i * 1.4) + 's'" repeatCount="indefinite"><mpath :href="'#p-' + name" /></animateMotion></circle>
          <circle r="3.2" :fill="`rgba(255,250,235,.98)`"><animateMotion :dur="'7s'" :begin="(i * 1.4) + 's'" repeatCount="indefinite"><mpath :href="'#p-' + name" /></animateMotion></circle>
        </g>
      </svg>
    </div>
    <div class="veil"></div>
  </div>
</template>

<style scoped>
.ci, .cam, .cam img, .cam svg, .veil { position:absolute; inset:0; width:100%; height:100%; }
.ci { overflow:hidden; }
.cam { transform-origin:var(--from); animation:drift 38s ease-in-out infinite alternate; }
.cam img { object-fit:cover; }
.draw { stroke-dasharray:1; stroke-dashoffset:1; animation:draw 4.5s .6s ease-out forwards; }
.veil { background:radial-gradient(ellipse 62% 78% at var(--veil), var(--cover-bg) 6%, color-mix(in srgb, var(--cover-bg) 88%, transparent) 46%, transparent 82%); animation:veil 2.4s both; }
@keyframes drift { from { transform:scale(1.02); } to { transform:scale(1.14); } }
@keyframes draw { to { stroke-dashoffset:0; } }
@keyframes veil { from { opacity:.0; } }
</style>
