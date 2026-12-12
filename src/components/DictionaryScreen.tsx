import { useState } from 'react'
import { searchCards } from '../lib/search'
import type { Card } from '../types'
import './DictionaryScreen.css'

type DictionaryScreenProps = {
  cards: Card[]
  onBack: () => void
  onEdit: (card: Card) => void
  onDelete: (id: string) => void
}

export default function DictionaryScreen({
  cards,
  onBack,
  onEdit,
  onDelete,
}: DictionaryScreenProps) {
  const [query, setQuery] = useState('')
  // Which row is waiting for "are you sure?" after clicking Delete.
  const [confirmingId, setConfirmingId] = useState<string | null>(null)

  const visible = searchCards(cards, query)

  return (
    <section className="dictionary">
      <div className="dictionary-header">
        <button type="button" className="back" onClick={onBack}>
          ← Back to study
        </button>
        <h2>Dictionary ({cards.length})</h2>
      </div>

      <input
        type="search"
        className="dictionary-search"
        placeholder="Search words or meanings…"
        aria-label="Search words or meanings"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
      />

      {visible.length === 0 ? (
        <p className="dictionary-empty">
          {cards.length === 0 ? 'No words yet. Click "Add word" to create one.' : 'No matches.'}
        </p>
      ) : (
        <ul className="dictionary-list">
          {visible.map((card) => (
            <li key={card.id} className="dictionary-row">
              <div className="dictionary-text">
                <strong>{card.word}</strong>
                <span>{card.meaning}</span>
              </div>
              {confirmingId === card.id ? (
                <div className="dictionary-actions">
                  <button
                    type="button"
                    className="danger"
                    onClick={() => {
                      onDelete(card.id)
                      setConfirmingId(null)
                    }}
                  >
                    Confirm delete
                  </button>
                  <button type="button" onClick={() => setConfirmingId(null)}>
                    Cancel
                  </button>
                </div>
              ) : (
                <div className="dictionary-actions">
                  <button type="button" onClick={() => onEdit(card)}>
                    Edit
                  </button>
                  <button type="button" onClick={() => setConfirmingId(card.id)}>
                    Delete
                  </button>
                </div>
              )}
            </li>
          ))}
        </ul>
      )}
    </section>
  )
}
