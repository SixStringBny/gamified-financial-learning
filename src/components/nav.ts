import type { ComponentType } from 'react'
import { HomeIcon, PlayIcon, SettingsIcon, WalletIcon } from './Icons'

export interface NavItem {
  to: string
  label: string
  Icon: ComponentType<{ size?: number }>
  end?: boolean
}

/** Shared destinations for the mobile tab bar and the desktop rail (D4). */
export const NAV_ITEMS: NavItem[] = [
  { to: '/', label: 'Home', Icon: HomeIcon, end: true },
  { to: '/play', label: 'Play', Icon: PlayIcon },
  { to: '/budget', label: 'Budget', Icon: WalletIcon },
  { to: '/settings', label: 'Settings', Icon: SettingsIcon }
]
