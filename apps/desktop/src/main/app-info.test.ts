import { describe, expect, it } from 'vitest'
import { buildAppInfo } from './app-info'

describe('buildAppInfo', () => {
  it('assemble les informations de l’application', () => {
    expect(buildAppInfo('Sargo Clip', '0.0.0', 'darwin')).toEqual({
      name: 'Sargo Clip',
      version: '0.0.0',
      platform: 'darwin',
    })
  })
})
