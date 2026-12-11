<script setup>
import { nextTick, onMounted, onBeforeUnmount, ref, watch } from 'vue'
import { useIsSlideActive } from '@slidev/client'

const active = useIsSlideActive()
const canvas = ref(null)
const state = ref('poster')
const models = import.meta.glob('../assets/atlas/*.gltf.gz', { eager:true, query:'?url', import:'default' })
const colors = {
  'Tile-Barrel':0xb2905a, 'Muon-Barrel-Middle':0x557c97, 'Barrel-Toroid':0xb3aa9f,
  'End-Cap-Toroid':0xb49973, 'Big-Wheel':0x7890a4, 'TRT-BAR':0x995060, 'SCT-BAR':0x526774,
}
let release, resetView, request
const moved = ref(false)

function close() {
  request?.abort()
  request = undefined
  release?.()
  release = undefined
  resetView = undefined
  state.value = 'poster'
  moved.value = false
}
onMounted(() => watch(active, visible => visible ? explore() : close(), { immediate:true }))
onBeforeUnmount(close)

async function explore() {
  if (state.value === 'loading') return
  close()
  state.value = 'loading'
  const controller = new AbortController()
  request = controller
  try {
    await nextTick()
    const [T, { OrbitControls }, { GLTFLoader }] = await Promise.all([
      import('three'), import('three/addons/controls/OrbitControls.js'), import('three/addons/loaders/GLTFLoader.js')
    ])
    if (controller.signal.aborted) return
    const renderer = new T.WebGLRenderer({ canvas:canvas.value, antialias:true, alpha:true })
    renderer.localClippingEnabled = true
    const cut = [
      new T.Plane(new T.Vector3(-1,0,0),0),
      new T.Plane(new T.Vector3(0,-1,0),0),
    ]
    const scene = new T.Scene()
    const camera = new T.PerspectiveCamera(31, 1, .2, 200)
    const controls = new OrbitControls(camera, renderer.domElement)
    const dispose = root => root.traverse(node => {
      node.geometry?.dispose()
      if (node.material) for (const m of [].concat(node.material)) m.dispose()
    })
    const draw = () => renderer.render(scene, camera)
    const resize = () => {
      const el = renderer.domElement
      renderer.setSize(el.clientWidth, el.clientHeight, false)
      camera.aspect = el.clientWidth / Math.max(el.clientHeight, 1)
      camera.updateProjectionMatrix()
      draw()
    }
    const observer = new ResizeObserver(resize)
    release = () => { observer.disconnect(); controls.dispose(); dispose(scene); renderer.dispose(); renderer.forceContextLoss() }
    renderer.setPixelRatio(Math.min(devicePixelRatio, 2))
    controls.enablePan = false
    controls.minDistance = 18
    controls.maxDistance = 105
    camera.position.set(42,25,27)
    controls.update()
    controls.saveState()
    resetView = () => { controls.reset(); moved.value = false }
    controls.addEventListener('end', () => { moved.value = camera.position.distanceTo(controls.position0) > .01 })
    controls.addEventListener('change', draw)
    observer.observe(renderer.domElement)
    scene.add(new T.HemisphereLight(0xffffff,0xb4b4b4,2))
    const light = new T.DirectionalLight(0xffffff,2.2)
    light.position.set(9,12,10); scene.add(light)
    const loader = new GLTFLoader()
    await Promise.all(Object.entries(models).map(async ([path,url]) => {
      const res = await fetch(url, {signal:controller.signal})
      if (!res.ok) throw new Error('Geometry unavailable')
      const json = await new Response(res.body.pipeThrough(new DecompressionStream('gzip'))).text()
      if (controller.signal.aborted) return
      const { scene:part } = await loader.parseAsync(json,'')
      if (controller.signal.aborted) { dispose(part); return }
      const key = path.split('/').pop().split('.')[0]
      part.traverse(node => {
        if (!node.isMesh) return
        for (const material of [].concat(node.material)) {
          material.color?.setHex(colors[key])
          material.vertexColors = false
          material.metalness = .12
          material.roughness = .7
          material.side = T.DoubleSide
          material.clippingPlanes = cut
          material.clipIntersection = true
          material.needsUpdate = true
        }
      })
      scene.add(part)
    }))
    if (!controller.signal.aborted) { state.value = 'ready'; resize() }
  } catch {
    if (controller.signal.aborted) return
    close()
    state.value = 'fallback'
  }
}
</script>
<template>
  <div class="explorer" @pointerdown.stop @pointerup.stop @click.stop @dblclick.stop>
    <img v-if="state !== 'ready'" src="../assets/atlas/default-cutaway.webp" alt="ATLAS detector cutaway" />
    <canvas v-if="state === 'loading' || state === 'ready'" ref="canvas" :style="{opacity:state === 'ready' ? 1 : 0}" aria-label="ATLAS cutaway. Drag to rotate or scroll to zoom." />
    <button v-if="moved" class="reset" @click="resetView">Reset view</button>
  </div>
</template>
<style scoped>
.explorer { position:relative; height:235px; }
.explorer img, .explorer canvas { position:absolute; inset:0; width:100%; height:100%; object-fit:contain; }
.explorer canvas { touch-action:none; cursor:grab; }
.explorer canvas:active { cursor:grabbing; }
.reset { position:absolute; bottom:6px; right:4px; padding:3px 8px; background:var(--paper); color:var(--ink); border:1px solid var(--hairline); font:12px var(--font); cursor:pointer; }
</style>
