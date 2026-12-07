import { Check, Flame, Target } from 'lucide-react'
import { courses } from '../data/courses'
import { courseStats } from '../lib/progress'
import { DAILY_GOAL, QUESTS, dailyXp } from '../lib/quests'

export default function Sidebar({ state, course, onSwitchCourse }) {
  const stats = courseStats(course, state)
  const daily = dailyXp(state)
  const pct = stats.total ? (stats.done / stats.total) * 100 : 0

  return (
    <div className="space-y-4">
      {/* course */}
      <div className="sidebar-card">
        <div className="flex items-center gap-3">
          <div
            className="w-12 h-12 rounded-xl grid place-items-center text-2xl shrink-0"
            style={{ background: `${course.color}22` }}
          >
            {course.icon}
          </div>
          <div className="min-w-0">
            <div className="font-extrabold text-duo-ink truncate">{course.name}</div>
            <div className="text-xs text-duo-muted truncate">{course.englishName}</div>
          </div>
        </div>
        <div className="mt-3 h-2.5 rounded-full bg-gray-200 overflow-hidden">
          <div
            className="h-full bg-duo-green rounded-full transition-all"
            style={{ width: `${pct}%` }}
          />
        </div>
        <div className="text-xs font-bold text-duo-muted mt-1.5">
          {stats.done} / {stats.total} وانەی تەواو
        </div>
        <div className="flex gap-2 mt-3">
          {courses.map((c) => (
            <button
              key={c.id}
              onClick={() => onSwitchCourse(c.id)}
              className={`flex-1 rounded-xl border-2 px-2 py-1.5 text-xs font-extrabold transition-colors ${
                c.id === course.id
                  ? 'border-duo-green bg-duo-green-soft text-duo-ink'
                  : 'border-duo-line bg-white text-duo-muted'
              }`}
            >
              {c.icon} {c.id === 'sorani' ? 'کوردی' : 'English'}
            </button>
          ))}
        </div>
      </div>

      {/* daily goal */}
      <div className="sidebar-card">
        <div className="flex items-center gap-2 font-extrabold text-duo-ink mb-2">
          <Target size={18} className="text-duo-yellow" />
          ئامانجی ڕۆژانە
        </div>
        <div className="flex items-center gap-2 text-sm font-extrabold text-duo-ink">
          <Flame size={16} className="text-duo-orange" />
          {daily} / {DAILY_GOAL} خاڵ
        </div>
        <div className="mt-2 h-3 rounded-full bg-gray-200 overflow-hidden">
          <div
            className="h-full bg-duo-yellow rounded-full transition-all"
            style={{ width: `${Math.min(100, (daily / DAILY_GOAL) * 100)}%` }}
          />
        </div>
        {daily >= DAILY_GOAL && (
          <div className="text-duo-green-dark text-xs font-extrabold mt-1.5">تەواو بوو! 🎉</div>
        )}
      </div>

      {/* quests */}
      <div className="sidebar-card">
        <div className="font-extrabold text-duo-ink mb-1">ئامانجەکان</div>
        <div className="grid gap-1">
          {QUESTS.map((q) => {
            const done = daily >= q.value
            return (
              <div key={q.id} className="flex items-center gap-2.5 py-1.5">
                <span
                  className={`w-6 h-6 rounded-full grid place-items-center shrink-0 ${
                    done ? 'bg-duo-green text-white' : 'bg-gray-200 text-gray-400'
                  }`}
                >
                  {done && <Check size={14} strokeWidth={3} />}
                </span>
                <span
                  className={`text-sm font-bold ${done ? 'text-duo-muted line-through' : 'text-duo-ink'}`}
                >
                  {q.title}
                </span>
              </div>
            )
          })}
        </div>
      </div>
    </div>
  )
}
