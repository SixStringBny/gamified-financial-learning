import { useId } from 'react'
import type { GameId } from '../types'
import { BookIcon, ChartIcon, ClockIcon } from './Icons'

const META: Record<GameId, { label: string; color: string }> = {
  generalKnowledge: { label: 'General Knowledge Test', color: 'var(--green)' },
  quickTimeChoice: { label: 'Quick Time Choice', color: 'var(--blue)' },
  budget: { label: 'Budget Testing', color: 'var(--game-purple)' }
}

function OrbGlyph({ game }: { game: GameId }) {
  if (game === 'generalKnowledge') {
    return <BookIcon size={58} x={81} y={101} strokeWidth={1.6} color="var(--ink)" />
  }
  if (game === 'quickTimeChoice') {
    return <ClockIcon size={58} x={81} y={101} strokeWidth={1.6} color="var(--ink)" />
  }
  return <ChartIcon size={58} x={81} y={101} strokeWidth={1.6} color="var(--ink)" />
}

interface GameOrbProps {
  game: GameId
  onClick: () => void
}

export function GameOrb({ game, onClick }: GameOrbProps) {
  const meta = META[game]
  const pathId = `orb-${useId().replace(/:/g, '')}`
  return (
    <button type="button" className={`game-orb game-orb--${game}`} onClick={onClick} aria-label={`Play ${meta.label}`}>
      <svg viewBox="0 0 220 220" role="presentation" focusable="false">
        <defs>
          <path id={pathId} d="M 24 126 A 86 86 0 0 1 196 126" fill="none" />
        </defs>
        <text className="game-orb__label" fill={meta.color}>
          <textPath href={`#${pathId}`} startOffset="50%" textAnchor="middle">
            {meta.label}
          </textPath>
        </text>
        <circle cx="110" cy="134" r="64" fill="rgba(29,29,29,0.12)" />
        <circle cx="110" cy="130" r="64" fill={meta.color} />
        <OrbGlyph game={game} />
      </svg>
    </button>
  )
}
