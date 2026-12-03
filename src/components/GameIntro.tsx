import { useEffect, useRef } from 'react'
import type { GameId } from '../types'
import { BookIcon, ChartIcon, ClockIcon, InfoIcon } from './Icons'

const RULES: Record<GameId, { title: string; bullets: string[] }> = {
  generalKnowledge: {
    title: 'How General Knowledge works',
    bullets: [
      'You get 10 questions, each with three possible answers.',
      'Answer at your own pace \u2014 there is no timer.',
      'After each answer you will see why the correct one is right.',
      'Skipping counts as incorrect, but there is no penalty beyond that.'
    ]
  },
  quickTimeChoice: {
    title: 'How Quick Time Choice works',
    bullets: [
      'You get 10 rapid-fire questions.',
      'Each question has a 15-second countdown.',
      'Correct answers earn XP, and answering early earns a small speed bonus.',
      'If time runs out, the question counts as incorrect and the game moves on.'
    ]
  },
  budget: {
    title: 'How Budget Testing works',
    bullets: [
      'Each level gives you a monthly income. Fixed bills come off first.',
      'Share what is left across the categories using the + and \u2212 buttons.',
      'Every rand must have a job, and at least R100 must go into Savings.',
      'Clear all six levels to become Budget Boss.'
    ]
  }
}

function RuleIcon({ game }: { game: GameId }) {
  if (game === 'generalKnowledge') return <BookIcon size={52} strokeWidth={1.5} />
  if (game === 'quickTimeChoice') return <ClockIcon size={52} strokeWidth={1.5} />
  return <ChartIcon size={52} strokeWidth={1.5} />
}

interface GameIntroProps {
  game: GameId
  onDismiss: () => void
}

export function GameIntro({ game, onDismiss }: GameIntroProps) {
  const rules = RULES[game]
  const ref = useRef<HTMLDialogElement>(null)

  useEffect(() => {
    const dialog = ref.current
    if (!dialog) return
    if (!dialog.open) dialog.showModal()
    return () => {
      if (dialog.open) dialog.close()
    }
  }, [])

  return (
    <dialog
      ref={ref}
      className={`game-intro game-intro--${game}`}
      aria-labelledby="intro-title"
      onCancel={(event) => {
        event.preventDefault()
        onDismiss()
      }}
    >
      <div className="game-intro__card">
        <span className="game-intro__icon" aria-hidden="true">
          <RuleIcon game={game} />
        </span>
        <h2 id="intro-title" className="game-intro__title">
          {rules.title}
        </h2>
        <ul className="game-intro__list">
          {rules.bullets.map((bullet) => (
            <li key={bullet}>{bullet}</li>
          ))}
        </ul>
        <button type="button" className="btn btn--primary btn--block" onClick={onDismiss}>
          Got it
        </button>
        <p className="game-intro__note">
          <InfoIcon size={16} /> You can reopen these rules with the info button in the game.
        </p>
      </div>
    </dialog>
  )
}
