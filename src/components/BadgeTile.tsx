import type { BadgeDefinition, BadgeIcon } from '../types'
import {
  CalendarIcon,
  CloudIcon,
  CubeIcon,
  DollarIcon,
  GaugeIcon,
  LockIcon
} from './Icons'
import { Coin } from './Coin'

function BadgeGlyph({ icon, size }: { icon: BadgeIcon; size: number }) {
  switch (icon) {
    case 'coin':
      return <Coin size={size} />
    case 'cube':
      return <CubeIcon size={size} strokeWidth={1.5} />
    case 'calendar':
      return <CalendarIcon size={size} strokeWidth={1.5} />
    case 'cloud':
      return <CloudIcon size={size} strokeWidth={1.5} />
    case 'gauge':
      return <GaugeIcon size={size} strokeWidth={1.5} />
    case 'dollar':
      return <DollarIcon size={size} strokeWidth={1.5} />
  }
}

interface BadgeTileProps {
  badge: BadgeDefinition
  earned: boolean
  size?: 'sm' | 'md' | 'lg'
  onClick?: () => void
}

export function BadgeTile({ badge, earned, size = 'md', onClick }: BadgeTileProps) {
  const glyphSize = size === 'lg' ? 120 : size === 'sm' ? 38 : 48
  const className = `badge-tile badge-tile--${size} ${earned ? 'is-earned' : 'is-locked'}`
  const content = (
    <>
      <span className="badge-tile__glyph" aria-hidden="true">
        <BadgeGlyph icon={badge.icon} size={glyphSize} />
      </span>
      {!earned && (
        <span className="badge-tile__lock" aria-hidden="true">
          <LockIcon size={size === 'lg' ? 22 : 14} strokeWidth={2.2} />
        </span>
      )}
    </>
  )

  if (onClick) {
    return (
      <button
        type="button"
        className={className}
        onClick={onClick}
        aria-label={`${badge.name}${earned ? ', earned' : ', locked'}`}
      >
        {content}
      </button>
    )
  }

  return <div className={className}>{content}</div>
}
