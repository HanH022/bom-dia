# Bom Dia 🇵🇹

Spaced-repetition flashcards for learning **European Portuguese (pt-PT)**.
Flip a sticky-note card, say whether you knew it, and the app schedules when you see it again.
Words you keep getting wrong are collected in a **Top mistakes** list you can drill on its own.

Everything runs in the browser and is saved in `localStorage`: no account, no backend.

<p align="center">
  <img src="docs/screenshots/01-study.png" alt="The study screen: a yellow card showing the word 'olá', with a hint" width="48%">
  <img src="docs/screenshots/02-answer.png" alt="The flipped card showing the meaning and an example sentence, with a note box" width="48%">
</p>

## Features

- **Flip cards** with the word on the front; the meaning and an example sentence on the back
- **Spaced repetition**: ✅ *Knew it* pushes a card further away (1 → 3 → 7 days, then doubling). ❌ *Didn't know* brings it back later in the same session
- **Top mistakes**: words you got wrong and haven't yet answered correctly 3 times in a row, worst first, with a **Study these** button
- **Hints** (`!` button): your own hint, or the first letter of the meaning
- **Notes** on every card, saved as you type
- **Dictionary** with accent-insensitive search (`pao` finds *pão*), edit and delete
- **114-word starter deck** of high-frequency European Portuguese, with notes on where it differs from Brazilian Portuguese (*autocarro*, *comboio*, *pequeno-almoço*, *tu* forms…)
- Works on phones, keyboard-accessible, respects "reduce motion"

<p align="center">
  <img src="docs/screenshots/03-mistakes.png" alt="The Top mistakes screen, sorted by how often each word was wrong" width="48%">
  <img src="docs/screenshots/04-dictionary.png" alt="The Dictionary screen with search" width="48%">
</p>

## How the scheduling works

| Answer | What happens |
| --- | --- |
| ✅ Knew it | `correctStreak + 1`; the interval grows **1 → 3 → 7 days**, then **×2** (14, 28, 56…); the card is next due that many days from today |
| ❌ Didn't know | `timesWrong + 1`, streak reset to 0, interval restarts, and the card returns a few cards later in the same session |

A card is **in Top mistakes** while `timesWrong > 0 && correctStreak < 3`. Three correct answers in a row take it out.
A study session contains the cards due today (`dueDate <= today`); new cards are due immediately.

## Getting started

You need [Node.js](https://nodejs.org/) 20 or newer.

```bash
git clone https://github.com/HanH022/bom-dia.git
cd bom-dia
npm install
npm run dev
```

Then open the address Vite prints (usually http://localhost:5173).

| Command | What it does |
| --- | --- |
| `npm run dev` | Start the dev server with hot reload |
| `npm test` | Run the unit tests once (`npm run test:watch` re-runs on save) |
| `npm run lint` | Lint with Oxlint |
| `npm run build` | Type-check and build to `dist/` |
| `npm run preview` | Serve the production build locally |

## Tech stack

React 19 · TypeScript · Vite · Vitest · Oxlint · plain CSS (one file per component). No runtime dependencies beyond React.

## Project structure

```
src/
  lib/            Pure logic, no React. Every file here has unit tests
    scheduler.ts    Intervals, due cards, Top mistakes, reset
    session.ts      The study queue (remove / requeue a card)
    search.ts       Accent- and case-insensitive search, sorting
    hint.ts         Which hint to show
    cards.ts        Creating, editing and merging cards
    storage.ts      localStorage load/save with validation
    date.ts         Local-time "today" and day arithmetic
  components/     React UI: TopBar, StudyScreen, Card, WordListScreen, WordModal, DictionaryTools
  data/           The starter deck
  types.ts        The Card type
  App.tsx         State and wiring
```

## Design decisions

- **Scheduling is a pure module.** `scheduler.ts` never reads the clock or mutates its input: `today` is passed in and each function returns a new card. That makes the rules trivial to test (dates included) and keeps React out of the logic.
- **The session is just a queue of ids.** "Knew it" removes the front card; "Didn't know" re-inserts it a few cards later (`session.ts`). *Study these* simply swaps in a different queue, so the same screen serves both modes.
- **One list component, two screens.** Dictionary and Top mistakes share `WordListScreen`; they differ only in which cards and order they pass in.
- **Dates are local, not UTC.** `todayISO()` uses the user's local date, so a review isn't due "tomorrow" because it is already midnight in UTC. `addDays` works in UTC internally so daylight-saving changes can't shift a due date.
- **Saved data is validated.** Anything read from `localStorage` is checked against the `Card` shape, so corrupted data can't crash the app.
- **Native `<dialog>`** for the add/edit modal: focus trapping, backdrop and Esc-to-close come from the browser.
- **Content guard.** A test fails if a Brazilian-only word (*ônibus*, *trem*, *celular*…) ends up in the starter deck.

## Deploying

The build uses relative paths, so it works from any folder.

- **Vercel / Netlify:** import the repo. Vite is detected automatically (build `npm run build`, output `dist`).
- **GitHub Pages:** in the repo go to *Settings → Pages → Source: GitHub Actions*, then run the **Deploy to GitHub Pages** workflow from the *Actions* tab. (Free accounts need a public repo for Pages. To deploy on every push to `main`, uncomment the `push` trigger in `.github/workflows/deploy.yml`.)

## Ideas for later

- pt-PT text-to-speech audio
- A stats page (streak, accuracy)
- Reverse cards (English → Portuguese)
- Typing mode with accent-tolerant checking
- A daily limit on new cards
