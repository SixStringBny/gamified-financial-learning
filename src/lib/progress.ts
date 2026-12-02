import { BADGES, LEVEL_BASE_XP, LEVEL_XP_STEP, XP_AWARDS } from '../data/content'
import type {
  Account,
  BadgeDefinition,
  BadgeId,
  BudgetLevel,
  BudgetResultSummary,
  GameId,
  GameResultSummary
} from '../types'

export const XP_STEP = LEVEL_XP_STEP
export const BASE_XP = LEVEL_BASE_XP

/** XP required to move from `level` to `level + 1`. */
export function xpToNextLevel(level: number): number {
  return BASE_XP + (level - 1) * XP_STEP
}

/** Total XP required to reach `level` from zero. */
export function cumulativeXpForLevel(level: number): number {
  let total = 0
  for (let current = 1; current < level; current += 1) {
    total += xpToNextLevel(current)
  }
  return total
}

export interface LevelProgress {
  level: number
  intoLevel: number
  needed: number
}

export function levelProgress(totalXp: number): LevelProgress {
  const xp = Math.max(0, Math.floor(totalXp))
  let level = 1
  let remaining = xp
  while (remaining >= xpToNextLevel(level)) {
    remaining -= xpToNextLevel(level)
    level += 1
  }
  return { level, intoLevel: remaining, needed: xpToNextLevel(level) }
}

export function dayKey(date: Date = new Date()): string {
  const year = date.getFullYear()
  const month = `${date.getMonth() + 1}`.padStart(2, '0')
  const day = `${date.getDate()}`.padStart(2, '0')
  return `${year}-${month}-${day}`
}

export function addDaysToKey(key: string, delta: number): string {
  const [year, month, day] = key.split('-').map(Number)
  const date = new Date(year, month - 1, day, 12, 0, 0, 0)
  date.setDate(date.getDate() + delta)
  return dayKey(date)
}

export interface StreakState {
  count: number
  lastPlayedDay: string | null
}

export interface StreakUpdate {
  count: number
  lastPlayedDay: string
  advanced: boolean
}

export function updateStreak(streak: StreakState, today: string = dayKey()): StreakUpdate {
  if (streak.lastPlayedDay === today) {
    return { count: Math.max(streak.count, 1), lastPlayedDay: today, advanced: false }
  }
  const yesterday = addDaysToKey(today, -1)
  const nextCount = streak.lastPlayedDay === yesterday ? Math.max(streak.count, 0) + 1 : 1
  return { count: nextCount, lastPlayedDay: today, advanced: true }
}

function unlock(
  account: Account,
  id: BadgeId,
  earnedAt: string,
  breakdown: { label: string; amount: number }[]
): BadgeDefinition | null {
  if (account.progress.badges[id]) return null
  account.progress.badges[id] = earnedAt
  const badge = BADGES.find((item) => item.id === id)
  if (!badge) return null
  account.progress.xp += XP_AWARDS.badge
  breakdown.push({ label: badge.name, amount: XP_AWARDS.badge })
  return badge
}

function evaluateBadges(
  account: Account,
  earnedAt: string,
  breakdown: { label: string; amount: number }[]
): BadgeDefinition[] {
  const unlocked: BadgeDefinition[] = []
  const { progress } = account
  const push = (id: BadgeId) => {
    const badge = unlock(account, id, earnedAt, breakdown)
    if (badge) unlocked.push(badge)
  }

  if (progress.firstGameBonus) push('getting-started')

  const playedAll =
    progress.stats.generalKnowledge.plays > 0 &&
    progress.stats.quickTimeChoice.plays > 0 &&
    progress.budget.cleared.length > 0
  if (playedAll) push('all-rounder')
  if (progress.streak.count >= 3) push('on-a-roll')
  if (progress.budget.cleared.includes(14)) push('rainy-day')
  if (progress.stats.quickTimeChoice.bestScore >= 8) push('quick-thinker')
  if (progress.budget.cleared.length >= 6) push('budget-boss')

  return unlocked
}

function applyStreakAndFirstGame(
  account: Account,
  today: string,
  breakdown: { label: string; amount: number }[]
): { count: number; advanced: boolean } {
  const streak = updateStreak(account.progress.streak, today)
  account.progress.streak = { count: streak.count, lastPlayedDay: streak.lastPlayedDay }
  if (streak.advanced) {
    account.progress.xp += XP_AWARDS.streak
    breakdown.push({ label: 'Daily streak', amount: XP_AWARDS.streak })
  }
  if (!account.progress.firstGameBonus) {
    account.progress.firstGameBonus = true
    account.progress.xp += XP_AWARDS.firstGame
    breakdown.push({ label: 'First game', amount: XP_AWARDS.firstGame })
  }
  return { count: streak.count, advanced: streak.advanced }
}

export interface QuizOutcome {
  correct: number
  total: number
  timeBonus?: number
}

/**
 * Records a completed quiz run and returns a new account plus a summary.
 * Pure: the passed account is cloned before mutation.
 */
export function completeQuiz(
  account: Account,
  game: 'generalKnowledge' | 'quickTimeChoice',
  outcome: QuizOutcome,
  today: string = dayKey(),
  earnedAt: string = new Date().toISOString()
): { account: Account; summary: GameResultSummary } {
  const next = structuredClone(account)
  const levelBefore = levelProgress(next.progress.xp).level
  const breakdown: { label: string; amount: number }[] = []

  const correct = Math.max(0, Math.min(outcome.correct, outcome.total))
  const correctXp = correct * XP_AWARDS.generalKnowledgeCorrect
  if (correctXp > 0) {
    next.progress.xp += correctXp
    breakdown.push({ label: `${correct} correct`, amount: correctXp })
  }

  if (game === 'quickTimeChoice' && outcome.timeBonus) {
    const bonus = Math.max(0, Math.round(outcome.timeBonus))
    if (bonus > 0) {
      next.progress.xp += bonus
      breakdown.push({ label: 'Speed bonus', amount: bonus })
    }
  }

  const completionXp =
    game === 'generalKnowledge' ? XP_AWARDS.generalKnowledgeComplete : XP_AWARDS.quickTimeChoiceComplete
  next.progress.xp += completionXp
  breakdown.push({ label: 'Run complete', amount: completionXp })

  const streak = applyStreakAndFirstGame(next, today, breakdown)

  let bestScore: number | undefined
  if (game === 'generalKnowledge') {
    const stats = next.progress.stats.generalKnowledge
    stats.plays += 1
    stats.bestScore = Math.max(stats.bestScore, correct)
    bestScore = stats.bestScore
  } else {
    const stats = next.progress.stats.quickTimeChoice
    stats.plays += 1
    stats.bestScore = Math.max(stats.bestScore, correct)
    bestScore = stats.bestScore
  }

  const newBadges = evaluateBadges(next, earnedAt, breakdown)
  const levelAfter = levelProgress(next.progress.xp).level

  return {
    account: next,
    summary: {
      xpEarned: breakdown.reduce((sum, item) => sum + item.amount, 0),
      breakdown,
      newBadges,
      streak,
      levelBefore,
      levelAfter,
      bestScore
    }
  }
}

export interface BudgetOutcome {
  levelId: number
  allocated: Record<string, number>
  remaining: number
}

export function validateBudget(levelId: number, outcome: BudgetOutcome, levels: BudgetLevel[]): string | null {
  const level = levels.find((item) => item.id === levelId)
  if (!level) return 'That level could not be found.'
  if (outcome.remaining !== 0) return `Assign every rand. ${outcome.remaining > 0 ? 'There is still money left over.' : 'You have overspent.'}`

  for (const category of level.flexible) {
    const value = outcome.allocated[category.key] ?? 0
    if (value < category.minimum) {
      return `${category.name} needs at least ${formatThousands(category.minimum)}.`
    }
  }
  const savings = outcome.allocated[level.savingsKey] ?? 0
  if (savings < level.savingsTarget) {
    return `Put at least ${formatThousands(level.savingsTarget)} into Savings.`
  }
  return null
}

function formatThousands(value: number): string {
  return `R${value.toLocaleString('en-ZA')}`
}

export function completeBudgetLevel(
  account: Account,
  levelId: number,
  today: string = dayKey(),
  earnedAt: string = new Date().toISOString()
): { account: Account; summary: BudgetResultSummary } {
  const next = structuredClone(account)
  const levelBefore = levelProgress(next.progress.xp).level
  const alreadyCleared = next.progress.budget.cleared.includes(levelId)
  const breakdown: { label: string; amount: number }[] = []

  if (!alreadyCleared) {
    const xp = levelId === 16 ? XP_AWARDS.budgetBoss : XP_AWARDS.budgetLevel
    next.progress.xp += xp
    breakdown.push({ label: levelId === 16 ? 'Boss level' : 'Budget level', amount: xp })
    next.progress.budget.cleared = [...next.progress.budget.cleared, levelId].sort((a, b) => a - b)
    next.progress.budget.currentLevel = Math.min(16, Math.max(next.progress.budget.currentLevel, levelId + 1))
  }

  applyStreakAndFirstGame(next, today, breakdown)
  const newBadges = evaluateBadges(next, earnedAt, breakdown)
  const levelAfter = levelProgress(next.progress.xp).level
  const nextLevel = [11, 12, 13, 14, 15, 16].find((id) => !next.progress.budget.cleared.includes(id)) ?? null

  return {
    account: next,
    summary: {
      success: true,
      message: alreadyCleared
        ? 'Budget replayed. No extra XP this time, but the habit still counts.'
        : 'Budget cleared. Every rand had a job.',
      xpEarned: breakdown.reduce((sum, item) => sum + item.amount, 0),
      breakdown,
      newBadges,
      levelBefore,
      levelAfter,
      nextLevel
    }
  }
}

export function resetProgress(account: Account): Account {
  const next = structuredClone(account)
  next.progress = {
    xp: 0,
    streak: { count: 0, lastPlayedDay: null },
    badges: {},
    stats: {
      generalKnowledge: { bestScore: 0, plays: 0 },
      quickTimeChoice: { bestScore: 0, plays: 0 }
    },
    budget: { currentLevel: 11, cleared: [] },
    seenIntros: {},
    firstGameBonus: false
  }
  return next
}

export function emptyProgress(): Account['progress'] {
  return {
    xp: 0,
    streak: { count: 0, lastPlayedDay: null },
    badges: {},
    stats: {
      generalKnowledge: { bestScore: 0, plays: 0 },
      quickTimeChoice: { bestScore: 0, plays: 0 }
    },
    budget: { currentLevel: 11, cleared: [] },
    seenIntros: {},
    firstGameBonus: false
  }
}

export function gameIntroductionKey(game: GameId): GameId {
  return game
}
