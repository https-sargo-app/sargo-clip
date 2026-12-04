/**
 * Mélange du micro et du son de l'ordinateur en une seule piste (Web Audio), stéréo :
 * MediaRecorder n'enregistre qu'une piste audio.
 */

export interface AudioMix {
  track: MediaStreamTrack
  close(): void
}

export type AudioMixer = (tracks: MediaStreamTrack[]) => AudioMix

/** Le strict nécessaire d'un AudioContext (remplaçable dans les tests). */
export interface MixContext {
  createMediaStreamSource(stream: MediaStream): {
    connect(node: unknown): unknown
    disconnect(): void
  }
  createMediaStreamDestination(): { stream: MediaStream; channelCount: number }
  close(): Promise<void>
}

export function mixAudio(
  tracks: MediaStreamTrack[],
  context: () => MixContext,
  wrap: (track: MediaStreamTrack) => MediaStream = (t) => new MediaStream([t]),
): AudioMix {
  const ctx = context()
  const destination = ctx.createMediaStreamDestination()
  destination.channelCount = 2
  const sources = tracks.map((t) => {
    const source = ctx.createMediaStreamSource(wrap(t))
    source.connect(destination)
    return source
  })
  const track = destination.stream.getAudioTracks()[0]
  if (!track) throw new Error('Mélange audio impossible.')
  return {
    track,
    close() {
      for (const s of sources) s.disconnect()
      void ctx.close().catch(() => undefined)
    },
  }
}

export const createAudioMixer: AudioMixer = (tracks) =>
  mixAudio(tracks, () => new AudioContext({ latencyHint: 'interactive' }) as unknown as MixContext)
