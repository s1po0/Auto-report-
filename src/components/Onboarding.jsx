import { Flame, Heart, Sparkles, Volume2 } from 'lucide-react'
import { courses } from '../data/courses'

export default function Onboarding({ onStart }) {
  return (
    <div className="min-h-full bg-gradient-to-b from-duo-green-soft via-duo-bg to-duo-bg">
      <div className="mx-auto max-w-3xl px-4 py-12 sm:py-16">
        <div className="text-center mb-10 animate-pop">
          <div className="text-8xl mb-4 animate-float">🦉</div>
          <h1 className="text-4xl sm:text-5xl font-extrabold text-duo-ink mb-3">سۆرانینگۆ</h1>
          <p className="text-duo-muted text-lg">
            فێربوونی زمان بە شێوەی Duolingo — بە کوردی سۆرانی
          </p>
          <div className="flex flex-wrap justify-center gap-3 mt-6 text-sm font-extrabold text-duo-muted">
            <span className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white border-2 border-duo-line">
              <Flame size={16} className="text-duo-orange" />
              بەردەوامبوون
            </span>
            <span className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white border-2 border-duo-line">
              <Heart size={16} className="text-duo-red" />
              دڵەکان
            </span>
            <span className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white border-2 border-duo-line">
              <Sparkles size={16} className="text-duo-purple" />
              خاڵ و ئامانج
            </span>
            <span className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white border-2 border-duo-line">
              <Volume2 size={16} className="text-duo-blue" />
              دەنگ و گوێگرتن
            </span>
          </div>
        </div>

        <h2 className="text-xl font-extrabold text-duo-ink mb-4">کۆرسەکەت هەڵبژێرە</h2>
        <div className="grid gap-4 sm:grid-cols-2">
          {courses.map((c) => (
            <button
              key={c.id}
              onClick={() => onStart(c.id)}
              className="card p-6 text-right hover:border-duo-green hover:-translate-y-0.5 transition-all"
            >
              <div className="text-5xl mb-3">{c.icon}</div>
              <div className="text-2xl font-extrabold text-duo-ink mb-1">{c.name}</div>
              <div className="text-sm text-duo-muted mb-4 leading-relaxed">{c.tagline}</div>
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-duo-muted">
                  {c.units.length} بەش · {c.units.reduce((n, u) => n + u.lessons.length, 0)} وانە
                </span>
                <span className="btn-3d btn-green text-sm">دەستپێکردن ←</span>
              </div>
            </button>
          ))}
        </div>

        <p className="text-center text-sm text-duo-muted mt-8">
          هەردوو کۆرس لە هەمان ئەپدان — ڕووکار بە کوردی سۆرانی یە
        </p>
      </div>
    </div>
  )
}
