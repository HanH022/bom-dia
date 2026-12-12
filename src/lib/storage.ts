import type { Card } from '../types'

const STORAGE_KEY = 'bom-dia:cards'

/** Checks that something read from localStorage really has the shape of a Card. */
export function isCard(value: unknown): value is Card {
  if (typeof value !== 'object' || value === null) return false
  const c = value as Record<string, unknown>
  return (
    typeof c.id === 'string' &&
    typeof c.word === 'string' &&
    typeof c.meaning === 'string' &&
    typeof c.sentence === 'string' &&
    typeof c.note === 'string' &&
    typeof c.timesWrong === 'number' &&
    typeof c.correctStreak === 'number' &&
    typeof c.intervalDays === 'number' &&
    typeof c.dueDate === 'string' &&
    typeof c.createdAt === 'string' &&
    (c.hint === undefined || typeof c.hint === 'string')
  )
}

/**
 * Returns the saved cards, or null if nothing usable has been saved
 * (nothing there, unreadable, or no valid cards). null lets the caller tell
 * "first launch" apart from "the user deleted every card", which is saved as [].
 * Entries that are not valid cards are dropped, so bad data can't crash the app.
 */
export function loadCards(): Card[] | null {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (raw === null) return null
    const parsed: unknown = JSON.parse(raw)
    if (!Array.isArray(parsed)) return null
    const valid = parsed.filter(isCard)
    if (parsed.length > 0 && valid.length === 0) return null
    return valid
  } catch {
    return null
  }
}

export function saveCards(cards: Card[]): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(cards))
  } catch {
    // Storage can be full or disabled (private mode). The app still works, it just won't persist.
  }
}
