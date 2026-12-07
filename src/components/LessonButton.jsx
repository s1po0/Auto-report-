import { Check, Crown, Lock, Play } from 'lucide-react'
import { lessonState } from '../lib/progress'

function ProgressRing({ percentage, children }) {
  const size = 104
  const stroke = 8
  const r = (size - stroke) / 2
  const c = 2 * Math.PI * r
  const off = c - (Math.min(100, Math.max(0, percentage)) / 100) * c
  return (
    <div className="relative" style={{ width: size, height: size }}>
      <svg width={size} height={size} className="absolute inset-0 -rotate-90">
        <circle cx={size / 2} cy={size / 2} r={r} strokeWidth={stroke} fill="none" className="ring-track" />
        <circle
          cx={size / 2}
          cy={size / 2}
          r={r}
          strokeWidth={stroke}
          fill="none"
          strokeLinecap="round"
          className="ring-fill"
          strokeDasharray={c}
          strokeDashoffset={off}
        />
      </svg>
      <div className="absolute inset-0 grid place-items-center">{children}</div>
    </div>
  )
}

export default function LessonButton({ course, lesson, index, total, state, onOpen }) {
  const { done, unlocked, stars } = lessonState(course, lesson, state)
  const isCurrent = unlocked && !done
  const isLast = index === total - 1

  const cycle = [0, 1, 2, 3, 2, 1, 0, -1]
  const offset = cycle[index % cycle.length] * 34

  const Icon = done ? Check : !unlocked ? Lock : isLast ? Crown : Play

  return (
    <div className="flex flex-col items-center" style={{ transform: `translateX(${offset}px)` }}>
      {isCurrent ? (
        <div className="relative">
          <div className="absolute -top-10 left-1/2 -translate-x-1/2 z-10 animate-bounce-soft">
            <div className="rounded-xl border-2 border-duo-line bg-white px-3 py-1.5 text-sm font-extrabold text-duo-green-dark whitespace-nowrap shadow-sm">
              دەستپێکردن
            </div>
          </div>
          <ProgressRing percentage={0}>
            <button
              onClick={() => onOpen(lesson)}
              className="lesson-node w-[70px] h-[70px] rounded-full bg-duo-green border-b-8 border-duo-green-dark text-white grid place-items-center"
            >
              <Icon size={30} fill={done ? 'currentColor' : 'none'} />
            </button>
          </ProgressRing>
        </div>
      ) : (
        <button
          disabled={!unlocked}
          onClick={() => onOpen(lesson)}
          className={`lesson-node w-[70px] h-[70px] rounded-full border-b-8 grid place-items-center ${
            done
              ? 'bg-duo-green border-duo-green-dark text-white'
              : unlocked
                ? 'bg-duo-blue border-duo-blue-dark text-white animate-pulse-ring'
                : 'bg-gray-200 border-gray-300 text-gray-400 cursor-not-allowed'
          }`}
        >
          <Icon size={28} strokeWidth={done ? 3 : 2} />
        </button>
      )}

      <div className="mt-2 text-center">
        <div className="text-sm font-bold text-duo-ink leading-tight max-w-[7rem]">{lesson.title}</div>
        {done && (
          <div className="text-xs text-duo-yellow font-extrabold mt-0.5">
            {'★'.repeat(stars)}
            <span className="text-gray-300">{'★'.repeat(3 - stars)}</span>
          </div>
        )}
        {!done && unlocked && <div className="text-xs font-bold text-duo-blue">ئامادەیە</div>}
        {!unlocked && <div className="text-xs text-gray-400">قوفڵ</div>}
      </div>
    </div>
  )
}
