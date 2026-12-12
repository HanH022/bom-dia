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
 * Cards whose word or meaning contains the query (ignoring case and accents),
 * sorted alphabetically by Portuguese word. An empty query returns every card.
 */
export function searchCards(cards: Card[], query: string): Card[] {
  const q = normalize(query)
  const matches = q
    ? cards.filter(
        (card) => normalize(card.word).includes(q) || normalize(card.meaning).includes(q),
      )
    : cards
  return [...matches].sort((a, b) => a.word.localeCompare(b.word, 'pt-PT'))
}
