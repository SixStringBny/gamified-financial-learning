import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from 'react'
import type { ReactNode } from 'react'
import { DEMO_PASSWORD, DEMO_USERNAME } from '../data/content'
import {
  completeBudgetLevel,
  completeQuiz,
  levelProgress,
  resetProgress
} from '../lib/progress'
import { createSalt, hashPassword, verifyPassword } from '../lib/crypto'
import {
  createAccount,
  createDemoAccount,
  loadData,
  loadPrefs,
  loadSession,
  normaliseUsername,
  restoreDemoData,
  saveData,
  savePrefs,
  saveSession,
  validatePassword,
  validateUsername
} from '../lib/storage'
import type { Prefs, ThemePreference } from '../lib/storage'
import { applyPwaUpdate, registerPwa } from '../lib/pwa'
import type {
  Account,
  BudgetResultSummary,
  GameId,
  GameResultSummary,
  Profile,
  StoredData
} from '../types'

interface QuizOutcomeInput {
  correct: number
  total: number
  timeBonus?: number
}

interface AppContextValue {
  ready: boolean
  account: Account | null
  accounts: Account[]
  level: ReturnType<typeof levelProgress>
  prefs: Prefs
  needRefresh: boolean
  login: (username: string, password: string) => Promise<string | null>
  loginDemo: () => Promise<string | null>
  signup: (username: string, password: string) => Promise<string | null>
  logout: () => void
  updateProfile: (patch: Partial<Profile>) => void
  updateUsername: (username: string) => Promise<string | null>
  changePassword: (current: string, next: string) => Promise<string | null>
  markIntroSeen: (game: GameId) => void
  recordQuiz: (game: 'generalKnowledge' | 'quickTimeChoice', outcome: QuizOutcomeInput) => GameResultSummary | null
  recordBudget: (levelId: number) => BudgetResultSummary | null
  resetCurrentProgress: () => void
  restoreDemo: () => void
  deleteCurrentAccount: () => void
  setSound: (enabled: boolean) => void
  setTheme: (theme: ThemePreference) => void
  setReduceMotion: (enabled: boolean) => void
  refreshApp: () => void
}

const AppContext = createContext<AppContextValue | null>(null)

export function AppProvider({ children }: { children: ReactNode }) {
  const [ready, setReady] = useState(false)
  const [data, setData] = useState<StoredData>({ version: 1, accounts: [] })
  const [currentAccountId, setCurrentAccountId] = useState<string | null>(null)
  const [prefs, setPrefs] = useState<Prefs>(() => loadPrefs())
  const [needRefresh, setNeedRefresh] = useState(false)
  const initialised = useRef(false)

  useEffect(() => {
    if (initialised.current) return
    initialised.current = true

    async function init() {
      const stored = loadData()
      if (stored.accounts.length === 0) {
        const demo = await createDemoAccount()
        stored.accounts = [demo]
        saveData(stored)
      }
      const session = loadSession()
      const sessionAccount = stored.accounts.find((account) => account.id === session)
      setData(stored)
      setCurrentAccountId(sessionAccount?.id ?? null)
      setReady(true)
    }

    init().catch(() => setReady(true))
  }, [])

  useEffect(() => {
    if (!ready) return
    saveData(data)
  }, [data, ready])

  useEffect(() => {
    if (!ready) return
    savePrefs(prefs)
  }, [prefs, ready])

  useEffect(() => {
    registerPwa(() => setNeedRefresh(true))
  }, [])

  // Single place that applies appearance preferences to the document. CSS follows
  // data-theme="system" through prefers-color-scheme; JS only keeps theme-color in step.
  useEffect(() => {
    const root = document.documentElement
    root.dataset.theme = prefs.theme
    root.dataset.motion = prefs.reduceMotion ? 'reduce' : 'default'

    const media = window.matchMedia('(prefers-color-scheme: dark)')
    const meta = document.querySelector('meta[name="theme-color"]')
    const applyThemeColour = () => {
      const resolved =
        prefs.theme === 'system' ? (media.matches ? 'dark' : 'light') : prefs.theme
      meta?.setAttribute('content', resolved === 'dark' ? '#0f0c16' : '#f5f3fa')
    }

    applyThemeColour()
    if (prefs.theme === 'system') media.addEventListener('change', applyThemeColour)
    return () => media.removeEventListener('change', applyThemeColour)
  }, [prefs.theme, prefs.reduceMotion])

  const account = useMemo(
    () => data.accounts.find((item) => item.id === currentAccountId) ?? null,
    [data.accounts, currentAccountId]
  )

  const level = useMemo(() => levelProgress(account?.progress.xp ?? 0), [account?.progress.xp])

  const replaceAccount = useCallback((next: Account) => {
    setData((previous) => ({
      ...previous,
      accounts: previous.accounts.map((item) => (item.id === next.id ? next : item))
    }))
  }, [])

  const login = useCallback(
    async (username: string, password: string): Promise<string | null> => {
      const name = normaliseUsername(username).toLowerCase()
      if (!name) return 'Enter your username.'
      if (!password) return 'Enter your password.'
      const existing = data.accounts.find((item) => item.usernameLower === name)
      if (!existing) return 'Incorrect username or password.'
      const valid = await verifyPassword(password, existing.salt, existing.hash)
      if (!valid) return 'Incorrect username or password.'
      setCurrentAccountId(existing.id)
      saveSession(existing.id)
      return null
    },
    [data.accounts]
  )

  const signup = useCallback(
    async (username: string, password: string): Promise<string | null> => {
      const usernameError = validateUsername(username)
      if (usernameError) return usernameError
      const passwordError = validatePassword(password)
      if (passwordError) return passwordError
      const name = normaliseUsername(username).toLowerCase()
      if (data.accounts.some((item) => item.usernameLower === name)) {
        return 'That username is already taken.'
      }
      const created = await createAccount(username, password)
      setData((previous) => ({ ...previous, accounts: [...previous.accounts, created] }))
      setCurrentAccountId(created.id)
      saveSession(created.id)
      return null
    },
    [data.accounts]
  )

  const loginDemo = useCallback(async (): Promise<string | null> => {
    const existingDemo = data.accounts.find((item) => item.usernameLower === DEMO_USERNAME)
    if (!existingDemo) {
      const created = await createDemoAccount()
      setData((previous) => ({ ...previous, accounts: [...previous.accounts, created] }))
      setCurrentAccountId(created.id)
      saveSession(created.id)
      return null
    }
    return login(DEMO_USERNAME, DEMO_PASSWORD)
  }, [data.accounts, login])

  const logout = useCallback(() => {
    setCurrentAccountId(null)
    saveSession(null)
  }, [])

  const updateProfile = useCallback(
    (patch: Partial<Profile>) => {
      if (!account) return
      replaceAccount({ ...account, profile: { ...account.profile, ...patch } })
    },
    [account, replaceAccount]
  )

  const updateUsername = useCallback(
    async (username: string): Promise<string | null> => {
      if (!account) return 'You are not signed in.'
      const usernameError = validateUsername(username)
      if (usernameError) return usernameError
      const name = normaliseUsername(username)
      const lower = name.toLowerCase()
      if (data.accounts.some((item) => item.id !== account.id && item.usernameLower === lower)) {
        return 'That username is already taken.'
      }
      replaceAccount({ ...account, username: name, usernameLower: lower })
      return null
    },
    [account, data.accounts, replaceAccount]
  )

  const changePassword = useCallback(
    async (current: string, next: string): Promise<string | null> => {
      if (!account) return 'You are not signed in.'
      const passwordError = validatePassword(next)
      if (passwordError) return passwordError
      const valid = await verifyPassword(current, account.salt, account.hash)
      if (!valid) return 'Your current password is incorrect.'
      const salt = createSalt()
      const hash = await hashPassword(next, salt)
      replaceAccount({ ...account, salt, hash })
      return null
    },
    [account, replaceAccount]
  )

  const markIntroSeen = useCallback(
    (game: GameId) => {
      if (!account || account.progress.seenIntros[game]) return
      replaceAccount({
        ...account,
        progress: {
          ...account.progress,
          seenIntros: { ...account.progress.seenIntros, [game]: true }
        }
      })
    },
    [account, replaceAccount]
  )

  const recordQuiz = useCallback(
    (game: 'generalKnowledge' | 'quickTimeChoice', outcome: QuizOutcomeInput): GameResultSummary | null => {
      if (!account) return null
      const result = completeQuiz(account, game, outcome)
      replaceAccount(result.account)
      return result.summary
    },
    [account, replaceAccount]
  )

  const recordBudget = useCallback(
    (levelId: number): BudgetResultSummary | null => {
      if (!account) return null
      const result = completeBudgetLevel(account, levelId)
      replaceAccount(result.account)
      return result.summary
    },
    [account, replaceAccount]
  )

  const resetCurrentProgress = useCallback(() => {
    if (!account) return
    replaceAccount(resetProgress(account))
  }, [account, replaceAccount])

  const restoreDemo = useCallback(() => {
    if (!account) return
    replaceAccount(restoreDemoData(account))
  }, [account, replaceAccount])

  const deleteCurrentAccount = useCallback(() => {
    if (!account) return
    const remaining = data.accounts.filter((item) => item.id !== account.id)
    setData({ ...data, accounts: remaining })
    const nextSession = remaining[0]?.id ?? null
    setCurrentAccountId(nextSession)
    saveSession(nextSession)
  }, [account, data])

  const setSound = useCallback((enabled: boolean) => {
    setPrefs((previous) => ({ ...previous, sound: enabled }))
  }, [])

  const setTheme = useCallback((theme: ThemePreference) => {
    setPrefs((previous) => ({ ...previous, theme }))
  }, [])

  const setReduceMotion = useCallback((enabled: boolean) => {
    setPrefs((previous) => ({ ...previous, reduceMotion: enabled }))
  }, [])

  const refreshApp = useCallback(() => {
    applyPwaUpdate()
  }, [])

  const value = useMemo<AppContextValue>(
    () => ({
      ready,
      account,
      accounts: data.accounts,
      level,
      prefs,
      needRefresh,
      login,
      loginDemo,
      signup,
      logout,
      updateProfile,
      updateUsername,
      changePassword,
      markIntroSeen,
      recordQuiz,
      recordBudget,
      resetCurrentProgress,
      restoreDemo,
      deleteCurrentAccount,
      setSound,
      setTheme,
      setReduceMotion,
      refreshApp
    }),
    [
      ready,
      account,
      data.accounts,
      level,
      prefs,
      needRefresh,
      login,
      loginDemo,
      signup,
      logout,
      updateProfile,
      updateUsername,
      changePassword,
      markIntroSeen,
      recordQuiz,
      recordBudget,
      resetCurrentProgress,
      restoreDemo,
      deleteCurrentAccount,
      setSound,
      setTheme,
      setReduceMotion,
      refreshApp
    ]
  )

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>
}

export function useApp(): AppContextValue {
  const value = useContext(AppContext)
  if (!value) throw new Error('useApp must be used inside AppProvider')
  return value
}
