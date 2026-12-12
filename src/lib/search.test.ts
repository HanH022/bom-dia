import { describe, expect, it } from 'vitest'
import type { Card } from '../types'
import { searchCards, sortAlphabetically } from './search'

function makeCard(word: string, meaning: string): Card {
  return {
    id: word,
    word,
    meaning,
    sentence: '',
    note: '',
    timesWrong: 0,
    correctStreak: 0,
    intervalDays: 0,
    dueDate: '2026-05-10',
    createdAt: '2026-05-10',
  }
}

const cards = [
  makeCard('pão', 'bread'),
  makeCard('autocarro', 'bus'),
  makeCard('comboio', 'train'),
]

describe('searchCards', () => {
  it('returns every card for an empty query, in the original order', () => {
    expect(searchCards(cards, '').map((c) => c.word)).toEqual(['pão', 'autocarro', 'comboio'])
  })

  it('treats a blank query like an empty one', () => {
    expect(searchCards(cards, '   ')).toHaveLength(3)
  })

  it('matches the Portuguese word', () => {
    expect(searchCards(cards, 'combo').map((c) => c.word)).toEqual(['comboio'])
  })

  it('matches the English meaning', () => {
    expect(searchCards(cards, 'bus').map((c) => c.word)).toEqual(['autocarro'])
  })

  it('ignores case', () => {
    expect(searchCards(cards, 'TRAIN')).toHaveLength(1)
  })

  it('ignores accents in both directions', () => {
    expect(searchCards(cards, 'pao').map((c) => c.word)).toEqual(['pão'])
    expect(searchCards([makeCard('pao', 'bread')], 'pão')).toHaveLength(1)
  })

  it('matches the note too', () => {
    const withNote = [{ ...makeCard('comboio', 'train'), note: 'Not "trem" (Brazilian)' }, makeCard('pão', 'bread')]
    expect(searchCards(withNote, 'brazilian').map((c) => c.word)).toEqual(['comboio'])
  })

  it('returns an empty list when nothing matches', () => {
    expect(searchCards(cards, 'xyz')).toEqual([])
  })

  it('keeps the original order of the matches', () => {
    const list = [makeCard('b', 'x match'), makeCard('a', 'x match')]
    expect(searchCards(list, 'match').map((c) => c.word)).toEqual(['b', 'a'])
  })
})

describe('sortAlphabetically', () => {
  it('sorts by Portuguese word', () => {
    expect(sortAlphabetically(cards).map((c) => c.word)).toEqual(['autocarro', 'comboio', 'pão'])
  })

  it('does not mutate the original list', () => {
    const original = [...cards]
    sortAlphabetically(cards)
    expect(cards).toEqual(original)
  })
})
