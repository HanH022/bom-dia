import type { Card } from '../types'

// YOUR TURN: implement these functions so that `npm test` goes green.
// Read src/lib/scheduler.test.ts first: the tests describe exactly what each function must do.
//
// Rules (from CLAUDE.md):
//   - Didn't know: timesWrong += 1, correctStreak = 0
//   - Knew it: correctStreak += 1, interval grows 1 day -> 3 -> 7 -> x2 after that
//   - In Top mistakes: timesWrong > 0 && correctStreak < 3
//   - Due today: dueDate <= today
//
// All functions are PURE: they never read the clock or change their inputs.
// `today` is passed in as a YYYY-MM-DD string, which is what makes them easy to test.
// (The parameters start with _ only so the project compiles before you use them. Rename them as you go.)

/** Is this card currently in Top mistakes? */
export function isInMistakes(_card: Card): boolean {
  throw new Error('TODO: isInMistakes')
}

/** Is this card due for study on `today`? */
export function isDue(_card: Card, _today: string): boolean {
  throw new Error('TODO: isDue')
}

/** The cards due on `today`. */
export function getDueCards(_cards: Card[], _today: string): Card[] {
  throw new Error('TODO: getDueCards')
}

/** The interval (in days) that follows `currentIntervalDays` after a correct answer. */
export function nextInterval(_currentIntervalDays: number): number {
  throw new Error('TODO: nextInterval')
}

/** Returns a NEW card reflecting a "Knew it" answer given on `today`. */
export function markKnew(_card: Card, _today: string): Card {
  throw new Error('TODO: markKnew')
}

/** Returns a NEW card reflecting a "Didn't know" answer given on `today`. */
export function markDidntKnow(_card: Card, _today: string): Card {
  throw new Error('TODO: markDidntKnow')
}
