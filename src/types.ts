export type Card = {
  id: string
  word: string // Portuguese
  meaning: string // English
  sentence: string // example sentence in Portuguese
  hint?: string
  note: string
  timesWrong: number
  correctStreak: number
  intervalDays: number
  dueDate: string // ISO date
  createdAt: string
}
