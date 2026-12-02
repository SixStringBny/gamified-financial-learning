import type { BadgeDefinition, BudgetResultSummary } from '../types'
import { BadgeTile } from './BadgeTile'

interface BudgetResultProps {
  levelTitle: string
  summary: BudgetResultSummary
  onMap: () => void
  onReplay: () => void
  onNext?: () => void
  nextLevelLabel?: string
}

function BadgeRow({ badge }: { badge: BadgeDefinition }) {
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

export function BudgetResult({ levelTitle, summary, onMap, onReplay, onNext, nextLevelLabel }: BudgetResultProps) {
  return (
    <div className="result">
      <p className="result__eyebrow">{levelTitle}</p>
      <p className="result__score result__score--text" aria-live="polite">
        Level cleared!
      </p>
      <p className="result__best">{summary.message}</p>

      <div className="result__card">
        <div className="result__xp">
          <span>XP earned</span>
          <strong>+{summary.xpEarned}</strong>
        </div>
        {summary.breakdown.length > 0 ? (
          <ul className="result__breakdown">
            {summary.breakdown.map((item, index) => (
              <li key={`${item.label}-${index}`}>
                <span>{item.label}</span>
                <span>+{item.amount}</span>
              </li>
            ))}
          </ul>
        ) : (
          <p className="result__replay-note">Replays do not award extra XP.</p>
        )}
      </div>

      {summary.levelAfter > summary.levelBefore && (
        <p className="result__levelup">Level up! You are now level {summary.levelAfter}.</p>
      )}

      {summary.newBadges.length > 0 && (
        <div className="result__badges">
          <h2>New badges</h2>
          <ul>
            {summary.newBadges.map((badge) => (
              <BadgeRow key={badge.id} badge={badge} />
            ))}
          </ul>
        </div>
      )}

      <div className="result__actions">
        {onNext && nextLevelLabel && (
          <button type="button" className="btn btn--gold btn--block" onClick={onNext}>
            Next: {nextLevelLabel}
          </button>
        )}
        <button type="button" className="btn btn--ghost btn--block" onClick={onMap}>
          Back to budget map
        </button>
        <button type="button" className="btn btn--ghost btn--block" onClick={onReplay}>
          Replay this level
        </button>
      </div>
    </div>
  )
}
