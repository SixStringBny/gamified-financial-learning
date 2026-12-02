import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { GameTransition } from '../components/GameTransition'
import { CheckIcon, LockIcon, StarIcon } from '../components/Icons'
import { Toast } from '../components/Toast'
import { BUDGET_LEVELS } from '../data/content'
import { useApp } from '../state/AppContext'

const POSITIONS: Record<number, { x: number; y: number }> = {
  16: { x: 19, y: 14 },
  15: { x: 47, y: 28 },
  14: { x: 73, y: 45 },
  13: { x: 46, y: 60 },
  12: { x: 19, y: 73 },
  11: { x: 46, y: 88 }
}

const PATH =
  'M 46 88 C 22 84 12 79 19 73 S 41 65 46 60 S 71 51 73 45 S 55 33 47 28 S 23 20 19 14'

export function BudgetMapPage() {
  const { account } = useApp()
  const navigate = useNavigate()
  const [toast, setToast] = useState<string | null>(null)
  if (!account) return null

  const { currentLevel, cleared } = account.progress.budget
  const currentDefinition = BUDGET_LEVELS.find((level) => level.id === currentLevel)
  const allCleared = cleared.length >= 6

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
        <div className="budget-map__summary">
          <p className="budget-map__eyebrow">Budget Testing</p>
          <p className="budget-map__current">
            {allCleared
              ? 'All six levels cleared'
              : `Level ${currentLevel}${currentDefinition ? ` \u00b7 ${currentDefinition.title}` : ''}`}
          </p>
          <p className="budget-map__hint">Tap a level to play. Clear each one to unlock the next.</p>
        </div>

        <div className="budget-map">
          <span className="budget-map__blob" aria-hidden="true" />
          <svg className="budget-map__path" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
            <path d={PATH} fill="none" stroke="var(--ink)" strokeWidth="1.6" vectorEffect="non-scaling-stroke" strokeLinecap="round" />
          </svg>

          {BUDGET_LEVELS.map((level) => {
            const position = POSITIONS[level.id]
            const isCleared = cleared.includes(level.id)
            const isCurrent = level.id === currentLevel && !isCleared
            const locked = !isCleared && !isCurrent
            const className = [
              'budget-node',
              isCleared ? 'is-cleared' : '',
              isCurrent ? 'is-current' : '',
              locked ? 'is-locked' : ''
            ]
              .filter(Boolean)
              .join(' ')
            return (
              <button
                key={level.id}
                type="button"
                className={className}
                style={{ left: `${position.x}%`, top: `${position.y}%` }}
                onClick={() => openLevel(level.id, locked)}
                aria-label={`Level ${level.id}, ${level.title}${isCleared ? ', cleared' : locked ? ', locked' : ', current'}`}
              >
                <span className="budget-node__number">{level.id}</span>
                <span className="budget-node__status" aria-hidden="true">
                  {isCurrent && <StarIcon size={18} strokeWidth={2.2} />}
                  {isCleared && <CheckIcon size={16} strokeWidth={2.6} />}
                  {locked && <LockIcon size={14} strokeWidth={2.2} />}
                </span>
              </button>
            )
          })}
        </div>

        <div className="budget-map__legend">
          <span>
            <i className="legend-dot is-current" /> Current
          </span>
          <span>
            <i className="legend-dot is-cleared" /> Cleared
          </span>
          <span>
            <i className="legend-dot is-locked" /> Locked
          </span>
          <span className="budget-map__income">
            {cleared.length} of {BUDGET_LEVELS.length} levels cleared
          </span>
        </div>

        {toast && <Toast message={toast} onDone={() => setToast(null)} />}
      </div>
    </GameTransition>
  )
}
