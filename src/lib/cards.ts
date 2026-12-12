import type { Card } from '../types'
import { todayISO } from './date'

export type NewCardInput = {
  word: string
  meaning: string
  sentence: string
  hint?: string
  note?: string
}

/** Builds a full Card from the form fields. New cards are due immediately. */
export function createCard(input: NewCardInput): Card {
  const today = todayISO()
  const hint = input.hint?.trim()
  return {
    id: crypto.randomUUID(),
    word: input.word.trim(),
    meaning: input.meaning.trim(),
    sentence: input.sentence.trim(),
    ...(hint ? { hint } : {}),
    note: input.note?.trim() ?? '',
    timesWrong: 0,
    correctStreak: 0,
    intervalDays: 0,
    dueDate: today,
    createdAt: today,
  }
}

/**
 * Applies edited form fields to an existing card. Progress (streak, interval, dates) is kept.
 * The note is only changed if the form sent one.
 */
export function updateCardFields(card: Card, input: NewCardInput): Card {
  const updated: Card = {
    ...card,
    word: input.word.trim(),
    meaning: input.meaning.trim(),
    sentence: input.sentence.trim(),
    note: input.note === undefined ? card.note : input.note.trim(),
  }
  const hint = input.hint?.trim()
  if (hint) updated.hint = hint
  else delete updated.hint
  return updated
}

/**
 * Builds new cards for every entry whose word isn't in `cards` yet (ignoring case).
 * Used by "Add starter words": it never touches cards you already have.
 */
export function missingCards(cards: Card[], entries: NewCardInput[]): Card[] {
  const have = new Set(cards.map((card) => card.word.trim().toLowerCase()))
  return entries
    .filter((entry) => !have.has(entry.word.trim().toLowerCase()))
    .map(createCard)
}
