import type { BadgeDefinition, GameResultSummary } from '../types'
import { BadgeTile } from './BadgeTile'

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
  return (
    <div className="result">
      <p className="result__eyebrow">{title}</p>
      <p className="result__score" aria-live="polite">
        {score}
        <span>/{total}</span>
      </p>
      {typeof summary.bestScore === 'number' && (
        <p className="result__best">Best score: {summary.bestScore}/{total}</p>
      )}
      {extraStat && <p className="result__best">{extraStat}</p>}

      <div className="result__card">
        <div className="result__xp">
          <span>XP earned</span>
          <strong>+{summary.xpEarned}</strong>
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

      {summary.streak.advanced && (
        <p className="result__streak">Streak day {summary.streak.count} — keep it going.</p>
      )}

      {summary.levelAfter > summary.levelBefore && (
        <p className="result__levelup">Level up! You are now level {summary.levelAfter}.</p>
      )}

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
        <button type="button" className="btn btn--gold btn--block" onClick={onRetry}>
          Play again
        </button>
        <button type="button" className="btn btn--ghost btn--block" onClick={onHome}>
          Back to home
        </button>
      </div>
    </div>
  )
}
