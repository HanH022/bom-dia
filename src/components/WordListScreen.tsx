import { useState, type ReactNode } from 'react'
import { searchCards } from '../lib/search'
import type { Card } from '../types'
import './WordListScreen.css'

type WordListScreenProps = {
  title: string
  /** Already in the order they should be shown. */
  cards: Card[]
  emptyMessage: string
  /** Show "✗ n" (times wrong) on each row. */
  showWrongCount?: boolean
  /** Optional extra button under the search box, e.g. "Study these". */
  action?: ReactNode
  /** Optional extra controls under the search box, e.g. the Dictionary tools. */
  tools?: ReactNode
  onBack: () => void
  onEdit: (card: Card) => void
  onDelete: (id: string) => void
}

// Shared by the Dictionary and Top mistakes screens.
export default function WordListScreen({
  title,
  cards,
  emptyMessage,
  showWrongCount = false,
  action,
  tools,
  onBack,
  onEdit,
  onDelete,
}: WordListScreenProps) {
  const [query, setQuery] = useState('')
  // Which row is waiting for "are you sure?" after clicking Delete.
  const [confirmingId, setConfirmingId] = useState<string | null>(null)

  const visible = searchCards(cards, query)

  return (
    <section className="word-list">
      <div className="word-list-header">
        <button type="button" className="back" onClick={onBack}>
          ← Back to study
        </button>
        <h2>
          {title} ({cards.length})
        </h2>
      </div>

      <input
        type="search"
        className="word-list-search"
        placeholder="Search words, meanings or notes…"
        aria-label="Search words, meanings or notes"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
      />

      {action && <div className="word-list-action">{action}</div>}

      {tools}

      {visible.length === 0 ? (
        <p className="word-list-empty">{cards.length === 0 ? emptyMessage : 'No matches.'}</p>
      ) : (
        <ul className="word-list-list">
          {visible.map((card) => (
            <li key={card.id} className="word-list-row">
              <div className="word-list-text">
                <strong>{card.word}</strong>
                <span>{card.meaning}</span>
                {card.note && <span className="word-list-note">📝 {card.note}</span>}
              </div>
              {showWrongCount && (
                <span className="word-list-wrong" title="Times wrong">
                  ✗ {card.timesWrong}
                </span>
              )}
              {confirmingId === card.id ? (
                <div className="word-list-actions">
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
                <div className="word-list-actions">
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
