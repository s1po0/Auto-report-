import { useEffect } from 'react'
import confetti from 'canvas-confetti'
import { CheckCircle2, Flame, Gem, Heart, Target } from 'lucide-react'
import { accuracyText } from '../lib/format'
import { sounds } from '../lib/sound'

export default function Results({ course, lesson, result, rewards, streak, onContinue, onHome }) {
  const pct = Math.round(result.accuracy * 100)

  useEffect(() => {
    sounds.finish()
    const t = setTimeout(() => {
      confetti({
        particleCount: 160,
        spread: 85,
        origin: { y: 0.6 },
        colors: ['#58cc02', '#1cb0f6', '#ffc800', '#ff4b4b', '#ce82ff'],
      })
    }, 250)
    return () => clearTimeout(t)
  }, [])

  return (
    <div className="min-h-full bg-duo-bg flex items-center justify-center px-4 py-10">
      <div className="card w-full max-w-md p-8 text-center animate-pop">
        <div className="text-7xl mb-3 animate-bounce-soft">
          {pct >= 80 ? '🏆' : pct >= 50 ? '🎉' : '💪'}
        </div>
        <h1 className="text-3xl font-extrabold text-duo-ink mb-1">وانە تەواو بوو!</h1>
        <p className="text-duo-muted mb-1.5">
          {course.icon} {course.name} · {lesson.title}
        </p>
        <p className="font-extrabold text-duo-green-dark mb-6">{accuracyText(pct)}</p>

        <div className="grid grid-cols-3 gap-3 mb-6">
          <div className="rounded-2xl border-2 border-duo-orange border-b-4 p-3">
            <Gem size={20} className="text-duo-orange mx-auto mb-1" />
            <div className="text-2xl font-extrabold text-duo-ink">+{rewards.xp}</div>
            <div className="text-xs font-bold text-duo-muted">خاڵ (XP)</div>
          </div>
          <div className="rounded-2xl border-2 border-duo-blue border-b-4 p-3">
            <Target size={20} className="text-duo-blue mx-auto mb-1" />
            <div className="text-2xl font-extrabold text-duo-ink">{pct}٪</div>
            <div className="text-xs font-bold text-duo-muted">دروستی</div>
          </div>
          <div className="rounded-2xl border-2 border-duo-red border-b-4 p-3">
            <CheckCircle2 size={20} className="text-duo-red mx-auto mb-1" />
            <div className="text-2xl font-extrabold text-duo-ink">
              {result.correct}/{result.total}
            </div>
            <div className="text-xs font-bold text-duo-muted">وەڵامی دروست</div>
          </div>
        </div>

        <div className="flex items-center justify-center gap-4 mb-6 text-sm font-extrabold text-duo-muted">
          <span className="flex items-center gap-1">
            <Flame size={16} className="text-duo-orange" />
            بەردەوامبوون: {streak} ڕۆژ
          </span>
          <span className="flex items-center gap-1">
            <Heart size={16} className="text-duo-red" />
            دڵەکان ڕێکخرانەوە
          </span>
        </div>

        <div className="flex flex-col gap-3">
          <button onClick={onContinue} className="btn-3d btn-green w-full">
            وانەی تر ←
          </button>
          <button onClick={onHome} className="btn-3d btn-ghost w-full">
            گەڕانەوە بۆ ماڵە
          </button>
        </div>
      </div>
    </div>
  )
}
