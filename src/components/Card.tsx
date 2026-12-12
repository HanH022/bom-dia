import type { Card as CardType } from '../types'
import './Card.css'

type CardProps = {
  card: CardType
  flipped: boolean
  onFlip: () => void
}

// Controlled component: the parent owns `flipped`, because it also needs to know
// when to show the answer buttons.
export default function Card({ card, flipped, onFlip }: CardProps) {
  return (
    <button
      type="button"
      className={`card ${flipped ? 'card--flipped' : ''}`}
      onClick={onFlip}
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
