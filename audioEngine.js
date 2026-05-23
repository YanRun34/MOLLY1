const AUDIO = {
  tap: '/assets/audio/sfx-tap.mp3',
  success: '/assets/audio/sfx-success.mp3',
  complete: '/assets/audio/sfx-complete.mp3',
  collect: '/assets/audio/sfx-collect.mp3',
  thunder: '/assets/audio/sfx-thunder.mp3'
}

let unlocked = false
let muted = false
let synthCtx = null
let synthMaster = null
let synthTimer = null
const pool = new Map()

function getClip(key) {
  if (!pool.has(key)) {
    const el = new Audio(AUDIO[key])
    el.preload = 'auto'
    pool.set(key, el)
  }
  return pool.get(key)
}

function playClip(key, volume = 0.6) {
  if (muted || !unlocked) return
  const el = getClip(key).cloneNode()
  el.volume = volume
  el.play().catch(() => {})
}

function stopSynthBgm() {
  if (synthTimer) {
    clearTimeout(synthTimer)
    synthTimer = null
  }
}

function startSynthBgm() {
  stopSynthBgm()
  if (!synthCtx) {
    const Ctx = window.AudioContext || window.webkitAudioContext
    if (!Ctx) return
    synthCtx = new Ctx()
    synthMaster = synthCtx.createGain()
    synthMaster.gain.value = 0.85
    synthMaster.connect(synthCtx.destination)
  }
  if (synthCtx.state === 'suspended') synthCtx.resume()

  const padGain = synthCtx.createGain()
  padGain.gain.value = muted ? 0 : 0.1
  padGain.connect(synthMaster)

  const notes = [196, 246.94, 293.66, 349.23, 293.66, 246.94]
  let step = 0

  const tick = () => {
    if (!unlocked || muted) return
    const t = synthCtx.currentTime
    const freq = notes[step % notes.length]

    const osc1 = synthCtx.createOscillator()
    const osc2 = synthCtx.createOscillator()
    const g = synthCtx.createGain()
    osc1.type = 'triangle'
    osc2.type = 'sine'
    osc1.frequency.value = freq
    osc2.frequency.value = freq * 1.005
    g.gain.setValueAtTime(0.0001, t)
    g.gain.exponentialRampToValueAtTime(0.4, t + 0.12)
    g.gain.exponentialRampToValueAtTime(0.0001, t + 1.8)
    osc1.connect(g)
    osc2.connect(g)
    g.connect(padGain)
    osc1.start(t)
    osc2.start(t)
    osc1.stop(t + 2)
    osc2.stop(t + 2)

    step += 1
    synthTimer = setTimeout(tick, 720)
  }

  tick()
}

export function unlockAudio() {
  if (unlocked) return
  unlocked = true
  Object.keys(AUDIO).forEach((k) => getClip(k))
  startSynthBgm()
}

export function setMuted(value) {
  muted = value
  if (value) stopSynthBgm()
  else if (unlocked) startSynthBgm()
}

export function isMuted() {
  return muted
}

export function isUnlocked() {
  return unlocked
}

export function playBgm() {
  if (!unlocked || muted) return
  startSynthBgm()
}

export function pauseBgm() {
  stopSynthBgm()
}

export const sfx = {
  tap: () => playClip('tap', 0.4),
  collect: () => playClip('collect', 0.48),
  success: () => playClip('success', 0.62),
  complete: () => playClip('complete', 0.68),
  page: () => playClip('tap', 0.28),
  thunder: () => playClip('thunder', 0.85)
}
