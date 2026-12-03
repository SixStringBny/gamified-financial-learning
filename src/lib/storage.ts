import { DEMO_PASSWORD, DEMO_USERNAME } from '../data/content'
import type { Account, StoredData } from '../types'
import { createId, createSalt, hashPassword } from './crypto'
import { createDemoAccountBase, demoProfile, demoProgress } from './demo'
import { emptyProgress } from './progress'

const DATA_KEY = 'coinquest:v1:data'
const SESSION_KEY = 'coinquest:v1:session'
const PREFS_KEY = 'coinquest:v1:prefs'

export type ThemePreference = 'system' | 'light' | 'dark'

export interface Prefs {
  sound: boolean
  theme: ThemePreference
  reduceMotion: boolean
}

export const DEFAULT_PREFS: Prefs = {
  sound: true,
  theme: 'system',
  reduceMotion: false
}

function isThemePreference(value: unknown): value is ThemePreference {
  return value === 'system' || value === 'light' || value === 'dark'
}

export function normaliseUsername(username: string): string {
  return username.trim()
}

export function validateUsername(username: string): string | null {
  const value = normaliseUsername(username)
  if (value.length < 3) return 'Username must be at least 3 characters.'
  if (value.length > 20) return 'Username must be 20 characters or fewer.'
  if (!/^[a-zA-Z0-9_]+$/.test(value)) return 'Use letters, numbers or underscores only.'
  return null
}

export function validatePassword(password: string): string | null {
  if (password.length < 6) return 'Password must be at least 6 characters.'
  return null
}

function readJson<T>(key: string): T | null {
  try {
    const raw = localStorage.getItem(key)
    if (!raw) return null
    return JSON.parse(raw) as T
  } catch {
    return null
  }
}

function writeJson(key: string, value: unknown): void {
  try {
    localStorage.setItem(key, JSON.stringify(value))
  } catch {
    // Storage can fail in private mode; the app remains usable for this session.
  }
}

export function loadData(): StoredData {
  const data = readJson<StoredData>(DATA_KEY)
  if (data && data.version === 1 && Array.isArray(data.accounts)) {
    return data
  }
  return { version: 1, accounts: [] }
}

export function saveData(data: StoredData): void {
  writeJson(DATA_KEY, data)
}

export function loadSession(): string | null {
  try {
    return localStorage.getItem(SESSION_KEY)
  } catch {
    return null
  }
}

export function saveSession(accountId: string | null): void {
  try {
    if (accountId) localStorage.setItem(SESSION_KEY, accountId)
    else localStorage.removeItem(SESSION_KEY)
  } catch {
    // Ignore storage failures.
  }
}

export function loadPrefs(): Prefs {
  const stored = readJson<Partial<Prefs>>(PREFS_KEY) ?? {}
  return {
    sound: typeof stored.sound === 'boolean' ? stored.sound : DEFAULT_PREFS.sound,
    theme: isThemePreference(stored.theme) ? stored.theme : DEFAULT_PREFS.theme,
    reduceMotion:
      typeof stored.reduceMotion === 'boolean' ? stored.reduceMotion : DEFAULT_PREFS.reduceMotion
  }
}

export function savePrefs(prefs: Prefs): void {
  saveDataSafe(PREFS_KEY, prefs)
}

function saveDataSafe(key: string, value: unknown): void {
  writeJson(key, value)
}

export async function createAccount(
  username: string,
  password: string,
  options: { demo?: boolean } = {}
): Promise<Account> {
  const salt = createSalt()
  const hash = await hashPassword(password, salt)
  const display = normaliseUsername(username)

  if (options.demo) {
    const base = createDemoAccountBase()
    return { ...base, username: display || DEMO_USERNAME, usernameLower: (display || DEMO_USERNAME).toLowerCase(), salt, hash }
  }

  return {
    id: createId(),
    username: display,
    usernameLower: display.toLowerCase(),
    salt,
    hash,
    createdAt: new Date().toISOString(),
    profile: { available: true, location: '', status: '' },
    progress: emptyProgress()
  }
}

export async function createDemoAccount(): Promise<Account> {
  return createAccount(DEMO_USERNAME, DEMO_PASSWORD, { demo: true })
}

export function restoreDemoData(account: Account): Account {
  return {
    ...account,
    profile: demoProfile(),
    progress: demoProgress()
  }
}
