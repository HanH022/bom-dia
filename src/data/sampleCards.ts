import type { Card } from '../types'

// Temporary hardcoded cards for step 2. Replaced by localStorage + a starter deck later.
const base = {
  note: '',
  timesWrong: 0,
  correctStreak: 0,
  intervalDays: 0,
  dueDate: '2026-01-01',
  createdAt: '2026-01-01',
}

export const sampleCards: Card[] = [
  {
    ...base,
    id: '1',
    word: 'autocarro',
    meaning: 'bus',
    sentence: 'Vou de autocarro para o trabalho.',
  },
  {
    ...base,
    id: '2',
    word: 'comboio',
    meaning: 'train',
    sentence: 'O comboio chega às oito horas.',
  },
  {
    ...base,
    id: '3',
    word: 'pequeno-almoço',
    meaning: 'breakfast',
    sentence: 'Tu tomas o pequeno-almoço em casa?',
  },
]
