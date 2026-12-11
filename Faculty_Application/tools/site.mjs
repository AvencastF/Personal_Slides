import { spawnSync } from 'node:child_process'
import { cp, mkdir, readFile, writeFile } from 'node:fs/promises'
import { join } from 'node:path'
import { fileURLToPath } from 'node:url'

const root = fileURLToPath(new URL('../', import.meta.url))
const talks = JSON.parse(await readFile(join(root, 'talks.json'), 'utf8'))
const cli = join(root, 'node_modules/@slidev/cli/bin/slidev.mjs')
const site = join(root, 'site')
const [mode, name, ...flags] = process.argv.slice(2)

function slidev(talk, args) {
  const result = spawnSync(process.execPath, [cli, ...args], {
    cwd: join(root, talk.directory), stdio: 'inherit'
  })
  if (result.error) throw result.error
  if (result.status !== 0) process.exit(result.status ?? 1)
}

function escapeText(text) {
  return text.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;')
}

if (mode === 'dev') {
  const talk = name ? talks.find(t => t.directory === name) : talks[0]
  if (!talk) throw new Error('Unknown talk: ' + name)
  slidev(talk, ['slides.md', ...flags])
} else if (mode === 'build') {
  await mkdir(site, { recursive: true })
  for (const talk of talks) {
    slidev(talk, ['build', 'slides.md', '--base', './', '--out', join(site, talk.directory)])
  }
  for (const file of ['tokens.css', 'apply-palette.js']) {
    await cp(join(root, 'shared/theme', file), join(site, file))
  }
  await cp(join(root, 'shared/theme/fonts'), join(site, 'fonts'), { recursive: true })
  const template = await readFile(join(root, 'index.html'), 'utf8')
  const links = talks.map(talk => {
    const url = './' + encodeURIComponent(talk.directory) + '/'
    const title = escapeText(talk.title)
    const rows = Object.entries(talk.palettes ?? {}).map(([id, label]) => {
      const key = encodeURIComponent(id)
      const target = url + '?palette=' + key
      const thumbnails = ['Cover', 'Higgs potential', 'Search for Higgs pairs'].map((slide, index) => {
        const image = url + 'previews/' + key + '-' + (index + 1) + '.webp'
        return `<a href="${target}#/${index + 1}" aria-label="${escapeText(label)}, ${slide}"><img src="${image}" width="480" height="270" alt=""><span>${slide}</span></a>`
      })
      return `<section class="palette"><h3><a href="${target}#/1">${escapeText(label)}</a></h3><div class="slides">${thumbnails.join('')}</div></section>`
    })
    const gallery = rows.length ? `<nav aria-label="Palette comparisons">${rows.join('')}</nav>` : ''
    return `<section class="talk"><small>${escapeText(talk.event)} · ${escapeText(talk.date)}</small><h2><a href="${url}">${title}</a></h2>${gallery}</section>`
  })
  await writeFile(join(site, 'index.html'), template.replace('<!-- talks -->', links.join('\n')))
} else {
  throw new Error('Use npm run dev or npm run build')
}
