// Checks every http(s) link in src/content.ts. Fails the build when a link
// returns 4xx/5xx, so a dead repo or site never ships.
import { readFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'

const root = fileURLToPath(new URL('..', import.meta.url))
const content = readFileSync(`${root}src/content.ts`, 'utf8')
const token = process.env.GITHUB_TOKEN || process.env.GH_TOKEN || ''
const urls = [...new Set(content.match(/https:\/\/[^\s'"]+/g) ?? [])]

async function check(url) {
  for (let attempt = 1; attempt <= 2; attempt++) {
    try {
      const res = await fetch(url, {
        redirect: 'follow',
        headers: {
          'User-Agent': 'Mozilla/5.0 (compatible; binolus-link-check)',
          Accept: 'text/html,application/xhtml+xml,*/*;q=0.8',
          ...(url.startsWith('https://api.github.com') && token ? { Authorization: `Bearer ${token}` } : {}),
        },
        signal: AbortSignal.timeout(15000),
      })
      if (res.status < 400) return { ok: true, status: res.status }
      if (attempt === 2) return { ok: false, status: res.status }
    } catch (error) {
      if (attempt === 2) return { ok: false, status: error.message }
    }
  }
  return { ok: false, status: 'unknown' }
}

let failed = 0
for (const url of urls) {
  const result = await check(url)
  if (result.ok) {
    console.log(`ok   ${result.status} ${url}`)
  } else {
    failed++
    console.error(`FAIL ${result.status} ${url}`)
  }
}
console.log(`link check: ${urls.length - failed}/${urls.length} ok`)
process.exit(failed ? 1 : 0)
