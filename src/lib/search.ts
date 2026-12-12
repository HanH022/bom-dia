import type { Card } from '../types'

/** Lower-cases and strips accents, so searching "pao" finds "pão". */
function normalize(text: string): string {
  return text
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .toLowerCase()
    .trim()
}

/**
 * Cards whose word or meaning contains the query (ignoring case and accents).
 * An empty query returns every card. The original order is kept.
 */
export function searchCards(cards: Card[], query: string): Card[] {
  const q = normalize(query)
  if (!q) return cards
  return cards.filter(
    (card) => normalize(card.word).includes(q) || normalize(card.meaning).includes(q),
  )
}

/** A copy of the cards sorted alphabetically by Portuguese word. */
export function sortAlphabetically(cards: Card[]): Card[] {
  return [...cards].sort((a, b) => a.word.localeCompare(b.word, 'pt-PT'))
}
