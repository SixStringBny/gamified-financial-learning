import type { StreakWeek } from '../lib/streak'
import { FlameIcon } from './Icons'

export function StreakStrip({ week }: { week: StreakWeek }) {
  return (
    <div className={`streak-strip streak-strip--${week.status}`}>
      <ol className="streak-strip__days">
        {week.days.map((day) => (
          <li
            key={day.key}
            className={`streak-strip__day${day.active ? ' is-played' : ''}${
              day.isToday ? ' is-today' : ''
            }`}
            aria-label={day.ariaLabel}
          >
            <span className="streak-strip__label" aria-hidden="true">
              {day.label}
            </span>
            <span className="streak-strip__dot" aria-hidden="true">
              {day.active && <FlameIcon size={16} />}
            </span>
            <span className="streak-strip__date" aria-hidden="true">
              {day.dateLabel}
            </span>
          </li>
        ))}
      </ol>
      <p className="streak-strip__message">{week.message}</p>
    </div>
  )
}
