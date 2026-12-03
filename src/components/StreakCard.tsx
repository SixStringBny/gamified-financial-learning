import type { ReactNode } from 'react'

function Medal({ value, active }: { value: ReactNode; active: boolean }) {
  return (
    <svg
      className={`medal ${active ? 'is-active' : ''}`}
      viewBox="0 0 80 104"
      role="img"
      aria-label={active ? `Current streak ${value}` : `Streak milestone ${value}`}
    >
      <path
        d="M25 52 16 94 39 81Z"
        fill={active ? 'var(--gold)' : '#ffcb45'}
        stroke="var(--ink-on-amber)"
        strokeWidth="3"
      />
      <path
        d="M55 52 64 94 41 81Z"
        fill={active ? 'var(--gold)' : '#ffcb45'}
        stroke="var(--ink-on-amber)"
        strokeWidth="3"
      />
      <circle
        cx="40"
        cy="36"
        r="25"
        fill={active ? 'var(--gold)' : '#ffcb45'}
        stroke="var(--ink-on-amber)"
        strokeWidth="3"
      />
      <text
        x="40"
        y="48"
        textAnchor="middle"
        fontFamily="'Inter Variable', 'Inter', system-ui, sans-serif"
        fontWeight="800"
        fontSize={active ? 30 : 26}
        fill="var(--ink-on-amber)"
      >
        {value}
      </text>
    </svg>
  )
}

export function StreakCard({ count }: { count: number }) {
  if (count <= 0) {
    return (
      <section className="streak-card streak-card--empty" aria-label="Streak">
        <p className="streak-card__empty-title">Start your streak</p>
        <p className="streak-card__empty-copy">Play a game today to light up day one.</p>
        <div className="streak-card__empty-medals" aria-hidden="true">
          <Medal value="1" active={false} />
          <Medal value="2" active={false} />
          <Medal value="3" active={false} />
        </div>
      </section>
    )
  }

  const previous = Math.max(1, count - 1)
  const next = count + 1
  return (
    <section className="streak-card" aria-label={`Current streak ${count} days`}>
      <div className="streak-card__line" aria-hidden="true" />
      <div className="streak-card__items">
        <div className="streak-card__item">
          <Medal value={count === 1 ? 'go' : previous} active={false} />
          <span className="streak-card__dot" />
        </div>
        <div className="streak-card__item streak-card__item--active">
          <Medal value={count} active />
          <span className="streak-card__dot streak-card__dot--active" />
        </div>
        <div className="streak-card__item">
          <Medal value={next} active={false} />
          <span className="streak-card__dot" />
        </div>
      </div>
    </section>
  )
}
