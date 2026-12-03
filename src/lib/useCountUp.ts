import { useEffect, useState } from 'react'

function reducedMotionActive(): boolean {
  if (typeof window === 'undefined') return false
  return (
    document.documentElement.dataset.motion === 'reduce' ||
    window.matchMedia('(prefers-reduced-motion: reduce)').matches
  )
}

/**
 * Animates a number from zero to its target once, using requestAnimationFrame.
 * The final render is always the exact target. Under reduced motion the value
 * jumps straight to the target, so no animation or layout shift remains.
 */
export function useCountUp(target: number, duration = 620): number {
  const [value, setValue] = useState(() => (reducedMotionActive() ? target : 0))

  useEffect(() => {
    if (reducedMotionActive()) {
      setValue(target)
      return
    }

    let frame = 0
    const started = performance.now()
    const tick = (now: number) => {
      const progress = Math.min(1, (now - started) / duration)
      const eased = 1 - Math.pow(1 - progress, 3)
      setValue(Math.round(target * eased))
      if (progress < 1) {
        frame = window.requestAnimationFrame(tick)
      } else {
        setValue(target)
      }
    }
    frame = window.requestAnimationFrame(tick)
    return () => window.cancelAnimationFrame(frame)
  }, [target, duration])

  return value
}
