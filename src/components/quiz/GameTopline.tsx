import { ArrowLeftIcon, InfoIcon } from '../Icons'

interface GameToplineProps {
  current: number
  total: number
  onExit: () => void
  onShowRules: () => void
}

export function GameTopline({ current, total, onExit, onShowRules }: GameToplineProps) {
  return (
    <div className="game-topline">
      <button type="button" className="text-back" onClick={onExit} aria-label="Back to Play">
        <ArrowLeftIcon size={18} />
        <span className="text-back__label">Back to Play</span>
      </button>
      <span className="game-progress">
        Question {current} of {total}
      </span>
      <button
        type="button"
        className="icon-button icon-button--small"
        onClick={onShowRules}
        aria-label="Show game rules"
      >
        <InfoIcon size={22} />
      </button>
    </div>
  )
}
