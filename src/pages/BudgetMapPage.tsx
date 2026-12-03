import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { GameTransition } from '../components/GameTransition'
import { CheckIcon, ChevronRightIcon, LockIcon, StarIcon } from '../components/Icons'
import { Toast } from '../components/Toast'
import { BUDGET_LEVELS } from '../data/content'
import { formatRand } from '../lib/format'
import { useApp } from '../state/AppContext'

export function BudgetMapPage() {
  const { account } = useApp()
  const navigate = useNavigate()
  const [toast, setToast] = useState<string | null>(null)
  if (!account) return null

  const { currentLevel, cleared } = account.progress.budget
  const currentDefinition = BUDGET_LEVELS.find((level) => level.id === currentLevel)
  const allCleared = cleared.length >= BUDGET_LEVELS.length
  const progress = Math.round((cleared.length / BUDGET_LEVELS.length) * 100)

  function openLevel(id: number, locked: boolean) {
    if (locked) {
      setToast(`Clear level ${id - 1} first to unlock level ${id}.`)
      return
    }
    navigate(`/budget/${id}`)
  }

  return (
    <GameTransition>
      <div className="budget-map-page">
        <header className="budget-map__summary">
          <p className="budget-map__eyebrow">Budget Testing</p>
          <h1 className="budget-map__current">
            {allCleared
              ? 'All six levels cleared'
              : `Level ${currentLevel}${currentDefinition ? ` \u00b7 ${currentDefinition.title}` : ''}`}
          </h1>
          <p className="budget-map__hint">
            Each level is a month. Cover every minimum, give every rand a job and protect at least
            R100 of savings.
          </p>
          <div className="budget-map__progress">
            <div
              className="budget-progress"
              role="progressbar"
              aria-label={`${cleared.length} of ${BUDGET_LEVELS.length} levels cleared`}
              aria-valuemin={0}
              aria-valuemax={BUDGET_LEVELS.length}
              aria-valuenow={cleared.length}
            >
              <span className="budget-progress__fill" style={{ width: `${progress}%` }} />
            </div>
            <span className="budget-map__progress-label">
              {cleared.length} of {BUDGET_LEVELS.length} levels cleared
            </span>
          </div>
        </header>

        <div className="budget-map">
          <ol className="budget-trail">
            {BUDGET_LEVELS.map((level) => {
              const isCleared = cleared.includes(level.id)
              const isCurrent = level.id === currentLevel && !isCleared
              const locked = !isCleared && !isCurrent
              const status = isCleared ? 'Cleared' : isCurrent ? 'Current' : 'Locked'
              const statusClass = isCleared
                ? 'status-pill status-pill--mint'
                : isCurrent
                  ? 'status-pill status-pill--amber'
                  : 'status-pill'
              return (
                <li key={level.id} className="budget-trail__item">
                  <button
                    type="button"
                    className={[
                      'budget-node',
                      isCleared ? 'is-cleared' : '',
                      isCurrent ? 'is-current' : '',
                      locked ? 'is-locked' : ''
                    ]
                      .filter(Boolean)
                      .join(' ')}
                    onClick={() => openLevel(level.id, locked)}
                    aria-label={`Level ${level.id}, ${level.title}, ${status.toLowerCase()}`}
                    aria-current={isCurrent ? 'step' : undefined}
                  >
                    <span className="budget-node__marker" aria-hidden="true">
                      {isCleared ? (
                        <CheckIcon size={20} strokeWidth={2.6} />
                      ) : locked ? (
                        <LockIcon size={18} strokeWidth={2.2} />
                      ) : (
                        <StarIcon size={20} strokeWidth={2.2} />
                      )}
                    </span>
                    <span className="budget-node__body">
                      <span className="budget-node__title">
                        Level {level.id} · {level.title}
                      </span>
                      <span className="budget-node__meta">
                        {isCleared
                          ? `Cleared · income ${formatRand(level.income)}`
                          : isCurrent
                            ? `Continue · income ${formatRand(level.income)}`
                            : `Clear level ${level.id - 1} to unlock`}
                      </span>
                    </span>
                    <span className="budget-node__aside">
                      <span className={statusClass}>{status}</span>
                      <span className="budget-node__go" aria-hidden="true">
                        <ChevronRightIcon size={18} />
                      </span>
                    </span>
                  </button>
                </li>
              )
            })}
          </ol>
        </div>

        {toast && <Toast message={toast} onDone={() => setToast(null)} />}
      </div>
    </GameTransition>
  )
}
