import { useState } from 'react'
import Card from './Card'
import type { Card as CardType } from '../types'
import './StudyScreen.css'

type StudyScreenProps = {
  card: CardType | undefined
  remaining: number
  /** 'mistakes' when studying only the Top mistakes list. */
  mode: 'due' | 'mistakes'
  onAnswer: (knew: boolean) => void
  /** Leave a mistakes session and go back to today's cards. */
  onExitMistakes: () => void
}

export default function StudyScreen({
  card,
  remaining,
  mode,
  onAnswer,
  onExitMistakes,
}: StudyScreenProps) {
  const [flipped, setFlipped] = useState(false)

  if (!card) {
    return mode === 'mistakes' ? (
      <div className="study-message">
        <p>Finished your mistakes! 💪</p>
        <button type="button" onClick={onExitMistakes}>
          Back to today's cards
        </button>
      </div>
    ) : (
      <p className="study-message">
        All done for today! 🎉
        <br />
        Add a word, or come back tomorrow.
      </p>
    )
  }

  return (
    <div className="study">
      <p className="study-remaining">
        {mode === 'mistakes' ? 'Mistakes · ' : ''}
        {remaining} left
      </p>
      <Card card={card} flipped={flipped} onFlip={() => setFlipped((f) => !f)} />
      {flipped ? (
        <div className="study-answers">
          <button type="button" className="wrong" onClick={() => onAnswer(false)}>
            ❌ Didn't know
          </button>
          <button type="button" className="right" onClick={() => onAnswer(true)}>
            ✅ Knew it
          </button>
        </div>
      ) : (
        <p className="study-tip">Tap the card to see the answer</p>
      )}
      {mode === 'mistakes' && (
        <button type="button" className="study-exit" onClick={onExitMistakes}>
          Stop and go back to today's cards
        </button>
      )}
    </div>
  )
}
