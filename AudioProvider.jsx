import React from 'react'
import { Volume2, VolumeX } from 'lucide-react'
import {
  unlockAudio,
  setMuted,
  isMuted,
  isUnlocked,
  playBgm,
  sfx
} from './audioEngine'

const AudioCtx = React.createContext(null)

export function useAudio() {
  const ctx = React.useContext(AudioCtx)
  if (!ctx) throw new Error('useAudio must be used within AudioProvider')
  return ctx
}

export function AudioProvider({ children }) {
  const [muted, setMutedState] = React.useState(false)
  const [ready, setReady] = React.useState(false)

  const unlock = React.useCallback(() => {
    unlockAudio()
    setReady(true)
    playBgm()
  }, [])

  const toggleMute = React.useCallback(() => {
    if (!isUnlocked()) unlock()
    const next = !isMuted()
    setMuted(next)
    setMutedState(next)
    if (!next) playBgm()
  }, [unlock])

  const value = React.useMemo(
    () => ({
      unlock,
      toggleMute,
      muted,
      ready,
      sfx
    }),
    [unlock, toggleMute, muted, ready]
  )

  return (
    <AudioCtx.Provider value={value}>
      {children}
      <button
        type="button"
        onClick={toggleMute}
        className="fixed right-4 z-[70] w-11 h-11 rounded-full bg-black/55 text-white backdrop-blur-md flex items-center justify-center shadow-lg border border-white/20"
        style={{ top: 'max(1rem, env(safe-area-inset-top))' }}
        aria-label={muted ? '开启声音' : '静音'}
      >
        {muted ? <VolumeX size={20} /> : <Volume2 size={20} />}
      </button>
    </AudioCtx.Provider>
  )
}
