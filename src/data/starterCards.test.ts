import { describe, expect, it } from 'vitest'
import { starterCards } from './starterCards'

// Words that are Brazilian-only. The deck must not teach them as if they were European Portuguese.
// (Notes may mention them, e.g. "Brazilian: ônibus", so only the word and sentence are checked.)
const BRAZILIAN_ONLY = ['ônibus', 'trem', 'celular', 'geladeira', 'banheiro', 'suco', 'tela', 'você']

function wordsIn(text: string): string[] {
  return text.toLowerCase().split(/[^\p{L}-]+/u).filter(Boolean)
}

describe('starterCards', () => {
  it('is a reasonably large deck', () => {
    expect(starterCards.length).toBeGreaterThanOrEqual(100)
  })

  it('gives every card a word, meaning and example sentence', () => {
    for (const card of starterCards) {
      expect(card.word, 'word').not.toBe('')
      expect(card.meaning, card.word).not.toBe('')
      expect(card.sentence, card.word).not.toBe('')
    }
  })

  it('has no duplicate words', () => {
    const words = starterCards.map((card) => card.word.toLowerCase())
    expect(new Set(words).size).toBe(words.length)
  })

  it('has unique ids', () => {
    const ids = starterCards.map((card) => card.id)
    expect(new Set(ids).size).toBe(ids.length)
  })

  it('includes the key pt-PT words from the project notes', () => {
    const words = starterCards.map((card) => card.word)
    for (const word of ['autocarro', 'comboio', 'pequeno-almoço']) {
      expect(words).toContain(word)
    }
  })

  it('does not use Brazilian-only words in words or sentences', () => {
    for (const card of starterCards) {
      const used = [...wordsIn(card.word), ...wordsIn(card.sentence)]
      for (const banned of BRAZILIAN_ONLY) {
        expect(used, `"${card.word}" uses Brazilian "${banned}"`).not.toContain(banned)
      }
    }
  })

  it('starts as new cards, due immediately', () => {
    for (const card of starterCards) {
      expect(card.timesWrong).toBe(0)
      expect(card.correctStreak).toBe(0)
      expect(card.dueDate).toBe(card.createdAt)
    }
  })
})
