import { describe, expect, it } from 'vitest'
import { mixAudio, type MixContext } from './audioMix'

describe('mélange audio', () => {
  it('micro et son de l’ordinateur reliés à une seule sortie stéréo', () => {
    const log: string[] = []
    const out = { kind: 'audio', id: 'mix' }
    const destination = {
      channelCount: 1,
      stream: { getAudioTracks: () => [out] } as unknown as MediaStream,
    }
    let closed = false
    const ctx: MixContext = {
      createMediaStreamSource: (stream) => {
        const id = (stream as unknown as { id: string }).id
        return {
          connect: (node) => log.push(`${id} → ${node === destination ? 'sortie' : '?'}`),
          disconnect: () => log.push(`${id} débranché`),
        }
      },
      createMediaStreamDestination: () => destination,
      close: async () => {
        closed = true
      },
    }
    const mic = { id: 'micro' } as unknown as MediaStreamTrack
    const system = { id: 'système' } as unknown as MediaStreamTrack
    const mix = mixAudio(
      [mic, system],
      () => ctx,
      (t) => ({ id: (t as unknown as { id: string }).id }) as unknown as MediaStream,
    )
    expect(mix.track).toBe(out)
    expect(destination.channelCount).toBe(2)
    expect(log).toEqual(['micro → sortie', 'système → sortie'])
    mix.close()
    expect(log.slice(2)).toEqual(['micro débranché', 'système débranché'])
    expect(closed).toBe(true)
  })
})
