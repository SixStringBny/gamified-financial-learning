import { GameCard } from '../components/GameCard'
import { useApp } from '../state/AppContext'
import type { GameId } from '../types'

const GAMES: GameId[] = ['generalKnowledge', 'quickTimeChoice', 'budget']

export function PlayPage() {
  const { account } = useApp()
  if (!account) return null

  return (
    <div className="page play-page">
      <header className="play-page__header">
        <p className="play-page__eyebrow">Play</p>
        <h1 className="page-title">Choose a game</h1>
        <p className="play-page__intro">
          Short rounds, real money habits. Pick one and keep your streak moving.
        </p>
      </header>

      <h2 className="visually-hidden">All games</h2>
      <div className="game-grid">
        {GAMES.map((game) => (
          <GameCard key={game} game={game} account={account} />
        ))}
      </div>
    </div>
  )
}
