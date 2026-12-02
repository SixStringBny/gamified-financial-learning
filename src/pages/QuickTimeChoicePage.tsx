import { useEffect, useRef, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { GameIntro } from '../components/GameIntro'
import { GameTransition } from '../components/GameTransition'
import { InfoIcon } from '../components/Icons'
import { QuizResult } from '../components/QuizResult'
import { QUICK_TIME_CHOICE_QUESTIONS } from '../data/content'
import { sample } from '../lib/random'
import { playSound, vibrate } from '../lib/sound'
import { useApp } from '../state/AppContext'
import type { GameResultSummary, Question } from '../types'

const TOTAL = 10
const SECONDS = 15
const FEEDBACK_MS = 700

export function QuickTimeChoicePage() {
  const { account, markIntroSeen, recordQuiz } = useApp()
  const navigate = useNavigate()
  const [questions, setQuestions] = useState<Question[]>(() => sample(QUICK_TIME_CHOICE_QUESTIONS, TOTAL))
  const [index, setIndex] = useState(0)
  const [timeLeft, setTimeLeft] = useState(SECONDS)
  const [phase, setPhase] = useState<'question' | 'feedback'>('question')
  const [selected, setSelected] = useState<number | null>(null)
  const [timeBonus, setTimeBonus] = useState(0)
  const [summary, setSummary] = useState<GameResultSummary | null>(null)
  const [showIntro, setShowIntro] = useState(() => !account?.progress.seenIntros.quickTimeChoice)
  const resolvedRef = useRef(false)
  const scoreRef = useRef(0)
  const bonusRef = useRef(0)
  const finishedRef = useRef(false)
  const advanceTimer = useRef<number | null>(null)

  const current = questions[index]
  const isLast = index === questions.length - 1

  useEffect(() => {
    if (!account || showIntro || summary || phase !== 'question') return
    const timer = window.setInterval(() => {
      setTimeLeft((value) => Math.max(0, value - 1))
    }, 1000)
    return () => window.clearInterval(timer)
  }, [account, showIntro, summary, phase, index])

  useEffect(() => {
    if (timeLeft > 0 || phase !== 'question' || showIntro || summary) return
    if (resolvedRef.current) return
    resolve(null)
    // resolve is stable for this render and uses the current question.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [timeLeft, phase, showIntro, summary])

  useEffect(() => {
    return () => {
      if (advanceTimer.current) window.clearTimeout(advanceTimer.current)
    }
  }, [])

  if (!account) return null

  function finish(finalScore: number, finalBonus: number) {
    if (finishedRef.current) return
    finishedRef.current = true
    const result = recordQuiz('quickTimeChoice', {
      correct: finalScore,
      total: questions.length,
      timeBonus: finalBonus
    })
    setSummary(result)
  }

  function advance(finalScore: number, finalBonus: number) {
    if (isLast) {
      finish(finalScore, finalBonus)
      return
    }
    setIndex((value) => value + 1)
    setTimeLeft(SECONDS)
    setPhase('question')
    setSelected(null)
    resolvedRef.current = false
  }

  function resolve(optionIndex: number | null) {
    if (resolvedRef.current) return
    resolvedRef.current = true
    const correct = optionIndex !== null && optionIndex === current.correctIndex
    const bonus = correct ? Math.min(5, Math.floor(timeLeft / 3)) : 0
    const nextScore = correct ? scoreRef.current + 1 : scoreRef.current
    const nextBonus = bonusRef.current + bonus
    scoreRef.current = nextScore
    bonusRef.current = nextBonus
    if (correct) {
      setTimeBonus(nextBonus)
      playSound('correct')
      vibrate(10)
    } else {
      playSound('wrong')
      vibrate(18)
    }
    setSelected(optionIndex)
    setPhase('feedback')
    advanceTimer.current = window.setTimeout(() => advance(nextScore, nextBonus), FEEDBACK_MS)
  }

  function retry() {
    finishedRef.current = false
    resolvedRef.current = false
    scoreRef.current = 0
    bonusRef.current = 0
    setQuestions(sample(QUICK_TIME_CHOICE_QUESTIONS, TOTAL))
    setIndex(0)
    setTimeLeft(SECONDS)
    setPhase('question')
    setSelected(null)
    setTimeBonus(0)
    setSummary(null)
  }

  function dismissIntro() {
    markIntroSeen('quickTimeChoice')
    setShowIntro(false)
  }

  if (summary) {
    return (
      <GameTransition>
        <div className="game-page">
          <QuizResult
            title="Quick Time Choice complete"
            score={scoreRef.current}
            total={TOTAL}
            summary={summary}
            onRetry={retry}
            onHome={() => navigate('/')}
            extraStat={timeBonus > 0 ? `Speed bonus: +${timeBonus} XP` : undefined}
          />
        </div>
      </GameTransition>
    )
  }

  return (
    <GameTransition>
      <div className="game-page">
        <div className="game-topline">
          <span className="game-progress">
            Question {index + 1} of {questions.length}
          </span>
          <button
            type="button"
            className="icon-button icon-button--small"
            onClick={() => setShowIntro(true)}
            aria-label="Show game rules"
          >
            <InfoIcon size={22} />
          </button>
        </div>

        <section className="question-card question-card--green" aria-live="polite">
          <p>{current.prompt}</p>
        </section>

        <p className={`qtc-timer ${timeLeft <= 5 ? 'is-urgent' : ''}`} aria-live="off">
          {timeLeft}
          <span>s</span>
        </p>

        <div className="option-list option-list--compact">
          {current.options.map((option, optionIndex) => {
            const isCorrect = optionIndex === current.correctIndex
            const isChosen = selected === optionIndex
            const classes = ['option']
            if (phase === 'feedback' && isCorrect) classes.push('is-correct')
            if (phase === 'feedback' && isChosen && !isCorrect) classes.push('is-wrong')
            return (
              <button
                key={option}
                type="button"
                className={classes.join(' ')}
                onClick={() => resolve(optionIndex)}
                disabled={phase === 'feedback'}
              >
                {option}
              </button>
            )
          })}
        </div>

        {phase === 'feedback' && selected === null && (
          <p className="feedback__title feedback__title--timeout" role="status">
            Time&apos;s up
          </p>
        )}

        {showIntro && <GameIntro game="quickTimeChoice" onDismiss={dismissIntro} />}
      </div>
    </GameTransition>
  )
}
