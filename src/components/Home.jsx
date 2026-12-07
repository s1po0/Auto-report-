import { courses } from '../data/courses'
import { courseStats, lessonState, nextLesson, unitStats } from '../lib/progress'

function LessonNode({ course, lesson, state, onOpen }) {
  const { done, unlocked, stars } = lessonState(course, lesson, state)

  let cls = 'bg-gray-200 text-gray-400 border-gray-300'
  let icon = '🔒'
  if (done) {
    cls = 'bg-duo-green text-white border-duo-green-dark'
    icon = '⭐'
  } else if (unlocked) {
    cls = 'bg-duo-blue text-white border-duo-blue-dark animate-pulse-ring'
    icon = '▶'
  }

  return (
    <div className="flex flex-col items-center gap-2 w-28">
      <button
        disabled={!unlocked}
        onClick={() => onOpen(lesson)}
        className={`w-16 h-16 rounded-full border-b-4 grid place-items-center text-2xl font-extrabold ${cls} ${
          unlocked ? 'cursor-pointer hover:brightness-105 active:translate-y-0.5 active:border-b-2' : 'cursor-not-allowed'
        }`}
        title={lesson.title}
      >
        {icon}
      </button>
      <div className="text-center">
        <div className="text-sm font-bold text-duo-ink leading-tight">{lesson.title}</div>
        {done && (
          <div className="text-xs text-duo-yellow font-extrabold mt-0.5">
            {'★'.repeat(stars)}
            <span className="text-gray-300">{'★'.repeat(3 - stars)}</span>
          </div>
        )}
        {!done && unlocked && <div className="text-xs font-bold text-duo-blue">دەستپێکردن</div>}
        {!unlocked && <div className="text-xs text-gray-400">قوفڵ</div>}
      </div>
    </div>
  )
}

export default function Home({ state, course, onSelectCourse, onOpenLesson }) {
  const stats = courseStats(course, state)
  const next = nextLesson(course, state)

  return (
    <div className="mx-auto max-w-3xl px-4 pb-16">
      {/* course tabs */}
      <div className="flex gap-2 py-4">
        {courses.map((c) => {
          const active = c.id === course.id
          return (
            <button
              key={c.id}
              onClick={() => onSelectCourse(c.id)}
              className={`flex-1 rounded-2xl border-2 px-3 py-2 font-extrabold transition-colors ${
                active
                  ? 'border-duo-green bg-duo-green-soft text-duo-ink'
                  : 'border-duo-line bg-white text-duo-muted'
              }`}
            >
              <span className="ml-1">{c.icon}</span>
              {c.name}
            </button>
          )
        })}
      </div>

      {/* continue card */}
      <div className="card p-5 mb-8 flex items-center justify-between gap-4">
        <div>
          <div className="text-xs font-bold text-duo-muted mb-1">پێشکەوتنی کۆرس</div>
          <div className="text-lg font-extrabold text-duo-ink">
            {stats.done} / {stats.total} وانە
          </div>
          <div className="w-40 h-2 rounded-full bg-gray-200 mt-2 overflow-hidden">
            <div
              className="h-full bg-duo-green rounded-full transition-all"
              style={{ width: `${stats.total ? (stats.done / stats.total) * 100 : 0}%` }}
            />
          </div>
        </div>
        {next ? (
          <button onClick={() => onOpenLesson(next)} className="btn-3d btn-green whitespace-nowrap">
            {stats.done === 0 ? 'دەستپێکردن ←' : 'بەردەوامبوون ←'}
          </button>
        ) : (
          <div className="text-4xl">🏆</div>
        )}
      </div>

      {/* units / path */}
      <div className="space-y-10">
        {course.units.map((unit) => {
          const us = unitStats(course, unit, state)
          return (
            <section key={unit.id}>
              <div className="flex items-center justify-between mb-5">
                <div className="flex items-center gap-3">
                  <span className="text-3xl">{unit.icon}</span>
                  <div>
                    <h2 className="text-xl font-extrabold text-duo-ink">{unit.title}</h2>
                    <div className="text-xs font-bold text-duo-muted">
                      {us.done} / {us.total} وانەی تەواو
                    </div>
                  </div>
                </div>
                {us.complete && <span className="text-duo-green text-2xl">✅</span>}
              </div>

              <div className="relative flex flex-col items-center gap-5 py-2">
                <div className="absolute inset-y-0 right-1/2 translate-x-1/2 w-1 border-r-2 border-dashed border-gray-300" />
                {unit.lessons.map((lesson) => (
                  <div key={lesson.id} className="relative z-10 bg-duo-bg rounded-full">
                    <LessonNode course={course} lesson={lesson} state={state} onOpen={onOpenLesson} />
                  </div>
                ))}
              </div>
            </section>
          )
        })}
      </div>
    </div>
  )
}
