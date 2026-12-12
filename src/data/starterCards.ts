import { createCard } from '../lib/cards'

// Small seed deck for first launch. The full ~30-word starter deck comes in step 8.
export const starterCards = [
  createCard({
    word: 'autocarro',
    meaning: 'bus',
    sentence: 'Vou de autocarro para o trabalho.',
  }),
  createCard({
    word: 'comboio',
    meaning: 'train',
    sentence: 'O comboio chega às oito horas.',
  }),
  createCard({
    word: 'pequeno-almoço',
    meaning: 'breakfast',
    sentence: 'Tu tomas o pequeno-almoço em casa?',
  }),
]
