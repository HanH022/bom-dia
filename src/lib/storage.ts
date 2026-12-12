import type { Card } from '../types'

const STORAGE_KEY = 'bom-dia:cards'

/**
 * Returns the saved cards, or null if nothing has been saved yet
 * (or the saved data is unreadable). null lets the caller tell
 * "first launch" apart from "the user deleted every card".
 */
export function loadCards(): Card[] | null {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (raw === null) return null
    const parsed: unknown = JSON.parse(raw)
    return Array.isArray(parsed) ? (parsed as Card[]) : null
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
