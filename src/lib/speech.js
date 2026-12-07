let voices = []
let ready = false
let muted = false

export function setMuted(m) {
  muted = !!m
  if (muted) stopSpeak()
}

export function isMuted() {
  return muted
}

export function initSpeech() {
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) return
  const load = () => {
    voices = window.speechSynthesis.getVoices() || []
    ready = voices.length > 0
  }
  load()
  window.speechSynthesis.onvoiceschanged = load
}

export function hasVoice(lang) {
  const base = (lang || '').split('-')[0].toLowerCase()
  return voices.some((v) => (v.lang || '').toLowerCase() === lang.toLowerCase()) ||
    voices.some((v) => (v.lang || '').toLowerCase().split('-')[0] === base)
}

export function speak(text, lang, { rate = 0.9, onend } = {}) {
  if (muted) {
    if (onend) onend()
    return
  }
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) {
    if (onend) onend()
    return
  }
  const base = (lang || '').split('-')[0].toLowerCase()
  const voice =
    voices.find((v) => (v.lang || '').toLowerCase() === lang.toLowerCase()) ||
    voices.find((v) => (v.lang || '').toLowerCase().split('-')[0] === base) ||
    null
  const u = new SpeechSynthesisUtterance(text)
  if (voice) u.voice = voice
  u.lang = lang
  u.rate = rate
  if (onend) u.onend = onend
  window.speechSynthesis.cancel()
  window.speechSynthesis.speak(u)
}

export function stopSpeak() {
  if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
    window.speechSynthesis.cancel()
  }
}
