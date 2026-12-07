import { Flame, Gem, Heart, Sparkles, Trash2, Volume2, VolumeX } from 'lucide-react'
import { courses } from '../data/courses'
import { courseStats } from '../lib/progress'
import { dailyXp } from '../lib/quests'

export default function ProfileModal({ state, course, onClose, onSwitchCourse, onReset, onToggleSound }) {
  const stats = courseStats(course, state)
  const daily = dailyXp(state)

  return (
    <div className="fixed inset-0 z-50 bg-black/40 flex items-center justify-center px-4" onClick={onClose}>
      <div
        className="card w-full max-w-md p-6 animate-pop max-h-[90vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between mb-5">
          <h2 className="text-2xl font-extrabold text-duo-ink">پرۆفایل</h2>
          <button
            onClick={onClose}
            className="w-9 h-9 rounded-xl grid place-items-center text-duo-muted hover:bg-gray-100"
          >
            ✕
          </button>
        </div>

        <div className="grid grid-cols-2 gap-3 mb-6">
          <div className="rounded-2xl bg-duo-yellow-soft p-3 text-center">
            <Flame size={20} className="text-duo-orange mx-auto mb-1" />
            <div className="text-xl font-extrabold">{state.streak}</div>
            <div className="text-xs font-bold text-duo-muted">بەردەوامبوون (ڕۆژ)</div>
          </div>
          <div className="rounded-2xl bg-duo-blue-soft p-3 text-center">
            <Sparkles size={20} className="text-duo-blue mx-auto mb-1" />
            <div className="text-xl font-extrabold">{state.xp}</div>
            <div className="text-xs font-bold text-duo-muted">خاڵ (XP)</div>
          </div>
          <div className="rounded-2xl bg-duo-green-soft p-3 text-center">
            <Gem size={20} className="text-duo-green-dark mx-auto mb-1" />
            <div className="text-xl font-extrabold">{state.gems}</div>
            <div className="text-xs font-bold text-duo-muted">ئەڵماس</div>
          </div>
          <div className="rounded-2xl bg-duo-red-soft p-3 text-center">
            <Heart size={20} className="text-duo-red mx-auto mb-1" />
            <div className="text-xl font-extrabold">{state.hearts}</div>
            <div className="text-xs font-bold text-duo-muted">دڵەکان</div>
          </div>
        </div>

        <div className="rounded-2xl border-2 border-duo-line px-4 py-3 mb-6 flex items-center justify-between">
          <span className="font-bold text-sm">خاڵی ئەمڕۆ</span>
          <span className="font-extrabold text-duo-orange">{daily} XP</span>
        </div>

        <h3 className="font-extrabold text-duo-ink mb-2">کۆرسەکان</h3>
        <div className="grid gap-2 mb-6">
          {courses.map((c) => {
            const s = courseStats(c, state)
            return (
              <button
                key={c.id}
                onClick={() => onSwitchCourse(c.id)}
                className={`flex items-center justify-between rounded-2xl border-2 px-4 py-3 font-bold ${
                  c.id === course.id ? 'border-duo-green bg-duo-green-soft' : 'border-duo-line bg-white'
                }`}
              >
                <span>
                  {c.icon} {c.name}
                </span>
                <span className="text-sm text-duo-muted">
                  {s.done}/{s.total} وانە
                </span>
              </button>
            )
          })}
        </div>

        <div className="flex items-center justify-between rounded-2xl border-2 border-duo-line px-4 py-3 mb-6">
          <span className="font-bold flex items-center gap-2">
            {state.sound ? <Volume2 size={18} /> : <VolumeX size={18} />}
            دەنگ و گوێگرتن
          </span>
          <button
            onClick={onToggleSound}
            className={`w-12 h-7 rounded-full relative transition-colors ${state.sound ? 'bg-duo-green' : 'bg-gray-300'}`}
          >
            <span
              className={`absolute top-1 w-5 h-5 rounded-full bg-white transition-all ${
                state.sound ? 'right-1' : 'left-1'
              }`}
            />
          </button>
        </div>

        <button
          onClick={() => {
            if (window.confirm('دڵنیایت لە سڕینەوەی هەموو پێشکەوتنێک؟')) onReset()
          }}
          className="btn-3d btn-ghost w-full text-duo-red flex items-center justify-center gap-2"
        >
          <Trash2 size={18} />
          سڕینەوەی پێشکەوتن
        </button>
      </div>
    </div>
  )
}
