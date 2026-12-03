import type { BadgeDefinition, GameResultSummary } from '../types'
import { BadgeTile } from './BadgeTile'
import { CheckIcon, FlameIcon } from './Icons'
import { Confetti } from './Confetti'
import { useCountUp } from '../lib/useCountUp'

interface QuizResultProps {
  title: string
  score: number
  total: number
  summary: GameResultSummary
  onRetry: () => void
  onHome: () => void
  extraStat?: string
}

function NewBadgeRow({ badge }: { badge: BadgeDefinition }) {
  return (
    <li className="result__badge">
      <BadgeTile badge={badge} earned size="sm" />
      <div>
        <strong>{badge.name}</strong>
        <span>New badge unlocked</span>
      </div>
    </li>
  )
}

export function QuizResult({ title, score, total, summary, onRetry, onHome, extraStat }: QuizResultProps) {
  const celebrated = summary.levelAfter > summary.levelBefore || summary.newBadges.length > 0
  const shownScore = useCountUp(score)
  const shownXp = useCountUp(summary.xpEarned)

  return (
    <div className="result" data-celebration={celebrated ? 'on' : undefined}>
      <Confetti active={celebrated} />
      <div className="result__hero">
        <h1 className="result__eyebrow">{title}</h1>
        <p className="result__score" aria-live="polite">
          {shownScore}
          <span>/{total}</span>
        </p>
        <div className="result__stats">
          {typeof summary.bestScore === 'number' && (
            <span className="status-pill">
              Best score: {summary.bestScore}/{total}
            </span>
          )}
          {extraStat && <span className="status-pill status-pill--primary">{extraStat}</span>}
        </div>
      </div>

      <div className="result__card">
        <div className="result__xp">
          <span>XP earned</span>
          <strong>+{shownXp}</strong>
        </div>
        <ul className="result__breakdown">
          {summary.breakdown.map((item, index) => (
            <li key={`${item.label}-${index}`}>
              <span>{item.label}</span>
              <span>+{item.amount}</span>
            </li>
          ))}
        </ul>
      </div>

      <div className="result__notices">
        {summary.streak.advanced && (
          <p className="result__streak">
            <FlameIcon size={18} /> Streak day {summary.streak.count} — keep it going.
          </p>
        )}

        {summary.levelAfter > summary.levelBefore && (
          <p className="result__levelup" data-celebration-hook="level-up">
            <CheckIcon size={18} /> Level up! You are now level {summary.levelAfter}.
          </p>
        )}
      </div>

      {summary.newBadges.length > 0 && (
        <div className="result__badges">
          <h2>New badges</h2>
          <ul>
            {summary.newBadges.map((badge) => (
              <NewBadgeRow key={badge.id} badge={badge} />
            ))}
          </ul>
        </div>
      )}

      <div className="result__actions">
        <button type="button" className="btn btn--primary btn--block" onClick={onRetry}>
          Play again
        </button>
        <button type="button" className="btn btn--secondary btn--block" onClick={onHome}>
          Back to home
        </button>
      </div>
    </div>
  )
}
