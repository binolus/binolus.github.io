// Fetches the latest GitHub Release for every project that has a download
// link, and writes public/releases.json. A failure never breaks the build:
// the page just shows the download link without version info.
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs'
import { dirname } from 'node:path'
import { fileURLToPath } from 'node:url'

const root = fileURLToPath(new URL('..', import.meta.url))
const content = readFileSync(`${root}src/content.ts`, 'utf8')
const out = `${root}public/releases.json`
const token = process.env.GITHUB_TOKEN || process.env.GH_TOKEN || ''

const blocks = content.split(/\n\s*\{\s*\n/).slice(1)
const targets = []
for (const block of blocks) {
  const key = block.match(/key:\s*'([^']+)'/)?.[1]
  const repo = block.match(/repo:\s*'https:\/\/github\.com\/([^']+)'/)?.[1]
  const hasDownload = /download:\s*'/.test(block)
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
