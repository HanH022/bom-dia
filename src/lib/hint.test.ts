import { describe, expect, it } from 'vitest'
import { createCard } from './cards'
import { getHint } from './hint'

const base = { word: 'comboio', meaning: 'train', sentence: '' }

describe('getHint', () => {
  it('uses the custom hint when there is one', () => {
    expect(getHint(createCard({ ...base, hint: 'Runs on rails' }))).toBe('Runs on rails')
  })

  it('falls back to the first letter of the meaning', () => {
    expect(getHint(createCard(base))).toBe('Starts with "t"')
  })

  it('treats a blank hint as no hint', () => {
    const card = { ...createCard(base), hint: '   ' }
    expect(getHint(card)).toBe('Starts with "t"')
  })

  it('ignores leading spaces in the meaning', () => {
    expect(getHint(createCard({ ...base, meaning: '  bus' }))).toBe('Starts with "b"')
  })

  it('copes with an empty meaning', () => {
    const card = { ...createCard(base), meaning: '' }
    expect(getHint(card)).toBe('No hint available')
  })
})
