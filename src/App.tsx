import { useEffect, useState } from 'react'
import TopBar, { type View } from './components/TopBar'
import StudyScreen from './components/StudyScreen'
import DictionaryTools from './components/DictionaryTools'
import WordListScreen from './components/WordListScreen'
import WordModal from './components/WordModal'
import { starterCards, starterEntries } from './data/starterCards'
import { createCard, missingCards, updateCardFields, type NewCardInput } from './lib/cards'
import { todayISO } from './lib/date'
import {
  getDueCards,
  getMistakeCards,
  markDidntKnow,
  markKnew,
  resetProgress,
} from './lib/scheduler'
import { sortAlphabetically } from './lib/search'
import { removeFront, requeueFront } from './lib/session'
import { loadCards, saveCards } from './lib/storage'
import type { Card as CardType } from './types'
import './App.css'

/** Ids of the cards due today: the normal study session. */
function dueQueue(cards: CardType[]): string[] {
  return getDueCards(cards, todayISO()).map((card) => card.id)
}

export default function App() {
  const [view, setView] = useState<View>('study')
  const [showAddModal, setShowAddModal] = useState(false)
  // The card being edited in the modal, or null when the edit modal is closed.
  const [editingCard, setEditingCard] = useState<CardType | null>(null)
  // Lazy initialiser: reads localStorage once. null means first launch, so we seed the starter deck.
  const [cards, setCards] = useState<CardType[]>(() => loadCards() ?? starterCards)
  // The study session: ids of the cards still to study, front of the list first.
  const [queue, setQueue] = useState<string[]>(() => dueQueue(cards))
  // 'due' = today's cards, 'mistakes' = a session started with "Study these".
  const [mode, setMode] = useState<'due' | 'mistakes'>('due')
  // Changes after every answer. Used as a React key so each card starts face up.
  const [step, setStep] = useState(0)

  // Save whenever the cards change.
  useEffect(() => {
    saveCards(cards)
  }, [cards])

  const currentCard = cards.find((card) => card.id === queue[0])
  const mistakeCards = getMistakeCards(cards)

  function handleAnswer(knew: boolean) {
    if (!currentCard) return
    const today = todayISO()
    const updated = knew ? markKnew(currentCard, today) : markDidntKnow(currentCard, today)
    setCards((prev) => prev.map((card) => (card.id === updated.id ? updated : card)))
    // Knew it: done for this session. Didn't know: it comes back a few cards later.
    setQueue((q) => (knew ? removeFront(q) : requeueFront(q)))
    setStep((s) => s + 1)
  }

  function handleNoteChange(note: string) {
    if (!currentCard) return
    const id = currentCard.id
    // Saved to localStorage by the effect above, so the note is stored as you type.
    setCards((prev) => prev.map((card) => (card.id === id ? { ...card, note } : card)))
  }

  function handleAddWord(input: NewCardInput) {
    const newCard = createCard(input)
    setCards((prev) => [...prev, newCard])
    // New cards are due immediately. During a mistakes session they wait for the normal queue.
    if (mode === 'due') setQueue((q) => [...q, newCard.id])
    setShowAddModal(false)
  }

  function handleSaveEdit(input: NewCardInput) {
    if (!editingCard) return
    const updated = updateCardFields(editingCard, input)
    setCards((prev) => prev.map((card) => (card.id === updated.id ? updated : card)))
    setEditingCard(null)
  }

  function handleDelete(id: string) {
    setCards((prev) => prev.filter((card) => card.id !== id))
    setQueue((q) => q.filter((queuedId) => queuedId !== id)) // also drop it from this session
  }

  /** Adds the starter words you don't have yet. Returns how many were added. */
  function handleAddStarterWords(): number {
    const added = missingCards(cards, starterEntries)
    if (added.length === 0) return 0
    setCards((prev) => [...prev, ...added])
    // They're due immediately. During a mistakes session they wait for the normal queue.
    if (mode === 'due') setQueue((q) => [...q, ...added.map((card) => card.id)])
    return added.length
  }

  function handleResetProgress() {
    const today = todayISO()
    const fresh = cards.map((card) => resetProgress(card, today))
    setCards(fresh)
    setMode('due')
    setQueue(dueQueue(fresh))
    setStep((s) => s + 1)
  }

  function studyMistakes() {
    setMode('mistakes')
    setQueue(mistakeCards.map((card) => card.id))
    setStep((s) => s + 1)
    setView('study')
  }

  function exitMistakes() {
    setMode('due')
    setQueue(dueQueue(cards))
    setStep((s) => s + 1)
  }

  const listProps = {
    onBack: () => setView('study'),
    onEdit: setEditingCard,
    onDelete: handleDelete,
  }

  return (
    <div className="app">
      <TopBar
        view={view}
        onShowMistakes={() => setView('mistakes')}
        onShowDictionary={() => setView('dictionary')}
        onAddWord={() => setShowAddModal(true)}
      />
      <main className={`app-main ${view === 'study' ? '' : 'app-main--top'}`}>
        {view === 'study' && (
          <StudyScreen
            key={step}
            card={currentCard}
            remaining={queue.length}
            mode={mode}
            onAnswer={handleAnswer}
            onNoteChange={handleNoteChange}
            onExitMistakes={exitMistakes}
          />
        )}
        {view === 'dictionary' && (
          <WordListScreen
            title="Dictionary"
            cards={sortAlphabetically(cards)}
            emptyMessage='No words yet. Click "Add word", or "Add starter words" below.'
            tools={
              <DictionaryTools
                onAddStarterWords={handleAddStarterWords}
                onResetProgress={handleResetProgress}
              />
            }
            {...listProps}
          />
        )}
        {view === 'mistakes' && (
          <WordListScreen
            title="Top mistakes"
            cards={mistakeCards}
            emptyMessage="No mistakes right now. Nice work! 🎉"
            showWrongCount
            action={
              <button type="button" onClick={studyMistakes} disabled={mistakeCards.length === 0}>
                Study these
              </button>
            }
            {...listProps}
          />
        )}
      </main>

      {showAddModal && (
        <WordModal onSave={handleAddWord} onCancel={() => setShowAddModal(false)} />
      )}

      {editingCard && (
        <WordModal
          card={editingCard}
          onSave={handleSaveEdit}
          onCancel={() => setEditingCard(null)}
        />
      )}
    </div>
  )
}
