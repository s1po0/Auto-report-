import { useMemo, useState } from 'react'
import { CheckCircle2, Heart, X, XCircle } from 'lucide-react'
import { buildExercises, evaluate, isEmptyAnswer } from '../lib/exercises'
import { stopSpeak } from '../lib/speech'
import { sounds } from '../lib/sound'
import { ExerciseRenderer } from './exercises'

function emptyAnswer(ex) {
  if (ex.type === 'bank') return []
  if (ex.type === 'match') return {}
  if (ex.type === 'write') return ''
  return null
}

export default function Lesson({ course, lesson, hearts, setHearts, onFinish, onExit }) {
  const exercises = useMemo(() => buildExercises(course, lesson), [course.id, lesson.id])
  const [i, setI] = useState(0)
  const [answer, setAnswer] = useState(() => emptyAnswer(exercises[0]))
  const [checked, setChecked] = useState(false)
  const [result, setResult] = useState(null)
  const [stats, setStats] = useState({ correct: 0, wrong: 0 })

  const ex = exercises[i]
  const isLast = i === exercises.length - 1

  const handleCheck = () => {
    if (isEmptyAnswer(ex, answer)) return
    stopSpeak()
    const res = evaluate(ex, answer)
    setResult(res)
    setChecked(true)
    if (res.correct) {
      sounds.correct()
      setStats((s) => ({ ...s, correct: s.correct + 1 }))
    } else {
      sounds.wrong()
      setStats((s) => ({ ...s, wrong: s.wrong + 1 }))
      if (hearts > 0) setHearts(hearts - 1)
      if (ex.type === 'match') {
        setAnswer((a) =>
          Object.fromEntries(Object.entries(a || {}).filter(([l, r]) => Number(l) === Number(r))),
        )
      }
    }
  }

  const handleNext = () => {
    if (isLast) {
      onFinish({
        correct: stats.correct,
        wrong: stats.wrong,
        total: exercises.length,
        accuracy: exercises.length ? stats.correct / exercises.length : 0,
      })
      return
    }
    const next = exercises[i + 1]
    setI(i + 1)
    setAnswer(emptyAnswer(next))
    setChecked(false)
    setResult(null)
  }

  const progress = ((i + (checked ? 1 : 0)) / exercises.length) * 100

  return (
    <div className="min-h-full flex flex-col bg-duo-bg">
      {/* header */}
      <div className="mx-auto w-full max-w-4xl px-4 pt-5 flex items-center gap-3">
        <button
          onClick={onExit}
          className="w-10 h-10 rounded-xl grid place-items-center text-duo-muted hover:bg-gray-100"
          title="دەرچون"
        >
          <X size={22} />
        </button>
        <div className="flex-1 h-4 rounded-full bg-gray-200 overflow-hidden">
          <div
            className="h-full bg-duo-green rounded-full transition-all duration-300"
            style={{ width: `${progress}%` }}
          />
        </div>
        <span className="flex items-center gap-1 font-extrabold text-duo-red">
          <Heart size={20} fill="currentColor" />
          {hearts}
        </span>
      </div>

      {/* body */}
      <div className="mx-auto w-full max-w-3xl px-4 py-10 flex-1 flex items-center">
        <div className="w-full animate-slide-up" key={ex.type + i}>
          <ExerciseRenderer
            ex={ex}
            answer={answer}
            setAnswer={setAnswer}
            checked={checked}
            result={result}
          />
        </div>
      </div>

      {/* footer */}
      <div
        className={`sticky bottom-0 border-t-2 transition-colors ${
          checked
            ? result?.correct
              ? 'bg-duo-green-soft border-duo-green'
              : 'bg-duo-red-soft border-duo-red'
            : 'bg-white border-duo-line'
        }`}
      >
        <div className="mx-auto max-w-3xl px-4 py-4 flex items-center justify-between gap-4">
          {checked ? (
            <>
              <div className="font-extrabold flex items-center gap-2">
                {result?.correct ? (
                  <span className="text-duo-green-dark flex items-center gap-2">
                    <CheckCircle2 size={26} />
                    چاکی!
                  </span>
                ) : (
                  <span className="text-duo-red-dark">
                    <span className="flex items-center gap-2">
                      <XCircle size={26} />
                      هەڵەیە
                    </span>
                    <span className="block text-sm font-bold text-duo-ink mt-1" dir="auto">
                      وەڵامی ڕاست: {result?.correctAnswer}
                    </span>
                  </span>
                )}
              </div>
              <button
                onClick={handleNext}
                className={`btn-3d ${result?.correct ? 'btn-green' : 'btn-blue'}`}
              >
                {isLast ? 'تەواوکردن' : 'بەردەوامبوون'}
              </button>
            </>
          ) : (
            <>
              <button onClick={onExit} className="btn-3d btn-ghost">
                بازدان
              </button>
              <button
                onClick={handleCheck}
                disabled={isEmptyAnswer(ex, answer)}
                className="btn-3d btn-green"
              >
                بپشکنە
              </button>
            </>
          )}
        </div>
      </div>
    </div>
  )
}
