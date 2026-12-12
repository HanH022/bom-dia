import { useEffect, useRef, useState, type FormEvent } from 'react'
import type { NewCardInput } from '../lib/cards'
import type { Card } from '../types'
import './WordModal.css'

type WordModalProps = {
  /** Pass a card to edit it. Leave out to add a new word. */
  card?: Card
  onSave: (input: NewCardInput) => void
  onCancel: () => void
}

export default function WordModal({ card, onSave, onCancel }: WordModalProps) {
  const dialogRef = useRef<HTMLDialogElement>(null)
  const [word, setWord] = useState(card?.word ?? '')
  const [meaning, setMeaning] = useState(card?.meaning ?? '')
  const [sentence, setSentence] = useState(card?.sentence ?? '')
  const [hint, setHint] = useState(card?.hint ?? '')
  const [note, setNote] = useState(card?.note ?? '')

  // The native <dialog> gives us the backdrop, focus trapping and Esc-to-close for free.
  useEffect(() => {
    const dialog = dialogRef.current
    if (dialog && !dialog.open) dialog.showModal()
  }, [])

  const canSave = word.trim() !== '' && meaning.trim() !== ''

  function handleSubmit(e: FormEvent) {
    e.preventDefault()
    if (!canSave) return
    onSave({ word, meaning, sentence, hint, note })
  }

  return (
    <dialog ref={dialogRef} className="modal" onClose={onCancel}>
      <form onSubmit={handleSubmit}>
        <h2>{card ? 'Edit word' : 'Add word'}</h2>

        <label>
          Word (Portuguese)
          <input
            value={word}
            onChange={(e) => setWord(e.target.value)}
            autoFocus
            required
          />
        </label>

        <label>
          Meaning (English)
          <input
            value={meaning}
            onChange={(e) => setMeaning(e.target.value)}
            required
          />
        </label>

        <label>
          Example sentence
          <input value={sentence} onChange={(e) => setSentence(e.target.value)} />
        </label>

        <label>
          Hint (optional)
          <input value={hint} onChange={(e) => setHint(e.target.value)} />
        </label>

        <label>
          Note (optional)
          <textarea value={note} onChange={(e) => setNote(e.target.value)} rows={3} />
        </label>

        <div className="modal-actions">
          <button type="button" onClick={onCancel}>
            Cancel
          </button>
          <button type="submit" className="primary" disabled={!canSave}>
            Save
          </button>
        </div>
      </form>
    </dialog>
  )
}
