// Fetches the latest GitHub Release for every project that has a download
// link, and writes public/releases.json. A failure never breaks the build:
// the page just shows the download link without version info.
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { dirname } from 'node:path'
import { fileURLToPath } from 'node:url'

const root = fileURLToPath(new URL('..', import.meta.url))
const content = readFileSync(`${root}src/content.ts`, 'utf8').replace(/\r\n/g, '\n')
const out = `${root}public/releases.json`
const token = process.env.GITHUB_TOKEN || process.env.GH_TOKEN || ''

// Extract the projects.items array block cleanly so other objects in content.ts are ignored.
const itemsMatch = content.match(/export const projects = \{[\s\S]*?items:\s*\[([\s\S]*?)\]\s*satisfies Project\[\]/)
const itemsSource = itemsMatch ? itemsMatch[1] : content

const targets = []
const entryPattern = /\{[^{}]*?\bkey:\s*'([^']+)'[^{}]*?\}/g
for (const match of itemsSource.matchAll(entryPattern)) {
  const block = match[0]
  const key = match[1]
  const repo = block.match(/\brepo:\s*'https:\/\/github\.com\/([^']+)'/)?.[1]
  const hasDownload = /\bdownload:\s*'/.test(block)
  if (key && repo && hasDownload) targets.push({ key, repo })
}

const releases = {}
for (const { key, repo } of targets) {
  try {
    const res = await fetch(`https://api.github.com/repos/${repo}/releases/latest`, {
      headers: {
        Accept: 'application/vnd.github+json',
        'User-Agent': 'binolus-landing-build',
        ...(token ? { Authorization: `Bearer ${token}` } : {}),
      },
      signal: AbortSignal.timeout(10000),
    })
    if (!res.ok) {
      console.warn(`releases: ${repo} -> HTTP ${res.status}`)
      continue
    }
    const data = await res.json()
    if (data.tag_name && data.published_at) {
      releases[key] = { tag: data.tag_name, publishedAt: data.published_at }
      console.log(`releases: ${repo} -> ${data.tag_name}`)
    }
  } catch (error) {
    console.warn(`releases: ${repo} -> ${error.message}`)
  }
}

mkdirSync(dirname(out), { recursive: true })
writeFileSync(out, JSON.stringify(releases, null, 2) + '\n')
console.log(`releases: wrote ${Object.keys(releases).length}/${targets.length} entries to public/releases.json`)
