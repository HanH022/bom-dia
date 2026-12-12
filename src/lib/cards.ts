import type { Card } from '../types'
import { todayISO } from './date'

export type NewCardInput = {
  word: string
  meaning: string
  sentence: string
  hint?: string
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
    note: '',
    timesWrong: 0,
    correctStreak: 0,
    intervalDays: 0,
    dueDate: today,
    createdAt: today,
  }
}
