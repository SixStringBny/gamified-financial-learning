import { useNavigate } from 'react-router-dom'
import { BadgeTile } from '../components/BadgeTile'
import { GameOrb } from '../components/GameOrb'
import { StreakCard } from '../components/StreakCard'
import { BADGES } from '../data/content'
import { useApp } from '../state/AppContext'

export function HomePage() {
  const { account } = useApp()
  const navigate = useNavigate()
  if (!account) return null

  return (
    <div className="home">
      <section className="home__section" aria-labelledby="badges-heading">
        <h1 id="badges-heading" className="section-title">
          Badges
        </h1>
        <div className="badge-strip">
          <span className="badge-strip__accent" aria-hidden="true" />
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

      <section className="home__section" aria-labelledby="streak-heading">
        <h2 id="streak-heading" className="section-title">
          Streak
        </h2>
        <StreakCard count={account.progress.streak.count} />
      </section>

      <section className="home__section" aria-labelledby="games-heading">
        <h2 id="games-heading" className="section-title">
          Mini-Games
        </h2>
        <div className="game-orbs">
          <div className="game-orbs__top">
            <GameOrb game="generalKnowledge" onClick={() => navigate('/play/general-knowledge')} />
          </div>
          <div className="game-orbs__bottom">
            <GameOrb game="quickTimeChoice" onClick={() => navigate('/play/quick-time-choice')} />
            <GameOrb game="budget" onClick={() => navigate('/budget')} />
          </div>
        </div>
      </section>
    </div>
  )
}
