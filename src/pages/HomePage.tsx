import { Link, useNavigate } from 'react-router-dom'
import { BadgeTile } from '../components/BadgeTile'
import { GameCard } from '../components/GameCard'
import { StreakStrip } from '../components/StreakStrip'
import { FlameIcon, UserIcon } from '../components/Icons'
import { BADGES } from '../data/content'
import { buildStreakWeek } from '../lib/streak'
import { recommendNextAction } from '../lib/recommend'
import { useApp } from '../state/AppContext'
import type { GameId } from '../types'

const ALL_GAMES: GameId[] = ['generalKnowledge', 'quickTimeChoice', 'budget']

export function HomePage() {
  const { account, level } = useApp()
  const navigate = useNavigate()
  if (!account) return null

  const action = recommendNextAction(account)
  const week = buildStreakWeek(account.progress.streak)
  const earnedCount = BADGES.filter((badge) => account.progress.badges[badge.id]).length
  const percent = Math.min(100, Math.round((level.intoLevel / level.needed) * 100))
  const previewGames = ALL_GAMES.filter((game) => game !== action.game).slice(0, 2)
  const subtitle = [account.profile.location, account.profile.status].filter(Boolean).join(' · ')

  return (
    <div className="home">
      <header className="home__greeting">
        <div className="home__identity">
          <p className="home__eyebrow">Welcome back</p>
          <h1 className="home__title">Hi, {account.username}</h1>
          <p className="home__subtitle">{subtitle || 'Ready for your next money move?'}</p>
          <span
            className={`status-pill ${account.profile.available ? 'status-pill--mint' : ''}`}
          >
            {account.profile.available ? 'Available' : 'Unavailable'}
          </span>
        </div>
        <div className="home__avatar" aria-hidden="true">
          <UserIcon size={34} />
          <span className="home__avatar-level">Lv {level.level}</span>
        </div>
      </header>

      <section className="hero-card" aria-labelledby="next-action-title">
        <p className="hero-card__eyebrow">{action.eyebrow}</p>
        <h2 className="hero-card__title" id="next-action-title">
          {action.title}
        </h2>
        <p className="hero-card__supporting">{action.supporting}</p>
        <div className="hero-card__meta">
          <span>{action.meta}</span>
          <span>{action.progress}%</span>
        </div>
        <div
          className="progress-track"
          role="progressbar"
          aria-label={`${action.title} progress`}
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={action.progress}
        >
          <span className="progress-track__fill" style={{ width: `${action.progress}%` }} />
        </div>
        <Link className="btn btn--primary hero-card__action" to={action.path}>
          {action.actionLabel}
        </Link>
      </section>

      <div className="xp-panel">
        <div className="xp-panel__meta">
          <span>
            Level {level.level} · {level.intoLevel}/{level.needed} XP
          </span>
          <span>{level.needed - level.intoLevel} XP to next level</span>
        </div>
        <div
          className="progress-track progress-track--thin"
          role="progressbar"
          aria-label={`${level.intoLevel} of ${level.needed} XP to level ${level.level + 1}`}
          aria-valuemin={0}
          aria-valuemax={level.needed}
          aria-valuenow={level.intoLevel}
        >
          <span className="progress-track__fill" style={{ width: `${percent}%` }} />
        </div>
      </div>

      <section className="home__section" aria-labelledby="streak-heading">
        <div className="home__section-head">
          <h2 className="home__section-title" id="streak-heading">
            <FlameIcon size={20} /> Streak
          </h2>
          <span className="status-pill">{week.total} days</span>
        </div>
        <StreakStrip week={week} />
      </section>

      <section className="home__section" aria-labelledby="badges-heading">
        <div className="home__section-head">
          <h2 className="home__section-title" id="badges-heading">
            Badges
          </h2>
          <span className="status-pill">
            {earnedCount} of {BADGES.length} earned
          </span>
        </div>
        <div className="badge-strip">
          <div className="badge-strip__scroll">
            {BADGES.map((badge) => (
              <BadgeTile
                key={badge.id}
                badge={badge}
                earned={Boolean(account.progress.badges[badge.id])}
                onClick={() => navigate(`/badges/${badge.id}`)}
              />
            ))}
          </div>
        </div>
      </section>

      <section className="home__section" aria-labelledby="games-heading">
        <div className="home__section-head">
          <h2 className="home__section-title" id="games-heading">
            Games
          </h2>
          <Link className="home__section-link" to="/play">
            All games
          </Link>
        </div>
        <div className="home__games">
          {previewGames.map((game) => (
            <GameCard key={game} game={game} account={account} compact />
          ))}
        </div>
      </section>
    </div>
  )
}
