import { useEffect, useState } from 'react'

export type ReleaseInfo = {
  tag: string
  publishedAt: string
}

export type ReleaseMap = Record<string, ReleaseInfo>

let cachedReleases: ReleaseMap | null = null
let pendingRequest: Promise<ReleaseMap> | null = null

function loadReleases(): Promise<ReleaseMap> {
  if (cachedReleases) return Promise.resolve(cachedReleases)
  if (!pendingRequest) {
    pendingRequest = fetch('/releases.json')
      .then((res) => (res.ok ? res.json() : {}))
      .then((data: unknown) => {
        const parsed = data && typeof data === 'object' ? (data as ReleaseMap) : {}
        cachedReleases = parsed
        return parsed
      })
      .catch(() => ({}))
  }
  return pendingRequest
}

export function useReleases(): ReleaseMap {
  const [releases, setReleases] = useState<ReleaseMap>(cachedReleases ?? {})

  useEffect(() => {
    let alive = true
    loadReleases().then((data) => {
      if (alive) setReleases(data)
    })
    return () => {
      alive = false
    }
  }, [])

  return releases
}

export function formatReleaseDate(iso: string): string {
  return new Date(iso).toLocaleDateString('id-ID', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  })
}
