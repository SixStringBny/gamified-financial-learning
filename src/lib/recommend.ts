import { BUDGET_LEVELS, GAME_LABELS } from '../data/content'
import type { Account, GameId } from '../types'

export interface NextAction {
  game: GameId
  path: string
  title: string
  eyebrow: string
  supporting: string
  meta: string
  /** 0–100, used for the hero progress indicator. */
  progress: number
  actionLabel: string
}

const GAME_PATHS: Record<GameId, string> = {
  generalKnowledge: '/play/general-knowledge',
  quickTimeChoice: '/play/quick-time-choice',
  budget: '/budget'
}

const QUIZ_SUPPORTING: Record<'generalKnowledge' | 'quickTimeChoice', string> = {
  generalKnowledge:
    'Ten questions on everyday money, with an explanation after every answer.',
  quickTimeChoice: 'Ten quick choices against a 15-second timer.'
}

function quizAction(account: Account, game: 'generalKnowledge' | 'quickTimeChoice'): NextAction {
  const stats = account.progress.stats[game]
  return {
    game,
    path: GAME_PATHS[game],
    title: GAME_LABELS[game],
    eyebrow: 'Next up',
    supporting: QUIZ_SUPPORTING[game],
    meta:
      stats.plays === 0
        ? 'Not played yet'
        : `${stats.plays} ${stats.plays === 1 ? 'play' : 'plays'} · best ${stats.bestScore}/10`,
    progress: Math.round((stats.bestScore / 10) * 100),
    actionLabel: `Play ${GAME_LABELS[game]}`
  }
}

/**
 * Pure presentation helper: chooses the most useful existing destination.
 * It never mutates the account and never predicts or awards XP.
 */
export function recommendNextAction(account: Account): NextAction {
  const { stats, budget } = account.progress

  if (stats.generalKnowledge.plays === 0) return quizAction(account, 'generalKnowledge')
  if (stats.quickTimeChoice.plays === 0) return quizAction(account, 'quickTimeChoice')

  const nextBudget = BUDGET_LEVELS.find((level) => !budget.cleared.includes(level.id))
  if (nextBudget) {
    return {
      game: 'budget',
      path: `/budget/${nextBudget.id}`,
      title: GAME_LABELS.budget,
      eyebrow: 'Next up',
      supporting: `Level ${nextBudget.id} · ${nextBudget.title}`,
      meta: `${budget.cleared.length} of ${BUDGET_LEVELS.length} levels cleared`,
      progress: Math.round((budget.cleared.length / BUDGET_LEVELS.length) * 100),
      actionLabel: `Continue level ${nextBudget.id}`
    }
  }

  // Everything is cleared: return the least-played game, with a stable tie-break.
  const playCounts: Record<GameId, number> = {
    generalKnowledge: stats.generalKnowledge.plays,
    quickTimeChoice: stats.quickTimeChoice.plays,
    budget: budget.cleared.length
  }
  const order: GameId[] = ['generalKnowledge', 'quickTimeChoice', 'budget']
  const game = order.reduce((best, candidate) =>
    playCounts[candidate] < playCounts[best] ? candidate : best
  )

  if (game === 'budget') {
    return {
      game: 'budget',
      path: GAME_PATHS.budget,
      title: GAME_LABELS.budget,
      eyebrow: 'Next up',
      supporting: 'All six levels cleared. Replay one to sharpen the habit.',
      meta: `${BUDGET_LEVELS.length} of ${BUDGET_LEVELS.length} levels cleared`,
      progress: 100,
      actionLabel: 'Open Budget Testing'
    }
  }

  return quizAction(account, game)
}
