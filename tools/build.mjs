// Builds every collection listed in collections.json and assembles site/ with a landing page.
import { spawnSync } from 'node:child_process'
import { cp, mkdir, readFile, rm, writeFile, access } from 'node:fs/promises'
import { join } from 'node:path'
import { fileURLToPath } from 'node:url'

const root = fileURLToPath(new URL('../', import.meta.url))
const site = join(root, 'site')
const install = process.argv.includes('--install')
const collections = JSON.parse(await readFile(join(root, 'collections.json'), 'utf8'))

const esc = text => text.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;').replaceAll('"', '&quot;')
const exists = path => access(path).then(() => true, () => false)
function npm(dir, args) {
  const result = spawnSync('npm', args, { cwd: dir, stdio: 'inherit', env: { ...process.env, PLAYWRIGHT_SKIP_BROWSER_DOWNLOAD: '1' } })
  if (result.error) throw result.error
  if (result.status !== 0) process.exit(result.status ?? 1)
}

await rm(site, { recursive: true, force: true })
await mkdir(site, { recursive: true })

const sections = []
for (const collection of collections) {
  const dir = join(root, collection.directory)
  if (install) npm(dir, ['ci'])
  npm(dir, ['run', 'build'])
  await cp(join(dir, 'site'), join(site, collection.directory), { recursive: true })
  const talks = JSON.parse(await readFile(join(dir, 'talks.json'), 'utf8'))
  const items = []
  for (const talk of talks) {
    const url = './' + encodeURIComponent(collection.directory) + '/' + encodeURIComponent(talk.directory) + '/'
    const cover = talk.cover ?? 'previews/original-1.webp'
    const image = await exists(join(site, collection.directory, talk.directory, cover)) ? `<img src="${url}${cover}" alt="">` : '<span></span>'
    items.push(`<a class="talk" href="${url}">${image}<div><small>${esc(talk.event)} · ${esc(talk.date)}</small><h3>${esc(talk.title)}</h3></div></a>`)
  }
  sections.push(`<section class="collection"><h2>${esc(collection.title)}</h2>${items.join('')}</section>`)
}

const template = await readFile(join(root, 'index.html'), 'utf8')
await writeFile(join(site, 'index.html'), template.replace('<!-- collections -->', sections.join('\n')))
await writeFile(join(site, '.nojekyll'), '')
