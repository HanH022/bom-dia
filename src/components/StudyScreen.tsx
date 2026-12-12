import { useState } from 'react'
import Card from './Card'
import type { Card as CardType } from '../types'
import './StudyScreen.css'

type StudyScreenProps = {
  card: CardType | undefined
  remaining: number
  onAnswer: (knew: boolean) => void
}

export default function StudyScreen({ card, remaining, onAnswer }: StudyScreenProps) {
  const [flipped, setFlipped] = useState(false)

  if (!card) {
    return (
      <p className="study-message">
        All done for today! 🎉
        <br />
        Add a word, or come back tomorrow.
      </p>
    )
  }

  return (
    <div className="study">
      <p className="study-remaining">{remaining} left</p>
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
    </div>
  )
}
