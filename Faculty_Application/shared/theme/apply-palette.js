export function applyPalette() {
  const root = document.documentElement
  const defaultPalette = getComputedStyle(root).getPropertyValue('--default-palette').trim()
  const preview = new URLSearchParams(window.location.search).get('palette')
  root.dataset.palette = preview || defaultPalette
  const params = new URLSearchParams(window.location.search)
  root.dataset.model = params.get('model') || getComputedStyle(root).getPropertyValue('--default-model').trim()
}
