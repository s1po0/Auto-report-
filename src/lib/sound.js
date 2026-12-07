// Tiny Web-Audio sound effects — no external assets needed.

let ctx = null
let muted = false

export function setSoundMuted(m) {
  muted = !!m
}

export function isSoundMuted() {
  return muted
}

function ensureCtx() {
  if (typeof window === 'undefined') return null
  const AC = window.AudioContext || window.webkitAudioContext
  if (!AC) return null
  if (!ctx) ctx = new AC()
  if (ctx.state === 'suspended') ctx.resume()
  return ctx
}

function tone(freq, dur, { type = 'sine', gain = 0.07, delay = 0 } = {}) {
  const c = ensureCtx()
  if (!c || muted) return
  const t = c.currentTime + delay
  const osc = c.createOscillator()
  const g = c.createGain()
  osc.type = type
  osc.frequency.setValueAtTime(freq, t)
  g.gain.setValueAtTime(0.0001, t)
  g.gain.exponentialRampToValueAtTime(gain, t + 0.015)
  g.gain.exponentialRampToValueAtTime(0.0001, t + dur)
  osc.connect(g)
  g.connect(c.destination)
  osc.start(t)
  osc.stop(t + dur + 0.05)
}

export const sounds = {
  click() {
    tone(520, 0.06, { type: 'triangle', gain: 0.04 })
  },
  select() {
    tone(700, 0.07, { type: 'triangle', gain: 0.05 })
  },
  correct() {
    tone(659, 0.1, { type: 'sine', gain: 0.08 })
    tone(880, 0.16, { type: 'sine', gain: 0.08, delay: 0.09 })
  },
  wrong() {
    tone(196, 0.18, { type: 'sawtooth', gain: 0.05 })
    tone(147, 0.2, { type: 'sawtooth', gain: 0.05, delay: 0.1 })
  },
  finish() {
    ;[523, 659, 784, 1047].forEach((f, i) => tone(f, 0.18, { type: 'triangle', gain: 0.08, delay: i * 0.11 }))
  },
  heart() {
    tone(440, 0.1, { type: 'sine', gain: 0.06 })
    tone(330, 0.14, { type: 'sine', gain: 0.06, delay: 0.08 })
  },
}
