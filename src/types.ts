export type GameId = 'generalKnowledge' | 'quickTimeChoice' | 'budget'

export type BadgeId =
  | 'getting-started'
  | 'all-rounder'
  | 'on-a-roll'
  | 'rainy-day'
  | 'quick-thinker'
  | 'budget-boss'

export type BadgeIcon = 'coin' | 'cube' | 'calendar' | 'cloud' | 'gauge' | 'dollar'

export interface BadgeDefinition {
  id: BadgeId
  name: string
  icon: BadgeIcon
  description: string
  hint: string
}

export interface Question {
  id: string
  prompt: string
  options: string[]
  correctIndex: number
  explanation: string
}

export interface BudgetFixedItem {
  label: string
  amount: number
}

export interface BudgetCategory {
  key: string
  name: string
  minimum: number
}

export interface BudgetLevel {
  id: number
  title: string
  blurb: string
  income: number
  fixed: BudgetFixedItem[]
  flexible: BudgetCategory[]
  savingsKey: string
  savingsTarget: number
  hint: string
}

export interface GameStats {
  generalKnowledge: { bestScore: number; plays: number }
  quickTimeChoice: { bestScore: number; plays: number }
}

export interface BudgetProgress {
  currentLevel: number
  cleared: number[]
}

export interface Profile {
  available: boolean
  location: string
  status: string
}

export interface Account {
  id: string
  username: string
  usernameLower: string
  salt: string
  hash: string
  createdAt: string
  profile: Profile
  progress: {
    xp: number
    streak: { count: number; lastPlayedDay: string | null }
    badges: Partial<Record<BadgeId, string>>
    stats: GameStats
    budget: BudgetProgress
    seenIntros: Partial<Record<GameId, boolean>>
    firstGameBonus: boolean
  }
}

export interface StoredData {
  version: 1
  accounts: Account[]
}

export interface GameResultSummary {
  xpEarned: number
  breakdown: { label: string; amount: number }[]
  newBadges: BadgeDefinition[]
  streak: { count: number; advanced: boolean }
  levelBefore: number
  levelAfter: number
  bestScore?: number
}

export interface BudgetResultSummary {
  success: boolean
  message: string
  xpEarned: number
  breakdown: { label: string; amount: number }[]
  newBadges: BadgeDefinition[]
  levelBefore: number
  levelAfter: number
  nextLevel: number | null
}
