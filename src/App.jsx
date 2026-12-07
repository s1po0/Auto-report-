import { useEffect, useState } from 'react'
import { getCourse } from './data/courses'
import { loadState, resetState, saveState, todayStr, yesterdayStr } from './lib/store'
import { initSpeech, setMuted } from './lib/speech'
import { setSoundMuted } from './lib/sound'
import TopBar from './components/TopBar'
import Onboarding from './components/Onboarding'
import Home from './components/Home'
import Lesson from './components/Lesson'
import Results from './components/Results'
import ProfileModal from './components/ProfileModal'

export default function App() {
  const [state, setState] = useState(loadState)
  const [screen, setScreen] = useState(() => (loadState().started ? 'home' : 'onboarding'))
  const [lesson, setLesson] = useState(null)
  const [lastResult, setLastResult] = useState(null)
  const [lastRewards, setLastRewards] = useState(null)
  const [showProfile, setShowProfile] = useState(false)

  useEffect(() => {
    initSpeech()
  }, [])

  useEffect(() => {
    saveState(state)
  }, [state])

  useEffect(() => {
    setMuted(!state.sound)
    setSoundMuted(!state.sound)
  }, [state.sound])

  const course = getCourse(state.courseId)

  const handleStart = (courseId) => {
    setState((s) => ({ ...s, started: true, courseId }))
    setScreen('home')
  }

  const handleSelectCourse = (courseId) => {
    setState((s) => ({ ...s, courseId }))
    setScreen('home')
  }

  const handleOpenLesson = (l) => {
    setLesson(l)
    setScreen('lesson')
  }

  const handleLessonFinish = (result) => {
    const stars = result.accuracy >= 1 ? 3 : result.accuracy >= 0.8 ? 2 : 1
    const xp = result.correct * 10 + (stars === 3 ? 20 : stars === 2 ? 10 : 0)
    const gems = 20 + stars * 10

    setState((s) => {
      const today = todayStr()
      let streak = s.streak
      let lastDay = s.lastDay
      if (lastDay !== today) {
        streak = lastDay === yesterdayStr() ? streak + 1 : 1
        lastDay = today
      }
      const daily =
        s.daily?.date === today
          ? { date: today, xp: (s.daily?.xp || 0) + xp }
          : { date: today, xp }
      const courseProg = s.progress[course.id]?.lessons || {}
      const prevStars = courseProg[lesson.id]?.stars || 0
      const lessons = {
        ...courseProg,
        [lesson.id]: { stars: Math.max(prevStars, stars), completedAt: Date.now() },
      }
      return {
        ...s,
        xp: s.xp + xp,
        gems: s.gems + gems,
        hearts: 5,
        streak,
        lastDay,
        daily,
        progress: { ...s.progress, [course.id]: { lessons } },
      }
    })

    setLastResult(result)
    setLastRewards({ xp, gems, stars })
    setScreen('results')
  }

  const handleRefill = () => {
    setState((s) => (s.gems >= 50 && s.hearts < 5 ? { ...s, gems: s.gems - 50, hearts: 5 } : s))
  }

  const handleReset = () => {
    const fresh = resetState()
    setState(fresh)
    setScreen('onboarding')
    setLesson(null)
    setShowProfile(false)
  }

  if (!state.started || !course) {
    return <Onboarding onStart={handleStart} />
  }

  if (screen === 'lesson' && lesson) {
    return (
      <Lesson
        course={course}
        lesson={lesson}
        hearts={state.hearts}
        setHearts={(h) => setState((s) => ({ ...s, hearts: h }))}
        gems={state.gems}
        onRefill={handleRefill}
        onFinish={handleLessonFinish}
        onExit={() => setScreen('home')}
      />
    )
  }

  return (
    <>
      <TopBar
        state={state}
        course={course}
        onRefillHearts={handleRefill}
        onOpenProfile={() => setShowProfile(true)}
      />
      {screen === 'results' && lastResult && lastRewards ? (
        <Results
          course={course}
          lesson={lesson}
          result={lastResult}
          rewards={lastRewards}
          streak={state.streak}
          onContinue={() => setScreen('home')}
          onHome={() => setScreen('home')}
        />
      ) : (
        <Home
          state={state}
          course={course}
          onSelectCourse={handleSelectCourse}
          onOpenLesson={handleOpenLesson}
        />
      )}
      {showProfile && (
        <ProfileModal
          state={state}
          course={course}
          onClose={() => setShowProfile(false)}
          onSwitchCourse={(id) => {
            handleSelectCourse(id)
            setShowProfile(false)
          }}
          onReset={handleReset}
          onToggleSound={() => setState((s) => ({ ...s, sound: !s.sound }))}
        />
      )}
    </>
  )
}
