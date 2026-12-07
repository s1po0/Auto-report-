import { accuracyText } from '../lib/format'

export default function Results({ course, lesson, result, rewards, streak, onContinue, onHome }) {
  const pct = Math.round(result.accuracy * 100)
  return (
    <div className="min-h-full bg-duo-bg flex items-center justify-center px-4 py-10">
      <div className="card w-full max-w-md p-8 text-center animate-pop">
        <div className="text-7xl mb-3">{pct >= 80 ? '🏆' : pct >= 50 ? '🎉' : '💪'}</div>
        <h1 className="text-3xl font-extrabold text-duo-ink mb-1">وانە تەواو بوو!</h1>
        <p className="text-duo-muted mb-2">
          {course.icon} {course.name} · {lesson.title}
        </p>
        <p className="font-extrabold text-duo-green-dark mb-6">{accuracyText(pct)}</p>

        <div className="grid grid-cols-3 gap-3 mb-6">
          <div className="rounded-2xl bg-duo-yellow-soft p-3">
            <div className="text-2xl font-extrabold text-duo-ink">+{rewards.xp}</div>
            <div className="text-xs font-bold text-duo-muted">خاڵ (XP)</div>
          </div>
          <div className="rounded-2xl bg-duo-blue-soft p-3">
            <div className="text-2xl font-extrabold text-duo-ink">{pct}٪</div>
            <div className="text-xs font-bold text-duo-muted">دروستی</div>
          </div>
          <div className="rounded-2xl bg-duo-red-soft p-3">
            <div className="text-2xl font-extrabold text-duo-ink">{rewards.gems}</div>
            <div className="text-xs font-bold text-duo-muted">💎 ئەڵماس</div>
          </div>
        </div>

        <div className="flex items-center justify-center gap-2 mb-6 text-sm font-bold text-duo-muted">
          <span>🔥 بەردەوامبوون: {streak} ڕۆژ</span>
          <span>·</span>
          <span>✅ {result.correct} / {result.total}</span>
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
