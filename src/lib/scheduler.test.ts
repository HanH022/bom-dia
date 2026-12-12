import { describe, expect, it } from 'vitest'
import type { Card } from '../types'
import {
  getDueCards,
  getMistakeCards,
  isDue,
  isInMistakes,
  markDidntKnow,
  markKnew,
  nextInterval,
  resetProgress,
} from './scheduler'

const TODAY = '2026-05-10'

/** A brand new card, with any fields you want to override. */
function makeCard(overrides: Partial<Card> = {}): Card {
  return {
    id: 'test-card',
    word: 'autocarro',
    meaning: 'bus',
    sentence: 'Vou de autocarro.',
    note: '',
    timesWrong: 0,
    correctStreak: 0,
    intervalDays: 0,
    dueDate: TODAY,
    createdAt: TODAY,
    ...overrides,
  }
}

describe('isInMistakes', () => {
  it('is false for a card that was never wrong', () => {
    expect(isInMistakes(makeCard())).toBe(false)
  })

  it('is false when never wrong, even with a long streak', () => {
    expect(isInMistakes(makeCard({ timesWrong: 0, correctStreak: 5 }))).toBe(false)
  })

  it('is true after a wrong answer', () => {
    expect(isInMistakes(makeCard({ timesWrong: 1, correctStreak: 0 }))).toBe(true)
  })

  it('is still true with a streak of 2', () => {
    expect(isInMistakes(makeCard({ timesWrong: 2, correctStreak: 2 }))).toBe(true)
  })

  it('is false once the streak reaches 3', () => {
    expect(isInMistakes(makeCard({ timesWrong: 2, correctStreak: 3 }))).toBe(false)
  })
})

describe('isDue', () => {
  it('is due when dueDate is today', () => {
    expect(isDue(makeCard({ dueDate: TODAY }), TODAY)).toBe(true)
  })

  it('is due when dueDate is in the past', () => {
    expect(isDue(makeCard({ dueDate: '2026-05-01' }), TODAY)).toBe(true)
  })

  it('is not due when dueDate is in the future', () => {
    expect(isDue(makeCard({ dueDate: '2026-05-11' }), TODAY)).toBe(false)
  })
})

describe('getDueCards', () => {
  it('returns only the due cards, in their original order', () => {
    const a = makeCard({ id: 'a', dueDate: '2026-05-09' })
    const b = makeCard({ id: 'b', dueDate: '2026-05-20' })
    const c = makeCard({ id: 'c', dueDate: TODAY })
    expect(getDueCards([a, b, c], TODAY).map((card) => card.id)).toEqual(['a', 'c'])
  })

  it('returns an empty list when nothing is due', () => {
    expect(getDueCards([makeCard({ dueDate: '2026-06-01' })], TODAY)).toEqual([])
  })
})

describe('nextInterval', () => {
  it('goes 0 -> 1 -> 3 -> 7', () => {
    expect(nextInterval(0)).toBe(1)
    expect(nextInterval(1)).toBe(3)
    expect(nextInterval(3)).toBe(7)
  })

  it('doubles after 7 days', () => {
    expect(nextInterval(7)).toBe(14)
    expect(nextInterval(14)).toBe(28)
    expect(nextInterval(28)).toBe(56)
  })
})

describe('markKnew', () => {
  it('increases the streak by 1', () => {
    expect(markKnew(makeCard({ correctStreak: 1 }), TODAY).correctStreak).toBe(2)
  })

  it('a new card comes back tomorrow (interval 1 day)', () => {
    const result = markKnew(makeCard({ intervalDays: 0 }), TODAY)
    expect(result.intervalDays).toBe(1)
    expect(result.dueDate).toBe('2026-05-11')
  })

  it('grows the interval from 1 to 3 days', () => {
    const result = markKnew(makeCard({ intervalDays: 1 }), TODAY)
    expect(result.intervalDays).toBe(3)
    expect(result.dueDate).toBe('2026-05-13')
  })

  it('grows the interval from 3 to 7 days', () => {
    const result = markKnew(makeCard({ intervalDays: 3 }), TODAY)
    expect(result.intervalDays).toBe(7)
    expect(result.dueDate).toBe('2026-05-17')
  })

  it('doubles the interval after 7 days', () => {
    const result = markKnew(makeCard({ intervalDays: 7 }), TODAY)
    expect(result.intervalDays).toBe(14)
    expect(result.dueDate).toBe('2026-05-24')
  })

  it('counts the due date from today, not from the old due date', () => {
    const late = makeCard({ intervalDays: 1, dueDate: '2026-04-01' })
    expect(markKnew(late, TODAY).dueDate).toBe('2026-05-13')
  })

  it('does not change timesWrong or the other fields', () => {
    const card = makeCard({ timesWrong: 2, note: 'my note', hint: 'starts with a' })
    const result = markKnew(card, TODAY)
    expect(result.timesWrong).toBe(2)
    expect(result.note).toBe('my note')
    expect(result.hint).toBe('starts with a')
    expect(result.id).toBe(card.id)
  })

  it('does not mutate the original card', () => {
    const card = makeCard({ intervalDays: 1, correctStreak: 1 })
    const snapshot = { ...card }
    markKnew(card, TODAY)
    expect(card).toEqual(snapshot)
  })
})

describe('markDidntKnow', () => {
  it('increases timesWrong by 1', () => {
    expect(markDidntKnow(makeCard({ timesWrong: 1 }), TODAY).timesWrong).toBe(2)
  })

  it('resets the streak to 0', () => {
    expect(markDidntKnow(makeCard({ correctStreak: 2 }), TODAY).correctStreak).toBe(0)
  })

  it('restarts the interval and makes the card due today (so it can return this session)', () => {
    const card = makeCard({ intervalDays: 14, dueDate: '2026-06-01' })
    const result = markDidntKnow(card, TODAY)
    expect(result.intervalDays).toBe(0)
    expect(result.dueDate).toBe(TODAY)
  })

  it('puts the card in Top mistakes', () => {
    expect(isInMistakes(markDidntKnow(makeCard(), TODAY))).toBe(true)
  })

  it('does not mutate the original card', () => {
    const card = makeCard({ correctStreak: 2 })
    const snapshot = { ...card }
    markDidntKnow(card, TODAY)
    expect(card).toEqual(snapshot)
  })
})

describe('leaving Top mistakes', () => {
  it('needs 3 correct answers in a row after a mistake', () => {
    let card = markDidntKnow(makeCard(), TODAY)
    expect(isInMistakes(card)).toBe(true)

    card = markKnew(card, TODAY)
    card = markKnew(card, TODAY)
    expect(isInMistakes(card)).toBe(true) // streak 2: still in

    card = markKnew(card, TODAY)
    expect(isInMistakes(card)).toBe(false) // streak 3: out
  })

  it('a wrong answer in the middle restarts the count', () => {
    let card = markDidntKnow(makeCard(), TODAY)
    card = markKnew(card, TODAY)
    card = markKnew(card, TODAY)
    card = markDidntKnow(card, TODAY)
    card = markKnew(card, TODAY)
    card = markKnew(card, TODAY)
    expect(isInMistakes(card)).toBe(true)
  })
})

describe('getMistakeCards', () => {
  it('returns only cards in Top mistakes', () => {
    const never = makeCard({ id: 'never' })
    const wrong = makeCard({ id: 'wrong', timesWrong: 1 })
    const recovered = makeCard({ id: 'recovered', timesWrong: 4, correctStreak: 3 })
    expect(getMistakeCards([never, wrong, recovered]).map((c) => c.id)).toEqual(['wrong'])
  })

  it('sorts by timesWrong, worst first', () => {
    const a = makeCard({ id: 'a', timesWrong: 1 })
    const b = makeCard({ id: 'b', timesWrong: 5 })
    const c = makeCard({ id: 'c', timesWrong: 3 })
    expect(getMistakeCards([a, b, c]).map((x) => x.id)).toEqual(['b', 'c', 'a'])
  })

  it('breaks ties with the shorter streak first, then alphabetically', () => {
    const streak2 = makeCard({ id: 's2', word: 'zebra', timesWrong: 2, correctStreak: 2 })
    const streak0b = makeCard({ id: 'b', word: 'banana', timesWrong: 2, correctStreak: 0 })
    const streak0a = makeCard({ id: 'a', word: 'abacaxi', timesWrong: 2, correctStreak: 0 })
    expect(getMistakeCards([streak2, streak0b, streak0a]).map((x) => x.id)).toEqual(['a', 'b', 's2'])
  })

  it('does not mutate the original list', () => {
    const cards = [makeCard({ id: 'a', timesWrong: 1 }), makeCard({ id: 'b', timesWrong: 2 })]
    getMistakeCards(cards)
    expect(cards.map((c) => c.id)).toEqual(['a', 'b'])
  })
})

describe('resetProgress', () => {
  const learned = makeCard({
    timesWrong: 4,
    correctStreak: 2,
    intervalDays: 14,
    dueDate: '2026-06-01',
    note: 'my note',
    hint: 'a hint',
  })

  it('clears the counters and makes the card due today', () => {
    const result = resetProgress(learned, TODAY)
    expect(result.timesWrong).toBe(0)
    expect(result.correctStreak).toBe(0)
    expect(result.intervalDays).toBe(0)
    expect(result.dueDate).toBe(TODAY)
  })

  it('takes the card out of Top mistakes', () => {
    expect(isInMistakes(learned)).toBe(true)
    expect(isInMistakes(resetProgress(learned, TODAY))).toBe(false)
  })

  it('keeps the words, hint and note', () => {
    const result = resetProgress(learned, TODAY)
    expect(result.word).toBe(learned.word)
    expect(result.note).toBe('my note')
    expect(result.hint).toBe('a hint')
    expect(result.id).toBe(learned.id)
  })

  it('does not mutate the original card', () => {
    const snapshot = { ...learned }
    resetProgress(learned, TODAY)
    expect(learned).toEqual(snapshot)
  })
})
