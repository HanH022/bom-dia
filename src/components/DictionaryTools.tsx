import { useState } from 'react'
import './DictionaryTools.css'

type DictionaryToolsProps = {
  /** Adds the starter words you don't have yet. Returns how many were added. */
  onAddStarterWords: () => number
  onResetProgress: () => void
}

export default function DictionaryTools({
  onAddStarterWords,
  onResetProgress,
}: DictionaryToolsProps) {
  const [message, setMessage] = useState('')
  const [confirmingReset, setConfirmingReset] = useState(false)

  function handleAddStarter() {
    const added = onAddStarterWords()
    setMessage(
      added === 0
        ? 'You already have all the starter words.'
        : `Added ${added} starter word${added === 1 ? '' : 's'}.`,
    )
  }

  function handleReset() {
    onResetProgress()
    setConfirmingReset(false)
    setMessage('Progress reset. Every word is new again.')
  }

  return (
    <details className="tools">
      <summary>More options</summary>
      <div className="tools-buttons">
        <button type="button" onClick={handleAddStarter}>
          Add starter words
        </button>
        {confirmingReset ? (
          <>
            <button type="button" className="danger" onClick={handleReset}>
              Yes, reset all progress
            </button>
            <button type="button" onClick={() => setConfirmingReset(false)}>
              Cancel
            </button>
          </>
        ) : (
          <button type="button" onClick={() => setConfirmingReset(true)}>
            Reset all progress
          </button>
        )}
      </div>
      {confirmingReset && (
        <p className="tools-warning">
          This clears every streak, mistake count and review date. Your words and notes are kept.
        </p>
      )}
      <p className="tools-message" aria-live="polite">
        {message}
      </p>
    </details>
  )
}
