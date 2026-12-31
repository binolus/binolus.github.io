import { useEffect, useState } from 'react'

export type ReleaseInfo = {
  tag: string
  publishedAt: string
}

export type ReleaseMap = Record<string, ReleaseInfo>
export type ReleaseStatus = 'loading' | 'ready' | 'error'

let cachedReleases: ReleaseMap | null = null
let cachedStatus: ReleaseStatus | null = null
let pendingRequest: Promise<{ releases: ReleaseMap; status: ReleaseStatus }> | null = null

function loadReleases(): Promise<{ releases: ReleaseMap; status: ReleaseStatus }> {
  if (cachedReleases && cachedStatus) {
    return Promise.resolve({ releases: cachedReleases, status: cachedStatus })
  }
  if (!pendingRequest) {
    pendingRequest = fetch('/releases.json')
      .then((res) => {
        if (!res.ok) throw new Error('Failed to load releases')
        return res.json()
      })
      .then((data: unknown) => {
        const parsed = data && typeof data === 'object' ? (data as ReleaseMap) : {}
        cachedReleases = parsed
        cachedStatus = 'ready'
        return { releases: parsed, status: 'ready' as const }
      })
      .catch(() => {
        cachedReleases = {}
        cachedStatus = 'error'
        return { releases: {}, status: 'error' as const }
      })
  }
  return pendingRequest
}

export function useReleases(): { releases: ReleaseMap; status: ReleaseStatus } {
  const [state, setState] = useState<{ releases: ReleaseMap; status: ReleaseStatus }>(() => ({
    releases: cachedReleases ?? {},
    status: cachedStatus ?? 'loading',
  }))

  useEffect(() => {
    let alive = true
    loadReleases().then((result) => {
      if (alive) setState(result)
    })
    return () => {
      alive = false
    }
  }, [])

  return state
}

export function formatReleaseDate(iso: string): string {
  return new Date(iso).toLocaleDateString('id-ID', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  })
}
