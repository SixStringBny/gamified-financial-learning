import { CheckIcon, CloseIcon } from '../Icons'

type OptionState = 'default' | 'correct' | 'wrong'

interface OptionButtonProps {
  index: number
  label: string
  state?: OptionState
  selected?: boolean
  disabled?: boolean
  onClick: () => void
}

const KEYCAPS = ['A', 'B', 'C', 'D', 'E', 'F']

export function OptionButton({
  index,
  label,
  state = 'default',
  selected = false,
  disabled = false,
  onClick
}: OptionButtonProps) {
  const classes = ['option']
  if (state === 'correct') classes.push('is-correct')
  if (state === 'wrong') classes.push('is-wrong')
  if (selected) classes.push('is-selected')

  return (
    <button
      type="button"
      className={classes.join(' ')}
      onClick={onClick}
      disabled={disabled}
      aria-pressed={selected}
    >
      <span className="option__keycap" aria-hidden="true">
        {KEYCAPS[index] ?? index + 1}
      </span>
      <span className="option__text">{label}</span>
      {state === 'correct' && (
        <span className="option__mark">
          <CheckIcon size={18} /> Correct
        </span>
      )}
      {state === 'wrong' && (
        <span className="option__mark option__mark--wrong">
          <CloseIcon size={18} /> Not quite
        </span>
      )}
    </button>
  )
}
