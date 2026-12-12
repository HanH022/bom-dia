import type { Card } from '../types'

/**
 * The hint shown by the "!" button: the card's own hint if it has one,
 * otherwise the first letter of the meaning.
 */
export function getHint(card: Card): string {
  const custom = card.hint?.trim()
  if (custom) return custom

  // Spread into an array so letters outside the basic range (emoji, etc.) aren't split in half.
  const firstLetter = [...card.meaning.trim()][0]
  return firstLetter ? `Starts with "${firstLetter}"` : 'No hint available'
}
