import React from 'react'
import { motion } from 'framer-motion'
import { X } from 'lucide-react'
import { sfx } from '../audio/audioEngine'

export default function GameShell({
  world,
  title,
  hint,
  progress,
  goal,
  done,
  onClose,
  onComplete,
  children
}) {
  const donePlayed = React.useRef(false)

  React.useEffect(() => {
    if (done && !donePlayed.current) {
      donePlayed.current = true
      sfx.complete()
    }
    if (!done) donePlayed.current = false
  }, [done])

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className={`fixed inset-0 z-[55] flex flex-col bg-gradient-to-br ${world.color}`}
    >
      <header className="flex items-center justify-between px-5 pt-[max(1rem,env(safe-area-inset-top))] pb-3">
        <div>
          <p className="text-sm font-semibold text-[#888]">{world.title}</p>
          <h3 className="text-xl font-black">{title}</h3>
        </div>
        <button
          type="button"
          onClick={onClose}
          className="w-10 h-10 rounded-full bg-white/80 flex items-center justify-center shadow"
          aria-label="关闭"
        >
          <X size={20} />
        </button>
      </header>

      <p className="px-5 text-[#666] text-sm leading-7 mb-4">{hint}</p>

      <div className="px-5 mb-4">
        <div className="h-2 rounded-full bg-white/60 overflow-hidden">
          <motion.div
            className="h-full bg-[#ffb347]"
            animate={{ width: `${Math.min(100, (progress / goal) * 100)}%` }}
          />
        </div>
        <p className="text-right text-sm text-[#888] mt-2">
          {progress}/{goal}
        </p>
      </div>

      <div className="flex-1 px-5 pb-[max(1.5rem,env(safe-area-inset-bottom))] flex flex-col min-h-0">
        {children}
      </div>

      {done && (
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="absolute inset-0 flex items-center justify-center bg-black/40 p-6"
        >
          <div className="bg-white rounded-[32px] p-8 max-w-sm w-full text-center shadow-2xl">
            <div className="text-6xl mb-4">✨</div>
            <h4 className="text-2xl font-black mb-3">旅程完成！</h4>
            <p className="text-[#666] leading-8 mb-6 italic">「{world.posterQuote}」</p>
            <button
              type="button"
              onClick={onComplete}
              className="w-full py-4 rounded-full bg-black text-white font-bold"
            >
              收下这段记忆
            </button>
          </div>
        </motion.div>
      )}
    </motion.div>
  )
}
