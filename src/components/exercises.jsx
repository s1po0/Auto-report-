import { useEffect, useMemo, useState } from 'react'
import { dirOf } from '../lib/format'
import { hasVoice, speak } from '../lib/speech'

function PromptBox({ text, sub }) {
  return (
    <div className="card p-5 mb-6 text-center">
      <div className="text-2xl sm:text-3xl font-extrabold text-duo-ink" dir={dirOf(text)}>
        {text}
      </div>
      {sub && <div className="text-sm text-duo-muted mt-2" dir={dirOf(sub)}>{sub}</div>}
    </div>
  )
}

function OptionButton({ label, state, onClick, disabled }) {
  const base = 'w-full text-right px-4 py-3 rounded-2xl border-2 font-bold transition-colors'
  let cls = 'border-duo-line bg-white text-duo-ink hover:bg-gray-50'
  if (state === 'selected') cls = 'border-duo-blue bg-duo-blue-soft text-duo-ink'
  if (state === 'correct') cls = 'border-duo-green bg-duo-green-soft text-duo-ink'
  if (state === 'wrong') cls = 'border-duo-red bg-duo-red-soft text-duo-ink'
  return (
    <button onClick={onClick} disabled={disabled} dir="auto" className={`${base} ${cls}`}>
      {label}
    </button>
  )
}

export function ChoiceExercise({ ex, answer, setAnswer, checked }) {
  return (
    <div>
      <h2 className="text-xl font-extrabold text-duo-ink mb-4">وەڵامی ڕاست هەڵبژێرە</h2>
      <PromptBox text={ex.prompt} />
      <div className="grid gap-3">
        {ex.options.map((opt, idx) => {
          let state = 'idle'
          if (checked) {
            if (idx === ex.answer) state = 'correct'
            else if (answer === idx) state = 'wrong'
          } else if (answer === idx) state = 'selected'
          return (
            <OptionButton
              key={idx}
              label={opt}
              state={state}
              disabled={checked}
              onClick={() => setAnswer(idx)}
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
  }
  const remove = (idx) => {
    if (checked) return
    setAnswer(chosen.filter((i) => i !== idx))
  }

  return (
    <div>
      <h2 className="text-xl font-extrabold text-duo-ink mb-4">وەڵامەکە دروست بکە</h2>
      <PromptBox text={ex.prompt} />

      <div className="min-h-16 p-3 mb-4 rounded-2xl border-2 border-dashed border-duo-line bg-white flex flex-wrap gap-2 items-center">
        {chosen.length === 0 && <span className="text-gray-300 text-sm px-1">کلیک لە وشەکان بکە…</span>}
        {chosen.map((idx, order) => (
          <button
            key={`${idx}-${order}`}
            onClick={() => remove(idx)}
            className="px-3 py-2 rounded-xl bg-duo-blue text-white font-bold border-b-4 border-duo-blue-dark"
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
            className="px-3 py-2 rounded-xl bg-white border-2 border-duo-line font-bold hover:bg-gray-50"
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
    if (checked || selectedLeft == null) return
    if (matchedRight.has(pid)) return
    const newMap = { ...map, [selectedLeft]: pid }
    setAnswer(newMap)
    if (Number(selectedLeft) === Number(pid)) {
      setSelectedLeft(null)
    } else {
      setWrong({ left: selectedLeft, right: pid })
      setTimeout(() => setWrong(null), 500)
      setSelectedLeft(null)
    }
  }

  return (
    <div>
      <h2 className="text-xl font-extrabold text-duo-ink mb-4">هەمان شتەکان پەیوەندی بە</h2>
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
                onClick={() => !checked && setSelectedLeft(isSelected ? null : pid)}
                className={`px-3 py-3 rounded-2xl border-2 font-bold transition-colors ${
                  isMatched
                    ? 'border-duo-green bg-duo-green-soft text-duo-ink'
                    : isSelected
                      ? 'border-duo-blue bg-duo-blue-soft'
                      : isWrong
                        ? 'border-duo-red bg-duo-red-soft animate-shake'
                        : 'border-duo-line bg-white hover:bg-gray-50'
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
                className={`px-3 py-3 rounded-2xl border-2 font-bold transition-colors ${
                  isMatched
                    ? 'border-duo-green bg-duo-green-soft text-duo-ink'
                    : isWrong
                      ? 'border-duo-red bg-duo-red-soft animate-shake'
                      : 'border-duo-line bg-white hover:bg-gray-50'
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

export function ListenExercise({ ex, answer, setAnswer, checked }) {
  const voiceAvailable = useMemo(() => hasVoice(ex.lang), [ex.lang])

  useEffect(() => {
    const t = setTimeout(() => speak(ex.sentence, ex.lang), 350)
    return () => clearTimeout(t)
  }, [ex.sentence, ex.lang])

  return (
    <div>
      <h2 className="text-xl font-extrabold text-duo-ink mb-4">گوێ بگرە و وەڵام هەڵبژێرە</h2>

      <div className="card p-6 mb-6 text-center">
        <button
          onClick={() => speak(ex.sentence, ex.lang)}
          className="w-20 h-20 rounded-full bg-duo-blue text-white text-3xl grid place-items-center border-b-4 border-duo-blue-dark hover:brightness-105 active:translate-y-0.5"
          title="گوێگرتنەوە"
        >
          🔊
        </button>
        {!voiceAvailable && (
          <div className="mt-4 text-lg font-bold text-duo-ink" dir={dirOf(ex.sentence)}>
            {ex.sentence}
          </div>
        )}
      </div>

      <div className="grid gap-3">
        {ex.options.map((opt, idx) => {
          let state = 'idle'
          if (checked) {
            if (idx === ex.answer) state = 'correct'
            else if (answer === idx) state = 'wrong'
          } else if (answer === idx) state = 'selected'
          return (
            <OptionButton
              key={idx}
              label={opt}
              state={state}
              disabled={checked}
              onClick={() => setAnswer(idx)}
            />
          )
        })}
      </div>
    </div>
  )
}

export function WriteExercise({ ex, answer = '', setAnswer, checked }) {
  const correct = checked && answer.trim().toLowerCase() === ex.answer.trim().toLowerCase()
  return (
    <div>
      <h2 className="text-xl font-extrabold text-duo-ink mb-4">وەڵامەکە بنووسە</h2>
      <PromptBox text={ex.prompt} />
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
        <div className="mt-3 text-sm font-bold text-duo-green">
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
