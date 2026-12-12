import type { Card } from '../types'
import { addDays } from './date'

// All functions here are PURE: they never read the clock and never change their inputs.
// `today` is passed in as a YYYY-MM-DD string, which makes them easy to test.

/** A word leaves Top mistakes after this many correct answers in a row. */
const STREAK_TO_LEAVE_MISTAKES = 3

/** Is this card currently in Top mistakes? */
export function isInMistakes(card: Card): boolean {
  return card.timesWrong > 0 && card.correctStreak < STREAK_TO_LEAVE_MISTAKES
}

/** Is this card due for study on `today`? ISO dates compare correctly as plain strings. */
export function isDue(card: Card, today: string): boolean {
  return card.dueDate <= today
}

/** The cards due on `today`, in their original order. */
export function getDueCards(cards: Card[], today: string): Card[] {
  return cards.filter((card) => isDue(card, today))
}

/**
 * The interval (in days) that follows `currentIntervalDays` after a correct answer:
 * 1 day -> 3 days -> 7 days -> then doubling (14, 28, 56, ...).
 */
export function nextInterval(currentIntervalDays: number): number {
  if (currentIntervalDays < 1) return 1
  if (currentIntervalDays < 3) return 3
  if (currentIntervalDays < 7) return 7
  return currentIntervalDays * 2
}

/** Returns a NEW card reflecting a "Knew it" answer given on `today`. */
export function markKnew(card: Card, today: string): Card {
  const intervalDays = nextInterval(card.intervalDays)
  return {
    ...card,
    correctStreak: card.correctStreak + 1,
    intervalDays,
    dueDate: addDays(today, intervalDays),
  }
}

/**
 * Returns a NEW card reflecting a "Didn't know" answer given on `today`.
 * The interval restarts and the card stays due today, so it can come back this session.
 */
export function markDidntKnow(card: Card, today: string): Card {
  return {
    ...card,
    timesWrong: card.timesWrong + 1,
    correctStreak: 0,
    intervalDays: 0,
    dueDate: today,
  }
}

/**
 * The cards currently in Top mistakes, worst first: most wrong answers on top.
 * Ties go to the card with the shorter streak (it needs more work), then alphabetically.
 */
export function getMistakeCards(cards: Card[]): Card[] {
  return cards
    .filter(isInMistakes)
    .sort(
      (a, b) =>
        b.timesWrong - a.timesWrong ||
        a.correctStreak - b.correctStreak ||
        a.word.localeCompare(b.word, 'pt-PT'),
    )
}

/**
 * Returns a NEW card with all progress cleared, as if it had just been added:
 * no mistakes, no streak, due today. The word, meaning, sentence, hint and note are kept.
 */
export function resetProgress(card: Card, today: string): Card {
  return { ...card, timesWrong: 0, correctStreak: 0, intervalDays: 0, dueDate: today }
}
