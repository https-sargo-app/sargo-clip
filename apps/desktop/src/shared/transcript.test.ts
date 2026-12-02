import { describe, expect, it } from 'vitest'
import {
  addLineAt,
  buildLines,
  editLineText,
  excerpt,
  findMatches,
  findSilences,
  fromOutput,
  identitySegments,
  initialPlan,
  isFiller,
  mapRange,
  outputLines,
  outputWords,
  planSegments,
  removeLine,
  replaceAll,
  segmentsDuration,
  SELF,
  splitLine,
  srtTime,
  toOutput,
  toSrt,
  wrapCaption,
  type Track,
  type Word,
} from './transcript'

/** Mots espacés régulièrement : 400 ms par mot, 100 ms entre deux mots. */
function words(text: string, start = 0, step = 500): Word[] {
  return text.split(' ').map((t, i) => ({
    id: `w${i}`,
    text: (i ? ' ' : '') + t,
    start: start + i * step,
    end: start + i * step + 400,
  }))
}

describe('mots parasites et silences', () => {
  it('reconnaît les mots parasites, ponctuation comprise', () => {
    expect(isFiller(' Euh,')).toBe(true)
    expect(isFiller('heu...')).toBe(true)
    expect(isFiller(' hum')).toBe(true)
    expect(isFiller(' facture')).toBe(false)
    expect(isFiller(' eux')).toBe(false)
  })

  it('trouve les pauses d’au moins une seconde', () => {
    const w: Word[] = [
      { id: 'a', text: 'Bonjour', start: 1500, end: 2000 },
      { id: 'b', text: ' à', start: 2100, end: 2300 },
      { id: 'c', text: ' tous', start: 4300, end: 4800 },
    ]
    expect(findSilences(w, 7000)).toEqual([
      { start: 0, end: 1500 },
      { start: 2300, end: 4300 },
      { start: 4800, end: 7000 },
    ])
  })
})

describe('lignes de sous-titres', () => {
  it('coupe en fin de phrase', () => {
    const lines = buildLines(words('Bonjour à tous. Aujourd’hui on relance une facture.'))
    expect(lines.map((l) => l.text)).toEqual([
      'Bonjour à tous.',
      'Aujourd’hui on relance une facture.',
    ])
    expect(lines[0]).toMatchObject({ start: 0, end: 1400 })
  })

  it('coupe sur une longue pause', () => {
    const w = [...words('Première partie'), ...words('deuxième partie', 5000)]
    expect(buildLines(w).map((l) => l.text)).toEqual(['Première partie', 'deuxième partie'])
  })

  it('ne dépasse ni deux rangées ni sept secondes', () => {
    const long = Array.from({ length: 40 }, (_, i) => `mot${i}`).join(' ')
    const lines = buildLines(words(long, 0, 300), 20)
    for (const l of lines) {
      expect(l.text.length).toBeLessThanOrEqual(40)
      expect(l.end - l.start).toBeLessThanOrEqual(7000)
    }
    expect(lines.map((l) => l.text).join(' ')).toBe(long)
  })

  it('préfère couper après une virgule', () => {
    const lines = buildLines(
      words('On ouvre la liste des factures en retard, ensuite on choisit le client concerné'),
      25,
    )
    expect(lines[0]!.text).toBe('On ouvre la liste des factures en retard,')
  })

  it('répartit le texte sur deux rangées équilibrées', () => {
    expect(wrapCaption('Court', 42)).toEqual(['Court'])
    expect(wrapCaption('On ouvre la facture, échéance au 12 novembre prochain', 34)).toEqual([
      'On ouvre la facture,',
      'échéance au 12 novembre prochain',
    ])
  })
})

describe('export .srt', () => {
  it('formate les temps', () => {
    expect(srtTime(0)).toBe('00:00:00,000')
    expect(srtTime(3_723_045)).toBe('01:02:03,045')
  })

  it('numérote les lignes non vides dans l’ordre', () => {
    const srt = toSrt([
      { id: 'b', start: 2000, end: 3500, text: 'Deuxième' },
      { id: 'x', start: 2500, end: 2600, text: '  ' },
      { id: 'a', start: 0, end: 1500, text: 'Première  ligne' },
    ])
    expect(srt).toBe(
      '1\n00:00:00,000 --> 00:00:01,500\nPremière ligne\n\n2\n00:00:02,000 --> 00:00:03,500\nDeuxième\n',
    )
  })
})

describe('montage', () => {
  const w = words('Bonjour euh à tous voilà')
  // Bonjour 0–400, euh 500–900, à 1000–1400, tous 1500–1900, voilà 4000–4400 (pause de 2,1 s)
  w[4] = { id: 'w4', text: ' voilà.', start: 4000, end: 4400 }
  const tracks: Record<string, Track> = { [SELF]: { words: w, lines: buildLines(w) } }

  it('sans coupe, la vidéo finale est la vidéo d’origine', () => {
    const seg = planSegments(initialPlan(5000), tracks)
    expect(seg).toEqual([{ track: SELF, start: 0, end: 5000, outStart: 0, clipId: 'c0' }])
    expect(outputLines(tracks, seg)).toEqual(outputLines(tracks, identitySegments(5000)))
  })

  it('retire les mots parasites et décale la suite', () => {
    const plan = { ...initialPlan(5000), cutFillers: true }
    const seg = planSegments(plan, tracks)
    expect(segmentsDuration(seg)).toBe(4600)
    expect(toOutput(seg, SELF, 1000)).toBe(600)
    expect(toOutput(seg, SELF, 700)).toBeNull()
    expect(outputLines(tracks, seg).map((l) => l.text)).toEqual(['Bonjour à tous', 'voilà.'])
  })

  it('coupe les silences en gardant une marge', () => {
    const plan = { ...initialPlan(5000), cutSilences: true }
    const seg = planSegments(plan, tracks)
    // Pause 1900–4000 : 2100 ms dont 2 × 200 ms gardées.
    expect(segmentsDuration(seg)).toBe(5000 - 1700)
  })

  it('coupe un mot choisi et garde le texte corrigé à la main', () => {
    const plan = { ...initialPlan(5000), cutWords: [`${SELF}:w2`] }
    const seg = planSegments(plan, tracks)
    expect(outputLines(tracks, seg)[0]!.text).toBe('Bonjour euh tous')
    const edited = editLineText(tracks, { track: SELF, id: 'l0' }, 'Bonjour à tous !')
    expect(outputLines(edited, seg)[0]!.text).toBe('Bonjour à tous !')
  })

  it('scinde et supprime des clips', () => {
    const plan = initialPlan(5000)
    plan.clips = [
      { id: 'a', track: SELF, start: 0, end: 1000 },
      { id: 'b', track: SELF, start: 3000, end: 5000 },
    ]
    const seg = planSegments(plan, tracks)
    expect(segmentsDuration(seg)).toBe(3000)
    expect(fromOutput(seg, 1500)).toEqual({ track: SELF, t: 3500 })
    expect(mapRange(seg, SELF, 500, 4200)).toEqual({ start: 500, end: 2200 })
  })

  it('assemble un clip d’une autre vidéo avec ses sous-titres', () => {
    const other = words('Clip ajouté.')
    const all = { ...tracks, k1: { words: other, lines: buildLines(other) } }
    const plan = initialPlan(5000)
    plan.clips.push({ id: 'k', track: 'k1', start: 0, end: 2000 })
    const seg = planSegments(plan, all)
    expect(segmentsDuration(seg)).toBe(7000)
    const lines = outputLines(all, seg)
    expect(lines.at(-1)).toMatchObject({
      track: 'k1',
      text: 'Clip ajouté.',
      start: 5000,
      end: 5900,
    })
  })
})

describe('édition des sous-titres', () => {
  const w = words('On ouvre la facture d’un client en retard.')
  const tracks: Record<string, Track> = { [SELF]: { words: w, lines: buildLines(w) } }
  const seg = identitySegments(10_000)

  it('scinde une ligne au milieu de ses mots', () => {
    const next = splitLine(tracks, { track: SELF, id: 'l0' }, tracks[SELF]!.lines[0]!.text)
    const lines = outputLines(next, seg)
    expect(lines.map((l) => l.text)).toEqual(['On ouvre la facture', 'd’un client en retard.'])
    expect(lines[1]!.start).toBe(2000)
    expect(lines[0]!.end).toBe(2000)
  })

  it('supprime et ajoute des lignes', () => {
    const removed = removeLine(tracks, { track: SELF, id: 'l0' })
    expect(outputLines(removed, seg)).toEqual([])
    const { tracks: added } = addLineAt(removed, seg, 6000, 'Nouvelle ligne')
    expect(outputLines(added, seg)).toMatchObject([
      { start: 6000, end: 10_000, text: 'Nouvelle ligne' },
    ])
  })

  it('recherche et remplace sans tenir compte des accents ni de la casse', () => {
    const { tracks: next, count } = replaceAll(tracks, seg, 'FACTURE', 'note')
    expect(count).toBe(1)
    expect(outputLines(next, seg)[0]!.text).toBe('On ouvre la note d’un client en retard.')
    expect(findMatches('Échéance et echeance', 'echeance')).toEqual([
      [0, 8],
      [12, 20],
    ])
  })

  it('extrait un passage autour d’une occurrence', () => {
    const text =
      'Bonjour à tous, aujourd’hui on voit comment relancer une facture impayée sans attendre.'
    const [r] = findMatches(text, 'relancer')
    const e = excerpt(text, r!, 40)
    expect(e.text.slice(e.highlight[0], e.highlight[1])).toBe('relancer')
    expect(e.text.length).toBeLessThanOrEqual(42)
  })
})

describe('mots de durée nulle (Whisper)', () => {
  it('restent dans le texte des sous-titres et dans les mots de la vidéo', () => {
    const words = [
      { id: 'w1', text: ' Heu,', start: 5040, end: 5320 },
      { id: 'w2', text: ' d', start: 5340, end: 5340 },
      { id: 'w3', text: "'abord,", start: 5340, end: 5880 },
      { id: 'w4', text: ' on', start: 5960, end: 6120 },
    ]
    const tracks = { self: { words, lines: buildLines(words) } }
    const segs = identitySegments(10_000)
    expect(outputLines(tracks, segs).map((l) => l.text)).toEqual(["Heu, d'abord, on"])
    expect(outputWords(tracks, segs).map((w) => w.text)).toContain(' d')
    // Mot parasite coupé : le « d » reste.
    const plan = { ...initialPlan(10_000), cutFillers: true }
    expect(outputLines(tracks, planSegments(plan, tracks))[0]!.text).toBe("d'abord, on")
  })
})
