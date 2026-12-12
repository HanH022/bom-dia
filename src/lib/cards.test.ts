import { describe, expect, it } from 'vitest'
import { createCard, missingCards, updateCardFields } from './cards'

describe('createCard', () => {
  it('trims the fields and starts with no progress', () => {
    const card = createCard({ word: ' comboio ', meaning: ' train ', sentence: ' Olá. ' })
    expect(card.word).toBe('comboio')
    expect(card.meaning).toBe('train')
    expect(card.sentence).toBe('Olá.')
    expect(card.timesWrong).toBe(0)
    expect(card.correctStreak).toBe(0)
    expect(card.dueDate).toBe(card.createdAt) // due immediately
  })

  it('stores a trimmed note, or an empty one by default', () => {
    expect(createCard({ word: 'a', meaning: 'b', sentence: '', note: ' hi ' }).note).toBe('hi')
    expect(createCard({ word: 'a', meaning: 'b', sentence: '' }).note).toBe('')
  })

  it('leaves out an empty hint', () => {
    expect('hint' in createCard({ word: 'a', meaning: 'b', sentence: '', hint: '  ' })).toBe(false)
  })

  it('gives every card a different id', () => {
    const input = { word: 'a', meaning: 'b', sentence: '' }
    expect(createCard(input).id).not.toBe(createCard(input).id)
  })
})

describe('updateCardFields', () => {
  const original = {
    ...createCard({ word: 'comboio', meaning: 'train', sentence: 'x', hint: 'starts with c' }),
    timesWrong: 2,
    correctStreak: 1,
    intervalDays: 3,
    note: 'my note',
  }

  it('changes the text fields but keeps progress, id and note', () => {
    const result = updateCardFields(original, { word: 'autocarro', meaning: 'bus', sentence: 'y' })
    expect(result.word).toBe('autocarro')
    expect(result.meaning).toBe('bus')
    expect(result.sentence).toBe('y')
    expect(result.id).toBe(original.id)
    expect(result.timesWrong).toBe(2)
    expect(result.correctStreak).toBe(1)
    expect(result.intervalDays).toBe(3)
    expect(result.note).toBe('my note')
  })

  it('changes the note when the form sends one, including clearing it', () => {
    const base = { word: 'a', meaning: 'b', sentence: '' }
    expect(updateCardFields(original, { ...base, note: ' new ' }).note).toBe('new')
    expect(updateCardFields(original, { ...base, note: '' }).note).toBe('')
  })

  it('removes the hint when it is cleared', () => {
    const result = updateCardFields(original, { word: 'a', meaning: 'b', sentence: '', hint: '' })
    expect('hint' in result).toBe(false)
  })

  it('does not mutate the original card', () => {
    const snapshot = { ...original }
    updateCardFields(original, { word: 'z', meaning: 'z', sentence: 'z' })
    expect(original).toEqual(snapshot)
  })
})

describe('missingCards', () => {
  const entries = [
    { word: 'casa', meaning: 'house', sentence: '' },
    { word: 'rua', meaning: 'street', sentence: '' },
    { word: 'mar', meaning: 'sea', sentence: '' },
  ]

  it('returns only the entries you do not have yet', () => {
    const have = [createCard({ word: 'rua', meaning: 'my own meaning', sentence: '' })]
    expect(missingCards(have, entries).map((c) => c.word)).toEqual(['casa', 'mar'])
  })

  it('ignores case and surrounding spaces when comparing', () => {
    const have = [createCard({ word: ' CASA ', meaning: 'x', sentence: '' })]
    expect(missingCards(have, entries).map((c) => c.word)).toEqual(['rua', 'mar'])
  })

  it('returns everything when you have nothing', () => {
    expect(missingCards([], entries)).toHaveLength(3)
  })

  it('returns nothing when you have everything', () => {
    expect(missingCards(missingCards([], entries), entries)).toEqual([])
  })

  it('creates new cards that are due immediately', () => {
    const [card] = missingCards([], entries)
    expect(card.timesWrong).toBe(0)
    expect(card.dueDate).toBe(card.createdAt)
  })
})
