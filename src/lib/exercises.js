// Builds a lesson's exercise list from the lesson's vocab + sentences,
// and evaluates the learner's answer.

function mulberry32(a) {
  return function () {
    a |= 0
    a = (a + 0x6d2b79f5) | 0
    let t = Math.imul(a ^ (a >>> 15), 1 | a)
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

function hash(str) {
  let h = 2166136261
  for (let i = 0; i < str.length; i++) {
    h ^= str.charCodeAt(i)
    h = Math.imul(h, 16777619)
  }
  return h >>> 0
}

function shuffle(arr, rng) {
  const a = [...arr]
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1))
    ;[a[i], a[j]] = [a[j], a[i]]
  }
  return a
}

function pickDistractors(pool, correct, n, rng, key = 'm') {
  return shuffle(
    pool.filter((x) => x !== correct),
    rng,
  )
    .slice(0, n)
    .map((x) => x[key])
}

export function buildExercises(course, lesson, seed = Date.now()) {
  const rng = mulberry32(hash(lesson.id + ':' + seed))
  const vocab = lesson.vocab || []
  const sentences = lesson.sentences || []
  const out = []

  if (vocab.length >= 4) {
    const uniqueByTarget = vocab.filter((v, i, a) => a.findIndex((x) => x.t === v.t) === i)
    const pairs = shuffle(uniqueByTarget, rng).slice(0, Math.min(6, uniqueByTarget.length))
    out.push({
      type: 'match',
      left: shuffle(pairs.map((p, i) => ({ pid: i, text: p.t })), rng),
      right: shuffle(pairs.map((p, i) => ({ pid: i, text: p.m })), rng),
      answer: pairs.map((_, i) => i),
    })
  }

  const choiceTarget = () => {
    const v = vocab[Math.floor(rng() * vocab.length)]
    const options = [...new Set([v.m, ...pickDistractors(vocab, v, 3, rng, 'm')])]
    const shuffled = shuffle(options, rng)
    return { type: 'choice', dir: 'tm', prompt: v.t, options: shuffled, answer: shuffled.indexOf(v.m) }
  }

  const choiceMeaning = () => {
    const v = vocab[Math.floor(rng() * vocab.length)]
    const options = [...new Set([v.t, ...pickDistractors(vocab, v, 3, rng, 't')])]
    const shuffled = shuffle(options, rng)
    return { type: 'choice', dir: 'mt', prompt: v.m, options: shuffled, answer: shuffled.indexOf(v.t) }
  }

  const bankEx = () => {
    const s = sentences[Math.floor(rng() * sentences.length)]
    const words = s.t.split(/\s+/).filter(Boolean)
    const distractors = shuffle(
      vocab.map((v) => v.t).filter((x) => !words.includes(x)),
      rng,
    ).slice(0, 2)
    return { type: 'bank', prompt: s.m, sentence: s.t, bank: shuffle([...words, ...distractors], rng) }
  }

  const listenEx = () => {
    const s = sentences[Math.floor(rng() * sentences.length)]
    const others = shuffle(
      sentences.filter((x) => x !== s),
      rng,
    )
      .slice(0, 3)
      .map((x) => x.m)
    const options = shuffle([s.m, ...others], rng)
    return {
      type: 'listen',
      sentence: s.t,
      lang: course.targetLang,
      options,
      answer: options.indexOf(s.m),
    }
  }

  const writeEx = () => {
    const v = vocab[Math.floor(rng() * vocab.length)]
    return { type: 'write', prompt: v.m, answer: v.t }
  }

  out.push(choiceTarget())
  out.push(choiceMeaning())

  if (sentences.length) {
    out.push(bankEx())
    out.push(listenEx())
  }

  if (course.id === 'english') {
    out.push(writeEx())
  } else {
    out.push(choiceTarget())
  }

  if (sentences.length > 1) {
    const s = sentences[Math.floor(rng() * sentences.length)]
    const others = shuffle(
      sentences.filter((x) => x !== s),
      rng,
    )
      .slice(0, 3)
      .map((x) => x.t)
    const options = shuffle([s.t, ...others], rng)
    out.push({ type: 'choice', dir: 'mt', prompt: s.m, options, answer: options.indexOf(s.t) })
  }

  return out
}

export function norm(s) {
  return String(s || '')
    .trim()
    .replace(/[؟?!.,،؛:«»"'()]/g, '')
    .replace(/\s+/g, ' ')
    .toLowerCase()
}

export function evaluate(ex, answer) {
  switch (ex.type) {
    case 'choice':
    case 'listen':
      return {
        correct: answer === ex.answer,
        correctAnswer: ex.options[ex.answer],
      }
    case 'bank': {
      const got = Array.isArray(answer)
        ? answer.map((i) => ex.bank[i]).join(' ')
        : ''
      return { correct: norm(got) === norm(ex.sentence), correctAnswer: ex.sentence }
    }
    case 'write':
      return { correct: norm(answer) === norm(ex.answer), correctAnswer: ex.answer }
    case 'match': {
      const map = answer && typeof answer === 'object' ? answer : {}
      const correct = ex.answer.every((pid) => map[pid] === pid)
      return { correct, correctAnswer: ex.left.map((l) => `${l.text} = ${ex.right.find((r) => r.pid === l.pid)?.text || ''}`).join('، ') }
    }
    default:
      return { correct: false, correctAnswer: '' }
  }
}

export function isEmptyAnswer(ex, answer) {
  if (answer == null) return true
  if (ex.type === 'bank') return answer.length === 0
  if (ex.type === 'match') return Object.keys(answer).length === 0
  if (ex.type === 'write') return !String(answer).trim()
  return answer !== 0 && !answer
}
