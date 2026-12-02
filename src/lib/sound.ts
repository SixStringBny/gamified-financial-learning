import { loadPrefs } from './storage'

type SoundKind = 'tap' | 'correct' | 'wrong' | 'level' | 'badge'

let context: AudioContext | null = null

function audioContext(): AudioContext | null {
  if (typeof window === 'undefined') return null
  if (!context) {
    const Ctor = window.AudioContext ?? (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext
    if (!Ctor) return null
    context = new Ctor()
  }
  return context
}

function tone(frequency: number, start: number, duration: number, volume = 0.04, type: OscillatorType = 'sine') {
  const ctx = audioContext()
  if (!ctx) return
  const oscillator = ctx.createOscillator()
  const gain = ctx.createGain()
  oscillator.type = type
  oscillator.frequency.setValueAtTime(frequency, ctx.currentTime + start)
  gain.gain.setValueAtTime(0, ctx.currentTime + start)
  gain.gain.linearRampToValueAtTime(volume, ctx.currentTime + start + 0.012)
  gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + start + duration)
  oscillator.connect(gain)
  gain.connect(ctx.destination)
  oscillator.start(ctx.currentTime + start)
  oscillator.stop(ctx.currentTime + start + duration + 0.02)
}

export function playSound(kind: SoundKind): void {
  if (!loadPrefs().sound) return
  try {
    const ctx = audioContext()
    if (ctx?.state === 'suspended') void ctx.resume()
    switch (kind) {
      case 'tap':
        tone(440, 0, 0.07, 0.025, 'triangle')
        break
      case 'correct':
        tone(660, 0, 0.1)
        tone(880, 0.08, 0.16)
        break
      case 'wrong':
        tone(220, 0, 0.12, 0.035, 'sawtooth')
        tone(165, 0.09, 0.16, 0.03, 'sawtooth')
        break
      case 'level':
        tone(523, 0, 0.1)
        tone(659, 0.09, 0.1)
        tone(784, 0.18, 0.2)
        break
      case 'badge':
        tone(784, 0, 0.1)
        tone(988, 0.09, 0.12)
        tone(1319, 0.2, 0.24)
        break
    }
  } catch {
    // Audio is an enhancement; never let it break an interaction.
  }
}

export function vibrate(duration = 12): void {
  try {
    navigator.vibrate?.(duration)
  } catch {
    // Unsupported platforms simply ignore this.
  }
}
