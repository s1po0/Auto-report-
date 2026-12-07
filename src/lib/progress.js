import { lessonList } from '../data/courses'

export function courseProgress(state, courseId) {
  return state.progress[courseId] || { lessons: {} }
}

export function lessonState(course, lesson, state) {
  const list = lessonList(course)
  const idx = list.findIndex((l) => l.id === lesson.id)
  const prev = idx > 0 ? list[idx - 1] : null
  const prog = courseProgress(state, course.id).lessons
  const done = !!prog[lesson.id]
  const unlocked = !prev || !!prog[prev.id]
  return { done, unlocked, stars: prog[lesson.id]?.stars || 0, index: idx }
}

export function unitStats(course, unit, state) {
  const prog = courseProgress(state, course.id).lessons
  const total = unit.lessons.length
  const done = unit.lessons.filter((l) => prog[l.id]).length
  return { done, total, complete: done === total }
}

export function courseStats(course, state) {
  const prog = courseProgress(state, course.id).lessons
  const list = lessonList(course)
  const done = list.filter((l) => prog[l.id]).length
  return { done, total: list.length, complete: done === list.length }
}

export function nextLesson(course, state) {
  const list = lessonList(course)
  return list.find((l) => lessonState(course, l, state).unlocked && !lessonState(course, l, state).done) || null
}
