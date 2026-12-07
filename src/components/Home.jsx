import { BookOpen } from 'lucide-react'
import { courseStats, lessonState, nextLesson, unitStats } from '../lib/progress'
import Sidebar from './Sidebar'
import LessonButton from './LessonButton'

function UnitBanner({ course, unit, state, onOpen }) {
  const us = unitStats(course, unit, state)
  const nextInUnit = unit.lessons.find((l) => {
    const s = lessonState(course, l, state)
    return s.unlocked && !s.done
  })

  return (
    <div className="flex w-full items-center justify-between gap-4 rounded-2xl bg-duo-green p-5 text-white shadow-sm">
      <div className="min-w-0">
        <h3 className="text-xl font-extrabold">{unit.title}</h3>
        <p className="text-white/90 text-sm mt-1 leading-relaxed">{unit.description}</p>
        <p className="text-white/80 text-xs font-bold mt-2">
          {us.done} / {us.total} وانەی تەواو
        </p>
      </div>
      {nextInUnit && (
        <button
          onClick={() => onOpen(nextInUnit)}
          className="hidden sm:flex items-center gap-2 rounded-xl bg-white px-4 py-2.5 font-extrabold text-duo-green-dark border-b-4 border-duo-green-dark hover:brightness-105 active:translate-y-0.5 shrink-0"
        >
          <BookOpen size={18} />
          بەردەوامبوون
        </button>
      )}
    </div>
  )
}

export default function Home({ state, course, onSelectCourse, onOpenLesson }) {
  const stats = courseStats(course, state)
  const next = nextLesson(course, state)

  return (
    <div className="mx-auto max-w-6xl px-4 py-6 flex flex-col lg:flex-row gap-8">
      <aside className="order-2 lg:order-1 lg:w-80 shrink-0">
        <Sidebar state={state} course={course} onSwitchCourse={onSelectCourse} />
      </aside>

      <main className="order-1 lg:order-2 flex-1 min-w-0">
        {/* header */}
        <div className="flex items-center justify-between gap-4 mb-6">
          <div className="flex items-center gap-3 min-w-0">
            <span className="text-4xl">{course.icon}</span>
            <div className="min-w-0">
              <h1 className="text-2xl font-extrabold text-duo-ink truncate">{course.name}</h1>
              <p className="text-sm text-duo-muted truncate">{course.tagline}</p>
            </div>
          </div>
          {next && (
            <button onClick={() => onOpenLesson(next)} className="btn-3d btn-green shrink-0">
              {stats.done === 0 ? 'دەستپێکردن' : 'بەردەوامبوون'} ←
            </button>
          )}
        </div>

        {/* units */}
        <div className="space-y-10">
          {course.units.map((unit) => (
            <section key={unit.id}>
              <UnitBanner course={course} unit={unit} state={state} onOpen={onOpenLesson} />
              <div className="relative flex flex-col items-center gap-6 mt-6 overflow-x-clip px-8">
                {unit.lessons.map((lesson, i) => (
                  <LessonButton
                    key={lesson.id}
                    course={course}
                    lesson={lesson}
                    index={i}
                    total={unit.lessons.length}
                    state={state}
                    onOpen={onOpenLesson}
                  />
                ))}
              </div>
            </section>
          ))}
        </div>

        {stats.complete && (
          <div className="mt-10 text-center text-5xl animate-bounce-soft">🏆</div>
        )}
      </main>
    </div>
  )
}
