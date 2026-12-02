import { useMemo, useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { BudgetResult } from '../components/BudgetResult'
import { GameIntro } from '../components/GameIntro'
import { InfoIcon } from '../components/Icons'
import { BUDGET_LEVELS, BUDGET_LEVEL_BY_ID } from '../data/content'
import { formatRand } from '../lib/format'
import { validateBudget } from '../lib/progress'
import { playSound, vibrate } from '../lib/sound'
import { useApp } from '../state/AppContext'
import type { BudgetLevel, BudgetResultSummary } from '../types'

const STEP = 50

function initialAllocations(level: BudgetLevel): Record<string, number> {
  const values: Record<string, number> = {}
  level.flexible.forEach((category) => {
    values[category.key] = category.minimum
  })
  values[level.savingsKey] = level.savingsTarget
  return values
}

export function BudgetLevelPage() {
  const { levelId } = useParams()
  const level = levelId ? BUDGET_LEVEL_BY_ID.get(Number(levelId)) : undefined

  if (!level) {
    return (
      <div className="page page--narrow">
        <h1 className="page-title">Level not found</h1>
        <Link className="btn btn--primary" to="/budget">
          Back to budget map
        </Link>
      </div>
    )
  }

  return <BudgetLevelContent key={level.id} level={level} />
}

function BudgetLevelContent({ level }: { level: BudgetLevel }) {
  const { account, markIntroSeen, recordBudget } = useApp()
  const navigate = useNavigate()
  const [allocations, setAllocations] = useState<Record<string, number>>(() => initialAllocations(level))
  const [error, setError] = useState<string | null>(null)
  const [summary, setSummary] = useState<BudgetResultSummary | null>(null)
  const [showIntro, setShowIntro] = useState(() => !account?.progress.seenIntros.budget)

  const fixedTotal = useMemo(() => level.fixed.reduce((sum, item) => sum + item.amount, 0), [level])
  const available = level.income - fixedTotal
  const assigned = Object.values(allocations).reduce((sum, value) => sum + value, 0)
  const left = available - assigned
  const savings = allocations[level.savingsKey] ?? 0

  if (!account) return null

  const isCleared = account.progress.budget.cleared.includes(level.id)
  const isLocked = level.id > account.progress.budget.currentLevel && !isCleared

  if (isLocked) {
    return (
      <div className="page page--narrow budget-locked">
        <h1 className="page-title">Level locked</h1>
        <p>Clear level {level.id - 1} first to unlock {level.title}.</p>
        <Link className="btn btn--primary" to="/budget">
          Back to budget map
        </Link>
      </div>
    )
  }

  function change(key: string, delta: number) {
    setError(null)
    setAllocations((previous) => {
      const current = previous[key] ?? 0
      const currentLeft = available - Object.values(previous).reduce((sum, value) => sum + value, 0)
      if (delta > 0 && currentLeft < delta) return previous
      const desired = Math.max(0, current + delta)
      return { ...previous, [key]: desired }
    })
    playSound('tap')
  }

  function fill(key: string) {
    setError(null)
    setAllocations((previous) => {
      const currentLeft = available - Object.values(previous).reduce((sum, value) => sum + value, 0)
      if (currentLeft <= 0) return previous
      return { ...previous, [key]: (previous[key] ?? 0) + currentLeft }
    })
    playSound('tap')
  }

  function save() {
    const validation = validateBudget(
      level.id,
      { levelId: level.id, allocated: allocations, remaining: left },
      BUDGET_LEVELS
    )
    if (validation) {
      setError(validation)
      playSound('wrong')
      vibrate(16)
      return
    }
    const result = recordBudget(level.id)
    if (!result) return
    setSummary(result)
    playSound(result.newBadges.length > 0 ? 'badge' : 'level')
    vibrate(18)
  }

  function replay() {
    setAllocations(initialAllocations(level))
    setError(null)
    setSummary(null)
  }

  function dismissIntro() {
    markIntroSeen('budget')
    setShowIntro(false)
  }

  if (summary) {
    const nextDefinition = summary.nextLevel ? BUDGET_LEVEL_BY_ID.get(summary.nextLevel) : undefined
    const showNext = summary.nextLevel === level.id + 1 && nextDefinition
    return (
      <div className="game-page budget-level-page">
        <BudgetResult
          levelTitle={`Level ${level.id} \u00b7 ${level.title}`}
          summary={summary}
          onMap={() => navigate('/budget')}
          onReplay={replay}
          onNext={showNext ? () => navigate(`/budget/${summary.nextLevel}`) : undefined}
          nextLevelLabel={showNext && nextDefinition ? `Level ${nextDefinition.id}` : undefined}
        />
      </div>
    )
  }

  return (
    <div className="budget-level-page">
      <div className="game-topline">
        <button type="button" className="text-back" onClick={() => navigate('/budget')}>
          &larr; Budget map
        </button>
        <button
          type="button"
          className="icon-button icon-button--small"
          onClick={() => setShowIntro(true)}
          aria-label="Show budget rules"
        >
          <InfoIcon size={22} />
        </button>
      </div>

      <header className="budget-level__head">
        <p className="budget-level__eyebrow">Level {level.id}</p>
        <h1 className="budget-level__title">{level.title}</h1>
        <p className="budget-level__blurb">{level.blurb}</p>
      </header>

      <section className="budget-income-card">
        <div>
          <span>Monthly income</span>
          <strong>{formatRand(level.income)}</strong>
        </div>
        <div>
          <span>After fixed bills</span>
          <strong>{formatRand(available)}</strong>
        </div>
      </section>

      <section className="budget-fixed" aria-label="Fixed bills">
        {level.fixed.map((item) => (
          <div key={item.label} className="budget-fixed__row">
            <span>{item.label}</span>
            <span>&minus;{formatRand(item.amount)}</span>
          </div>
        ))}
      </section>

      <div className="budget-remaining-strip">
        <span>Left to assign</span>
        <strong className={left === 0 ? 'is-zero' : ''}>{formatRand(left)}</strong>
      </div>

      <section className="budget-rows" aria-label="Budget categories">
        {level.flexible.map((category) => {
          const value = allocations[category.key] ?? 0
          return (
            <div key={category.key} className="budget-row">
              <div className="budget-row__meta">
                <span className="budget-row__name">{category.name}</span>
                <span className="budget-row__min">Min {formatRand(category.minimum)}</span>
              </div>
              <div className="budget-row__controls">
                <button
                  type="button"
                  className="stepper"
                  onClick={() => change(category.key, -STEP)}
                  disabled={value <= 0}
                  aria-label={`Decrease ${category.name}`}
                >
                  &minus;
                </button>
                <span className="budget-row__value">{formatRand(value)}</span>
                <button
                  type="button"
                  className="stepper"
                  onClick={() => change(category.key, STEP)}
                  disabled={left < STEP}
                  aria-label={`Increase ${category.name}`}
                >
                  +
                </button>
                <button
                  type="button"
                  className="budget-row__fill"
                  onClick={() => fill(category.key)}
                  disabled={left <= 0}
                  aria-label={`Assign all remaining money to ${category.name}`}
                >
                  Fill
                </button>
              </div>
            </div>
          )
        })}

        <div className="budget-row budget-row--savings">
          <div className="budget-row__meta">
            <span className="budget-row__name">Savings</span>
            <span className="budget-row__min">Target {formatRand(level.savingsTarget)}</span>
          </div>
          <div className="budget-row__controls">
            <button
              type="button"
              className="stepper"
              onClick={() => change(level.savingsKey, -STEP)}
              disabled={savings <= 0}
              aria-label="Decrease Savings"
            >
              &minus;
            </button>
            <span className="budget-row__value">{formatRand(savings)}</span>
            <button
              type="button"
              className="stepper"
              onClick={() => change(level.savingsKey, STEP)}
              disabled={left < STEP}
              aria-label="Increase Savings"
            >
              +
            </button>
            <button
              type="button"
              className="budget-row__fill"
              onClick={() => fill(level.savingsKey)}
              disabled={left <= 0}
              aria-label="Assign all remaining money to Savings"
            >
              Fill
            </button>
          </div>
        </div>
      </section>

      {error && (
        <p className="form-error" role="alert">
          {error}
        </p>
      )}

      <p className="budget-level__hint">{level.hint}</p>

      <button type="button" className="btn btn--gold btn--block budget-save" onClick={save}>
        Save R100
      </button>

      {showIntro && <GameIntro game="budget" onDismiss={dismissIntro} />}
    </div>
  )
}
