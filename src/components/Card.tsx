import { useState } from 'react'
import type { Card as CardType } from '../types'
import './Card.css'

type CardProps = {
  card: CardType
}

export default function Card({ card }: CardProps) {
  const [flipped, setFlipped] = useState(false)

  return (
    <button
      type="button"
      className={`card ${flipped ? 'card--flipped' : ''}`}
      onClick={() => setFlipped((f) => !f)}
      aria-label={flipped ? 'Show the word' : 'Show the meaning'}
    >
      <span className="card-inner">
        <span className="card-face card-front">
          <span className="card-word">{card.word}</span>
        </span>
        <span className="card-face card-back">
          <span className="card-meaning">{card.meaning}</span>
          <hr className="card-divider" />
          <span className="card-sentence">{card.sentence}</span>
        </span>
      </span>
    </button>
  )
}
