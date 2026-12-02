import { useRef, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { GameIntro } from '../components/GameIntro'
import { GameTransition } from '../components/GameTransition'
import { InfoIcon, SkipIcon } from '../components/Icons'
import { QuizResult } from '../components/QuizResult'
import { GENERAL_KNOWLEDGE_QUESTIONS } from '../data/content'
import { sample } from '../lib/random'
import { playSound, vibrate } from '../lib/sound'
import { useApp } from '../state/AppContext'
import type { GameResultSummary, Question } from '../types'

const TOTAL = 10

export function GeneralKnowledgePage() {
  const { account, markIntroSeen, recordQuiz } = useApp()
  const navigate = useNavigate()
  const [questions, setQuestions] = useState<Question[]>(() => sample(GENERAL_KNOWLEDGE_QUESTIONS, TOTAL))
  const [index, setIndex] = useState(0)
  const [answered, setAnswered] = useState(false)
  const [selected, setSelected] = useState<number | null>(null)
  const [score, setScore] = useState(0)
  const [summary, setSummary] = useState<GameResultSummary | null>(null)
  const [showIntro, setShowIntro] = useState(() => !account?.progress.seenIntros.generalKnowledge)
  const finishedRef = useRef(false)

  const current = questions[index]
  const isLast = index === questions.length - 1
  const scoreRef = useRef(0)

  if (!account) return null

  function finish(finalScore: number) {
    if (finishedRef.current) return
    finishedRef.current = true
    const result = recordQuiz('generalKnowledge', { correct: finalScore, total: questions.length })
    setSummary(result)
  }

  function choose(optionIndex: number) {
    if (answered) return
    setAnswered(true)
    setSelected(optionIndex)
    const correct = optionIndex === current.correctIndex
    if (correct) {
      setScore((value) => value + 1)
      scoreRef.current += 1
      playSound('correct')
      vibrate(10)
    } else {
      playSound('wrong')
      vibrate(18)
    }
  }

  function next() {
    if (isLast) {
      finish(scoreRef.current)
      return
    }
    const nextIndex = index + 1
    setIndex(nextIndex)
    setAnswered(false)
    setSelected(null)
    playSound('tap')
  }

  function skip() {
    if (answered) return
    playSound('tap')
    if (isLast) {
      finish(scoreRef.current)
      return
    }
    setIndex((value) => value + 1)
    setAnswered(false)
    setSelected(null)
  }

  function retry() {
    finishedRef.current = false
    setQuestions(sample(GENERAL_KNOWLEDGE_QUESTIONS, TOTAL))
    setIndex(0)
    setAnswered(false)
    setSelected(null)
    setScore(0)
    scoreRef.current = 0
    setSummary(null)
  }

  function dismissIntro() {
    markIntroSeen('generalKnowledge')
    setShowIntro(false)
  }

  if (summary) {
    return (
      <GameTransition>
        <div className="game-page">
          <QuizResult
            title="General Knowledge complete"
            score={score}
            total={TOTAL}
            summary={summary}
            onRetry={retry}
            onHome={() => navigate('/')}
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

        <div className="option-list">
          {current.options.map((option, optionIndex) => {
            const isCorrect = optionIndex === current.correctIndex
            const isChosen = selected === optionIndex
            const classes = ['option']
            if (answered && isCorrect) classes.push('is-correct')
            if (answered && isChosen && !isCorrect) classes.push('is-wrong')
            return (
              <button
                key={option}
                type="button"
                className={classes.join(' ')}
                onClick={() => choose(optionIndex)}
                disabled={answered}
              >
                {option}
                {answered && isCorrect && <span className="option__mark">Correct</span>}
              </button>
            )
          })}
        </div>

        {answered && (
          <div className="feedback" aria-live="polite">
            <p className="feedback__title">
              {selected === current.correctIndex ? 'Correct!' : 'Not quite.'}
            </p>
            <p>{current.explanation}</p>
            <button type="button" className="btn btn--primary btn--block" onClick={next}>
              {isLast ? 'See results' : 'Next question'}
            </button>
          </div>
        )}

        {!answered && (
          <button type="button" className="skip-button" onClick={skip} aria-label="Skip question">
            <SkipIcon size={38} />
          </button>
        )}

        {showIntro && <GameIntro game="generalKnowledge" onDismiss={dismissIntro} />}
      </div>
    </GameTransition>
  )
}
