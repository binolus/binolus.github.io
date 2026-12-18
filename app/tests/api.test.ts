import { expect, test } from 'bun:test'
import app from '../src/worker/index'

test('health endpoint responds with JSON', async () => {
  const response = await app.request('https://example.test/api/health')
  expect(response.status).toBe(200)
  expect((await response.json()).ok).toBe(true)
})

test('unknown API routes never fall through to HTML', async () => {
  const requests: RequestInit[] = [
    { method: 'GET' },
    { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: '{' },
    { method: 'POST', body: 'x'.repeat(20_000) },
  ]
  for (const init of requests) {
    const response = await app.request('https://example.test/api/missing', init)
    expect(response.status).toBe(404)
    expect((await response.json()).error).toBeString()
  }
})
