import { useEffect, useMemo, useState } from 'react'
import { Volume2 } from 'lucide-react'
import { dirOf } from '../lib/format'
import { hasVoice, speak } from '../lib/speech'
import { sounds } from '../lib/sound'

function QuestionBubble({ text, sub }) {
  return (
    <div className="flex items-center gap-3 mb-6">
      <div className="text-4xl animate-float shrink-0">🦉</div>
      <div className="relative rounded-2xl border-2 border-duo-line bg-white px-4 py-3 shadow-sm">
        <div className="text-lg font-extrabold text-duo-ink" dir={dirOf(text)}>
          {text}
        </div>
        {sub && (
          <div className="text-sm font-bold text-duo-muted mt-0.5" dir={dirOf(sub)}>
            {sub}
          </div>
        )}
      </div>
    </div>
  )
}

function OptionCard({ label, index, state, onClick, disabled }) {
  let cls = 'border-duo-line bg-white hover:bg-black/5'
  if (state === 'selected') cls = 'border-duo-blue bg-duo-blue-soft'
  if (state === 'correct') cls = 'border-duo-green bg-duo-green-soft'
  if (state === 'wrong') cls = 'border-duo-red bg-duo-red-soft'
  return (
    <button
      onClick={onClick}
      disabled={disabled}
      className={`relative w-full rounded-2xl border-2 border-b-4 p-4 pl-12 text-right font-bold transition-colors ${cls} ${
        disabled ? 'pointer-events-none' : 'active:border-b-2'
      }`}
    >
      <span
        className={`absolute left-3 top-1/2 -translate-y-1/2 flex items-center justify-center w-7 h-7 rounded-lg border-2 text-xs font-extrabold ${
          state === 'correct'
            ? 'border-duo-green text-duo-green-dark'
            : state === 'wrong'
              ? 'border-duo-red text-duo-red-dark'
              : state === 'selected'
                ? 'border-duo-blue text-duo-blue'
                : 'border-duo-line text-duo-muted'
        }`}
      >
        {index + 1}
      </span>
      <span dir="auto" className="leading-relaxed">
        {label}
      </span>
    </button>
  )
}

export function ChoiceExercise({ ex, answer, setAnswer, checked }) {
  const title = ex.dir === 'tm' ? 'واتای ئەمە چییە؟' : 'وەڵامی ڕاست هەڵبژێرە'
  return (
    <div>
      <h2 className="text-center text-xl font-extrabold text-duo-ink mb-5">{title}</h2>
      <QuestionBubble text={ex.prompt} />
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        {ex.options.map((opt, idx) => {
          let state = 'idle'
          if (checked) {
            if (idx === ex.answer) state = 'correct'
            else if (answer === idx) state = 'wrong'
          } else if (answer === idx) state = 'selected'
          return (
            <OptionCard
              key={idx}
              label={opt}
              index={idx}
              state={state}
              disabled={checked}
              onClick={() => {
                setAnswer(idx)
                sounds.select()
              }}
            />
          )
        })}
      </div>
    </div>
  )
}

export function ListenExercise({ ex, answer, setAnswer, checked }) {
  const voiceAvailable = useMemo(() => hasVoice(ex.lang), [ex.lang])

  useEffect(() => {
    const t = setTimeout(() => speak(ex.sentence, ex.lang), 350)
    return () => clearTimeout(t)
  }, [ex.sentence, ex.lang])

  return (
    <div>
      <h2 className="text-center text-xl font-extrabold text-duo-ink mb-5">
        گوێ بگرە و وەڵام هەڵبژێرە
      </h2>

      <div className="flex flex-col items-center gap-4 mb-6">
        <button
          onClick={() => speak(ex.sentence, ex.lang)}
          className="w-20 h-20 rounded-full bg-duo-blue text-white grid place-items-center border-b-4 border-duo-blue-dark hover:brightness-105 active:translate-y-0.5"
          title="گوێگرتنەوە"
        >
          <Volume2 size={34} />
        </button>
        {!voiceAvailable && (
          <div className="text-lg font-bold text-duo-ink" dir={dirOf(ex.sentence)}>
            {ex.sentence}
          </div>
        )}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        {ex.options.map((opt, idx) => {
          let state = 'idle'
          if (checked) {
            if (idx === ex.answer) state = 'correct'
            else if (answer === idx) state = 'wrong'
          } else if (answer === idx) state = 'selected'
          return (
            <OptionCard
              key={idx}
              label={opt}
              index={idx}
              state={state}
              disabled={checked}
              onClick={() => {
                setAnswer(idx)
                sounds.select()
              }}
            />
          )
        })}
      </div>
    </div>
  )
}

export function BankExercise({ ex, answer = [], setAnswer, checked }) {
  const chosen = answer
  const remaining = ex.bank
    .map((word, idx) => ({ word, idx }))
    .filter(({ idx }) => !chosen.includes(idx))

  const add = (idx) => {
    if (checked) return
    setAnswer([...chosen, idx])
    sounds.select()
  }
  const remove = (idx) => {
    if (checked) return
    setAnswer(chosen.filter((i) => i !== idx))
    sounds.click()
  }

  return (
    <div>
      <h2 className="text-center text-xl font-extrabold text-duo-ink mb-5">وەڵامەکە دروست بکە</h2>
      <QuestionBubble text={ex.prompt} />

      <div className="min-h-16 p-3 mb-5 rounded-2xl border-2 border-dashed border-duo-line bg-white flex flex-wrap gap-2 items-center">
        {chosen.length === 0 && <span className="text-gray-300 text-sm px-1">کلیک لە وشەکان بکە…</span>}
        {chosen.map((idx, order) => (
          <button
            key={`${idx}-${order}`}
            onClick={() => remove(idx)}
            className="px-3 py-2 rounded-xl bg-duo-blue text-white font-bold border-b-4 border-duo-blue-dark"
            dir="auto"
          >
            {ex.bank[idx]}
          </button>
        ))}
      </div>

      <div className="flex flex-wrap gap-2 justify-center">
        {remaining.map(({ word, idx }) => (
          <button
            key={idx}
            onClick={() => add(idx)}
            dir="auto"
            className="px-3 py-2 rounded-xl bg-white border-2 border-duo-line font-bold hover:bg-gray-50 active:border-b-2"
          >
            {word}
          </button>
        ))}
      </div>
    </div>
  )
}

export function MatchExercise({ ex, answer = {}, setAnswer, checked }) {
  const [selectedLeft, setSelectedLeft] = useState(null)
  const [wrong, setWrong] = useState(null)

  const map = answer
  const matchedLeft = new Set()
  const matchedRight = new Set()
  Object.entries(map).forEach(([l, r]) => {
    if (Number(l) === Number(r)) {
      matchedLeft.add(Number(l))
      matchedRight.add(Number(r))
    }
  })

  const handleRight = (pid) => {
    if (checked || selectedLeft == null || matchedRight.has(pid)) return
    const newMap = { ...map, [selectedLeft]: pid }
    setAnswer(newMap)
    if (Number(selectedLeft) === Number(pid)) {
      sounds.correct()
      setSelectedLeft(null)
    } else {
      sounds.wrong()
      setWrong({ left: selectedLeft, right: pid })
      setTimeout(() => setWrong(null), 500)
      setSelectedLeft(null)
    }
  }

  return (
    <div>
      <h2 className="text-center text-xl font-extrabold text-duo-ink mb-5">
        هەمان شتەکان پەیوەندی بە
      </h2>
      <div className="grid grid-cols-2 gap-3">
        <div className="grid gap-2 content-start">
          {ex.left.map((item) => {
            const pid = item.pid
            const isMatched = matchedLeft.has(pid)
            const isSelected = selectedLeft === pid
            const isWrong = wrong?.left === pid
            return (
              <button
                key={pid}
                disabled={checked || isMatched}
                onClick={() => {
                  setSelectedLeft(isSelected ? null : pid)
                  sounds.click()
                }}
                dir="auto"
                className={`px-3 py-3 rounded-2xl border-2 border-b-4 font-bold transition-colors ${
                  isMatched
                    ? 'border-duo-green bg-duo-green-soft text-duo-ink'
                    : isSelected
                      ? 'border-duo-blue bg-duo-blue-soft'
                      : isWrong
                        ? 'border-duo-red bg-duo-red-soft animate-shake'
                        : 'border-duo-line bg-white hover:bg-black/5'
                }`}
              >
                {item.text}
              </button>
            )
          })}
        </div>
        <div className="grid gap-2 content-start">
          {ex.right.map((item) => {
            const pid = item.pid
            const isMatched = matchedRight.has(pid)
            const isWrong = wrong?.right === pid
            return (
              <button
                key={pid}
                disabled={checked || isMatched}
                onClick={() => handleRight(pid)}
                dir="auto"
                className={`px-3 py-3 rounded-2xl border-2 border-b-4 font-bold transition-colors ${
                  isMatched
                    ? 'border-duo-green bg-duo-green-soft text-duo-ink'
                    : isWrong
                      ? 'border-duo-red bg-duo-red-soft animate-shake'
                      : 'border-duo-line bg-white hover:bg-black/5'
                }`}
              >
                {item.text}
              </button>
            )
          })}
        </div>
      </div>
    </div>
  )
}

export function WriteExercise({ ex, answer = '', setAnswer, checked }) {
  const correct = checked && answer.trim().toLowerCase() === ex.answer.trim().toLowerCase()
  return (
    <div>
      <h2 className="text-center text-xl font-extrabold text-duo-ink mb-5">وەڵامەکە بنووسە</h2>
      <QuestionBubble text={ex.prompt} />
      <input
        value={answer}
        disabled={checked}
        onChange={(e) => setAnswer(e.target.value)}
        dir="auto"
        placeholder="…بنووسە"
        className={`w-full px-4 py-3 rounded-2xl border-2 text-lg font-bold outline-none transition-colors ${
          checked
            ? correct
              ? 'border-duo-green bg-duo-green-soft'
              : 'border-duo-red bg-duo-red-soft'
            : 'border-duo-line focus:border-duo-blue'
        }`}
      />
      {checked && !correct && (
        <div className="mt-3 text-sm font-bold text-duo-green-dark">
          وەڵامی ڕاست: <span dir="auto">{ex.answer}</span>
        </div>
      )}
    </div>
  )
}


export function ExerciseRenderer(props) {
  switch (props.ex.type) {
    case 'choice':
      return <ChoiceExercise {...props} />
    case 'bank':
      return <BankExercise {...props} />
    case 'match':
      return <MatchExercise {...props} />
    case 'listen':
      return <ListenExercise {...props} />
    case 'write':
      return <WriteExercise {...props} />
    default:
      return null
  }
}
