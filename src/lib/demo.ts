import { DEMO_USERNAME } from '../data/content'
import type { Account, Profile } from '../types'
import { createId } from './crypto'
import { dayKey } from './progress'

export function demoProfile(): Profile {
  return {
    available: true,
    location: 'Cape Town',
    status: 'Saving for a car'
  }
}

export function demoProgress(): Account['progress'] {
  const today = new Date()
  const daysAgo = (days: number) => {
    const date = new Date(today)
    date.setDate(date.getDate() - days)
    return date.toISOString()
  }

  return {
    xp: 300,
    streak: { count: 3, lastPlayedDay: dayKey(today) },
    badges: {
      'getting-started': daysAgo(6),
      'all-rounder': daysAgo(5),
      'on-a-roll': daysAgo(3)
    },
    stats: {
      generalKnowledge: { bestScore: 7, plays: 3 },
      quickTimeChoice: { bestScore: 6, plays: 2 }
    },
    budget: { currentLevel: 13, cleared: [11, 12] },
    seenIntros: {},
    firstGameBonus: true
  }
}

export function createDemoAccountBase(): Omit<Account, 'salt' | 'hash'> {
  return {
    id: createId(),
    username: DEMO_USERNAME,
    usernameLower: DEMO_USERNAME,
    createdAt: new Date().toISOString(),
    profile: demoProfile(),
    progress: demoProgress()
  }
}
