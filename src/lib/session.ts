/**
 * A study session is a queue of card ids. The first id is the card being studied.
 * These helpers are pure: they return a new queue and never change the one passed in.
 */

/** How many other cards to show before a missed card comes back. */
const RETRY_GAP = 3

/** Removes the front card (the user knew it). */
export function removeFront(queue: string[]): string[] {
  return queue.slice(1)
}

/**
 * Moves the front card back into the queue, after up to `gap` other cards
 * (the user didn't know it). If fewer cards remain, it goes to the end.
 */
export function requeueFront(queue: string[], gap: number = RETRY_GAP): string[] {
  if (queue.length === 0) return queue
  const [front, ...rest] = queue
  const position = Math.min(gap, rest.length)
  return [...rest.slice(0, position), front, ...rest.slice(position)]
}
