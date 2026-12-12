import { useState } from 'react'
import TopBar, { type View } from './components/TopBar'
import Card from './components/Card'
import { sampleCards } from './data/sampleCards'
import './App.css'

export default function App() {
  const [view, setView] = useState<View>('study')
  const [index, setIndex] = useState(0)

  return (
    <div className="app">
      <TopBar
        onShowMistakes={() => setView('mistakes')}
        onShowDictionary={() => setView('dictionary')}
        // The "Add word" modal arrives in step 3.
        onAddWord={() => console.log('Add word clicked')}
      />
      <main className="app-main">
        {view === 'study' ? (
          <>
            {/* key makes React create a fresh Card, so it starts un-flipped */}
            <Card key={sampleCards[index].id} card={sampleCards[index]} />
            {/* Temporary: replaced by Knew it / Didn't know in step 4. */}
            <button
              type="button"
              onClick={() => setIndex((i) => (i + 1) % sampleCards.length)}
            >
              Next card
            </button>
          </>
        ) : (
          <>
            <p className="placeholder">Current screen: {view}</p>
            <button type="button" onClick={() => setView('study')}>
              Back to study
            </button>
          </>
        )}
      </main>
    </div>
  )
}
