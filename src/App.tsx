import { useEffect, useState } from 'react'
import TopBar, { type View } from './components/TopBar'
import StudyScreen from './components/StudyScreen'
import AddWordModal from './components/AddWordModal'
import { starterCards } from './data/starterCards'
import { createCard, type NewCardInput } from './lib/cards'
import { todayISO } from './lib/date'
import { getDueCards, markDidntKnow, markKnew } from './lib/scheduler'
import { removeFront, requeueFront } from './lib/session'
import { loadCards, saveCards } from './lib/storage'
import type { Card as CardType } from './types'
import './App.css'

export default function App() {
  const [view, setView] = useState<View>('study')
  const [showAddModal, setShowAddModal] = useState(false)
  // Lazy initialiser: reads localStorage once. null means first launch, so we seed the starter deck.
  const [cards, setCards] = useState<CardType[]>(() => loadCards() ?? starterCards)
  // The study session: ids of the cards still to study, front of the list first.
  const [queue, setQueue] = useState<string[]>(() =>
    getDueCards(cards, todayISO()).map((card) => card.id),
  )
  // Changes after every answer. Used as a React key so each card starts face up.
  const [step, setStep] = useState(0)

  // Save whenever the cards change.
  useEffect(() => {
    saveCards(cards)
  }, [cards])

  const currentCard = cards.find((card) => card.id === queue[0])

  function handleAnswer(knew: boolean) {
    if (!currentCard) return
    const today = todayISO()
    const updated = knew ? markKnew(currentCard, today) : markDidntKnow(currentCard, today)
    setCards((prev) => prev.map((card) => (card.id === updated.id ? updated : card)))
    // Knew it: done for this session. Didn't know: it comes back a few cards later.
    setQueue((q) => (knew ? removeFront(q) : requeueFront(q)))
    setStep((s) => s + 1)
  }

  function handleAddWord(input: NewCardInput) {
    const newCard = createCard(input)
    setCards((prev) => [...prev, newCard])
    setQueue((q) => [...q, newCard.id]) // new cards are due immediately
    setShowAddModal(false)
  }

  return (
    <div className="app">
      <TopBar
        onShowMistakes={() => setView('mistakes')}
        onShowDictionary={() => setView('dictionary')}
        onAddWord={() => setShowAddModal(true)}
      />
      <main className="app-main">
        {view === 'study' ? (
          <StudyScreen
            key={step}
            card={currentCard}
            remaining={queue.length}
            onAnswer={handleAnswer}
          />
        ) : (
          <>
            <p className="placeholder">Current screen: {view}</p>
            <button type="button" onClick={() => setView('study')}>
              Back to study
            </button>
          </>
        )}
      </main>

      {showAddModal && (
        <AddWordModal
          onSave={handleAddWord}
          onCancel={() => setShowAddModal(false)}
        />
      )}
    </div>
  )
}
