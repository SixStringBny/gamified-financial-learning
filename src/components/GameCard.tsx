import { Link } from 'react-router-dom'
import { BUDGET_LEVELS, GAME_LABELS } from '../data/content'
import type { Account, GameId } from '../types'
import { ArrowRightIcon, BookIcon, ChartIcon, ClockIcon } from './Icons'

interface GameMeta {
  to: string
  description: string
  duration: string
  tone: 'mint' | 'blue' | 'violet'
  Icon: typeof BookIcon
}

const GAME_META: Record<GameId, GameMeta> = {
  generalKnowledge: {
    to: '/play/general-knowledge',
    description: 'Ten questions on everyday money, with an explanation after every answer.',
    duration: '≈5 min',
    tone: 'mint',
    Icon: BookIcon
  },
  quickTimeChoice: {
    to: '/play/quick-time-choice',
    description: 'Ten quick choices against a 15-second timer.',
    duration: '≈3 min',
    tone: 'blue',
    Icon: ClockIcon
  },
  budget: {
    to: '/budget',
    description: 'Give every rand a job across six months of budgets.',
    duration: '≈5 min per level',
    tone: 'violet',
    Icon: ChartIcon
  }
}

function statFor(game: GameId, account: Account): string {
  if (game === 'budget') {
    const { cleared, currentLevel } = account.progress.budget
    return `Level ${currentLevel} · ${cleared.length}/${BUDGET_LEVELS.length} cleared`
  }
  const stats = account.progress.stats[game]
  if (stats.plays === 0) return 'Not played yet'
  return `Best ${stats.bestScore}/10 · ${stats.plays} ${stats.plays === 1 ? 'play' : 'plays'}`
}

interface GameCardProps {
  game: GameId
  account: Account
  compact?: boolean
}

export function GameCard({ game, account, compact = false }: GameCardProps) {
  const meta = GAME_META[game]
  const title = GAME_LABELS[game]
  const stat = statFor(game, account)

  return (
    <Link
      to={meta.to}
      className={`game-card game-card--${meta.tone}${compact ? ' game-card--compact' : ''}`}
      aria-label={`${title}, ${stat}`}
    >
      <span className="game-card__icon" aria-hidden="true">
        <meta.Icon size={compact ? 24 : 30} />
      </span>
      <span className="game-card__body">
        <span className="game-card__title">{title}</span>
        {!compact && <span className="game-card__description">{meta.description}</span>}
        <span className="game-card__meta">
          {meta.duration} · {stat}
        </span>
      </span>
      <span className="game-card__arrow" aria-hidden="true">
        <ArrowRightIcon size={20} />
      </span>
    </Link>
  )
}
