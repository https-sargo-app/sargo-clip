import { describe, expect, it } from 'vitest'
import { secureWebPreferences } from './window-options'

describe('secureWebPreferences', () => {
  it('isole le renderer de Node', () => {
    expect(secureWebPreferences('/chemin/preload.cjs')).toMatchObject({
      preload: '/chemin/preload.cjs',
      contextIsolation: true,
      nodeIntegration: false,
      sandbox: true,
      webSecurity: true,
    })
  })
})
