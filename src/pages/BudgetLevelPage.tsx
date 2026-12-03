import { useMemo, useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { BudgetResult } from '../components/BudgetResult'
import { GameIntro } from '../components/GameIntro'
import { ArrowLeftIcon, InfoIcon, LockIcon } from '../components/Icons'
import { BUDGET_LEVELS, BUDGET_LEVEL_BY_ID } from '../data/content'
import { formatRand } from '../lib/format'
import { validateBudget } from '../lib/progress'
import { playSound, vibrate } from '../lib/sound'
import { useCountUp } from '../lib/useCountUp'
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
      <div className="page budget-empty">
        <div className="budget-empty__card">
          <h1 className="page-title">Level not found</h1>
          <p>That budget level does not exist. Head back to the map and pick a month.</p>
          <Link className="btn btn--primary" to="/budget">
            Back to budget map
          </Link>
        </div>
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
  const levelNumber = BUDGET_LEVELS.findIndex((item) => item.id === level.id) + 1
  const assignedPercent =
    available > 0 ? Math.min(100, Math.round((assigned / available) * 100)) : 0
  const shownIncome = useCountUp(level.income, 520)
  const shownAvailable = useCountUp(available, 520)

  if (!account) return null

  const isCleared = account.progress.budget.cleared.includes(level.id)
  const isLocked = level.id > account.progress.budget.currentLevel && !isCleared

  if (isLocked) {
    return (
      <div className="page budget-empty">
        <div className="budget-empty__card">
          <span className="budget-empty__icon" aria-hidden="true">
            <LockIcon size={28} />
          </span>
          <h1 className="page-title">Level locked</h1>
          <p>
            Clear level {level.id - 1} first to unlock {level.title}.
          </p>
          <Link className="btn btn--primary" to="/budget">
            Back to budget map
          </Link>
        </div>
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

  const remainingState = left < 0 ? 'is-overspent' : left === 0 ? 'is-zero' : 'is-positive'

  return (
    <div className="budget-level-page">
      <div className="game-topline">
        <button type="button" className="text-back" onClick={() => navigate('/budget')}>
          <ArrowLeftIcon size={18} />
          <span className="text-back__label">Budget map</span>
        </button>
        <span className="game-progress">
          Level {levelNumber} of {BUDGET_LEVELS.length}
        </span>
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

      <section className="budget-income-card" aria-label="Monthly income">
        <div className="budget-income-card__primary">
          <span>Monthly income</span>
          <strong>{formatRand(shownIncome)}</strong>
        </div>
        <div className="budget-income-card__secondary">
          <span>After fixed bills</span>
          <strong>{formatRand(shownAvailable)}</strong>
        </div>
      </section>

      <section className="budget-fixed" aria-labelledby="budget-fixed-title">
        <div className="budget-fixed__head">
          <h2 id="budget-fixed-title">Fixed bills</h2>
          <span>&minus;{formatRand(fixedTotal)}</span>
        </div>
        <ul className="budget-fixed__list">
          {level.fixed.map((item) => (
            <li key={item.label} className="budget-fixed__row">
              <span>{item.label}</span>
              <span>&minus;{formatRand(item.amount)}</span>
            </li>
          ))}
        </ul>
      </section>

      <div className={`budget-remaining-strip ${remainingState}`}>
        <div className="budget-remaining__row">
          <span className="budget-remaining__label">Left to assign</span>
          <strong>{formatRand(left)}</strong>
        </div>
        <div
          className="budget-progress budget-progress--remaining"
          role="progressbar"
          aria-label="Rand assigned from available income"
          aria-valuemin={0}
          aria-valuemax={available}
          aria-valuenow={Math.min(assigned, available)}
        >
          <span className="budget-progress__fill" style={{ width: `${assignedPercent}%` }} />
        </div>
        <p className="budget-remaining__caption">
          {left === 0
            ? 'Every rand has a job.'
            : left < 0
              ? `Over by ${formatRand(Math.abs(left))}.`
              : `${formatRand(assigned)} of ${formatRand(available)} assigned.`}
        </p>
      </div>

      <section className="budget-rows" aria-label="Budget categories">
        {level.flexible.map((category) => {
          const value = allocations[category.key] ?? 0
          return (
            <div key={category.key} className="budget-row">
              <div className="budget-row__meta">
                <span className="budget-row__label">
                  <span className="budget-row__name">{category.name}</span>
                  <span className="budget-row__min">Minimum {formatRand(category.minimum)}</span>
                </span>
                <span className="budget-row__value">{formatRand(value)}</span>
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
            <span className="budget-row__label">
              <span className="budget-row__name">Savings</span>
              <span className="budget-row__min">Target {formatRand(level.savingsTarget)}</span>
            </span>
            <span className="budget-row__value">{formatRand(savings)}</span>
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

      <div className="budget-level__feedback" role={error ? 'alert' : undefined}>
        {error && <p className="form-error">{error}</p>}
        <p className="budget-level__hint">{level.hint}</p>
      </div>

      <div className="budget-level__actions">
        <button type="button" className="btn btn--gold btn--block budget-save" onClick={save}>
          Save R100
        </button>
      </div>

      {showIntro && <GameIntro game="budget" onDismiss={dismissIntro} />}
    </div>
  )
}
