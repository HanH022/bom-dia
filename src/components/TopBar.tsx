import './TopBar.css'

export type View = 'study' | 'mistakes' | 'dictionary'

type TopBarProps = {
  /** The screen being shown, so its button can be highlighted. */
  view: View
  onShowMistakes: () => void
  onShowDictionary: () => void
  onAddWord: () => void
}

export default function TopBar({
  view,
  onShowMistakes,
  onShowDictionary,
  onAddWord,
}: TopBarProps) {
  return (
    <header className="top-bar">
      <nav className="top-bar-nav" aria-label="Main">
        <button
          type="button"
          className={view === 'mistakes' ? 'active' : ''}
          aria-current={view === 'mistakes' ? 'page' : undefined}
          onClick={onShowMistakes}
        >
          Top mistakes
        </button>
        <button
          type="button"
          className={view === 'dictionary' ? 'active' : ''}
          aria-current={view === 'dictionary' ? 'page' : undefined}
          onClick={onShowDictionary}
        >
          Dictionary
        </button>
        <button type="button" onClick={onAddWord}>
          Add word
        </button>
      </nav>
    </header>
  )
}
