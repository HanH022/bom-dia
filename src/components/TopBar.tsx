import './TopBar.css'

export type View = 'study' | 'mistakes' | 'dictionary'

type TopBarProps = {
  onShowMistakes: () => void
  onShowDictionary: () => void
  onAddWord: () => void
}

export default function TopBar({
  onShowMistakes,
  onShowDictionary,
  onAddWord,
}: TopBarProps) {
  return (
    <header className="top-bar">
      <button type="button" onClick={onShowMistakes}>
        Top mistakes
      </button>
      <button type="button" onClick={onShowDictionary}>
        Dictionary
      </button>
      <button type="button" onClick={onAddWord}>
        Add word
      </button>
    </header>
  )
}
