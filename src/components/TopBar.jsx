import { Flame, Gem, Heart, User } from 'lucide-react'

export default function TopBar({ state, course, onRefillHearts, onOpenProfile }) {
  const hearts = state.hearts ?? 5
  const canRefill = hearts < 5 && state.gems >= 50

  return (
    <header className="sticky top-0 z-30 bg-white/95 backdrop-blur border-b-2 border-duo-line">
      <div className="mx-auto max-w-6xl px-4 h-14 flex items-center justify-between gap-2">
        <div className="flex items-center gap-2 font-extrabold text-duo-ink">
          <span className="text-2xl">🦉</span>
          <span className="text-lg">سۆرانینگۆ</span>
        </div>

        <div className="flex items-center gap-1.5">
          <span className="flex items-center gap-1 px-2 py-1 rounded-xl bg-duo-yellow-soft font-extrabold text-duo-ink" title="بەردەوامبوون">
            <Flame size={17} className="text-duo-orange" />
            {state.streak}
          </span>
          <span className="flex items-center gap-1 px-2 py-1 rounded-xl bg-duo-blue-soft font-extrabold text-duo-ink" title="ئەڵماس">
            <Gem size={17} className="text-duo-blue" />
            {state.gems}
          </span>
          <button
            onClick={canRefill ? onRefillHearts : undefined}
            className={`flex items-center gap-1 px-2 py-1 rounded-xl font-extrabold ${
              canRefill ? 'bg-duo-red-soft text-duo-red-dark cursor-pointer' : 'bg-gray-100 text-duo-ink'
            }`}
            title={canRefill ? 'ڕێکخستنەوەی دڵەکان بە ٥٠ ئەڵماس' : 'دڵەکان'}
          >
            <Heart size={17} className="text-duo-red" fill={hearts > 0 ? 'currentColor' : 'none'} />
            {hearts}
            {canRefill && <span className="text-xs">+</span>}
          </button>
          <button
            onClick={onOpenProfile}
            className="w-9 h-9 rounded-xl bg-duo-green text-white grid place-items-center hover:brightness-105"
            title="پرۆفایل"
          >
            <User size={18} />
          </button>
        </div>
      </div>
    </header>
  )
}
