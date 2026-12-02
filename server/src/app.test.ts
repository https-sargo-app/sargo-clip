import { afterAll, describe, expect, it } from 'vitest'
import { buildApp } from './app.js'

describe('API', () => {
  const app = buildApp(null)
  afterAll(() => app.close())

  it('répond sur /health', async () => {
    const res = await app.inject({ method: 'GET', url: '/health' })
    expect(res.statusCode).toBe(200)
    expect(res.json()).toEqual({ status: 'ok' })
  })
})
