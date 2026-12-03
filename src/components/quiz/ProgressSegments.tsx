interface ProgressSegmentsProps {
  current: number
  total: number
}

export function ProgressSegments({ current, total }: ProgressSegmentsProps) {
  return (
    <div
      className="progress-segments"
      role="progressbar"
      aria-label={`Question ${current} of ${total}`}
      aria-valuemin={1}
      aria-valuemax={total}
      aria-valuenow={current}
    >
      {Array.from({ length: total }, (_, index) => {
        const step = index + 1
        const state = step < current ? 'is-complete' : step === current ? 'is-current' : 'is-remaining'
        return <span key={step} className={`progress-segments__segment ${state}`} aria-hidden="true" />
      })}
    </div>
  )
}
