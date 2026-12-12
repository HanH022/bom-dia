import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { createCard } from './cards'
import { isCard, loadCards, saveCards } from './storage'

// The tests run in Node, which has no localStorage, so we provide a tiny in-memory one.
function stubLocalStorage() {
  const data = new Map<string, string>()
  vi.stubGlobal('localStorage', {
    getItem: (key: string) => data.get(key) ?? null,
    setItem: (key: string, value: string) => void data.set(key, value),
  })
  return data
}

const card = createCard({ word: 'casa', meaning: 'house', sentence: 'A casa é grande.' })

describe('storage', () => {
  let data: Map<string, string>

  beforeEach(() => {
    data = stubLocalStorage()
  })

  afterEach(() => {
    vi.unstubAllGlobals()
  })

  it('returns null on first launch', () => {
    expect(loadCards()).toBeNull()
  })

  it('round-trips cards', () => {
    saveCards([card])
    expect(loadCards()).toEqual([card])
  })

  it('keeps an empty deck as empty (not first launch)', () => {
    saveCards([])
    expect(loadCards()).toEqual([])
  })

  it('returns null for unreadable JSON', () => {
    data.set('bom-dia:cards', '{not json')
    expect(loadCards()).toBeNull()
  })

  it('returns null when the saved value is not a list', () => {
    data.set('bom-dia:cards', JSON.stringify({ hello: 'world' }))
    expect(loadCards()).toBeNull()
  })

  it('drops invalid entries but keeps valid cards', () => {
    data.set('bom-dia:cards', JSON.stringify([card, { word: 'broken' }, 42, null]))
    expect(loadCards()).toEqual([card])
  })

  it('returns null when nothing in the list is a valid card', () => {
    data.set('bom-dia:cards', JSON.stringify([{ nope: true }]))
    expect(loadCards()).toBeNull()
  })
})

describe('isCard', () => {
  it('accepts a real card and rejects a wrong hint type', () => {
    expect(isCard(card)).toBe(true)
    expect(isCard({ ...card, hint: 5 })).toBe(false)
  })

  it('rejects a card with a missing field', () => {
    const { note: _note, ...withoutNote } = card
    expect(isCard(withoutNote)).toBe(false)
  })
})
