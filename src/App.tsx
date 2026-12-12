import { useEffect, useState } from 'react'
import TopBar, { type View } from './components/TopBar'
import Card from './components/Card'
import AddWordModal from './components/AddWordModal'
import { starterCards } from './data/starterCards'
import { createCard, type NewCardInput } from './lib/cards'
import { loadCards, saveCards } from './lib/storage'
import type { Card as CardType } from './types'
import './App.css'

export default function App() {
  const [view, setView] = useState<View>('study')
  const [index, setIndex] = useState(0)
  const [showAddModal, setShowAddModal] = useState(false)
  // Lazy initialiser: reads localStorage once. null means first launch, so we seed the starter deck.
  const [cards, setCards] = useState<CardType[]>(() => loadCards() ?? starterCards)

  // Save whenever the cards change.
  useEffect(() => {
    saveCards(cards)
  }, [cards])

  function handleAddWord(input: NewCardInput) {
    setCards((prev) => [...prev, createCard(input)])
    setShowAddModal(false)
  }

  // Guard against an out-of-range index if the deck ever shrinks.
  const currentCard = cards.length > 0 ? cards[index % cards.length] : undefined

  return (
    <div className="app">
      <TopBar
        onShowMistakes={() => setView('mistakes')}
        onShowDictionary={() => setView('dictionary')}
        onAddWord={() => setShowAddModal(true)}
      />
      <main className="app-main">
        {view === 'study' ? (
          currentCard ? (
            <>
              {/* key makes React create a fresh Card, so it starts un-flipped */}
              <Card key={currentCard.id} card={currentCard} />
              {/* Temporary: replaced by Knew it / Didn't know in step 4. */}
              <button
                type="button"
                onClick={() => setIndex((i) => (i + 1) % cards.length)}
              >
                Next card
              </button>
            </>
          ) : (
            <p className="placeholder">No cards yet. Click "Add word" to create one.</p>
          )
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
