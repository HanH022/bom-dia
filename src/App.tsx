import { useState } from 'react'
import TopBar, { type View } from './components/TopBar'
import './App.css'

export default function App() {
  const [view, setView] = useState<View>('study')

  return (
    <div className="app">
      <TopBar
        onShowMistakes={() => setView('mistakes')}
        onShowDictionary={() => setView('dictionary')}
        // The "Add word" modal arrives in step 3.
        onAddWord={() => console.log('Add word clicked')}
      />
      <main className="app-main">
        {/* Placeholder: each view gets a real component in later steps. */}
        <p className="placeholder">Current screen: {view}</p>
        {view !== 'study' && (
          <button type="button" onClick={() => setView('study')}>
            Back to study
          </button>
        )}
      </main>
    </div>
  )
}
