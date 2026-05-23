import React from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Sparkles, Heart, X, Download } from 'lucide-react'
import {
  MINI_PROGRAM_LINK,
  MOLLY_WORLDS,
  DEFAULT_WORLD_ID,
  getWorldById,
  resolvePosterWorldId
} from './config'
import { isWeChat, openMiniProgramFallback } from './utils/wechat'
import { createPersonalityPoster } from './utils/posterCanvas'
import WorldGame from './games/WorldGame'
import { useAudio } from './audio/AudioProvider'

export default function MollyH5() {
  const { unlock, sfx } = useAudio()
  const [page, setPage] = React.useState(0)
  const [colors, setColors] = React.useState(0)
  const [hold, setHold] = React.useState(0)
  const [gameWorld, setGameWorld] = React.useState(null)
  const [completedGames, setCompletedGames] = React.useState({})
  const [lastWorldId, setLastWorldId] = React.useState(DEFAULT_WORLD_ID)
  const [visitCounts, setVisitCounts] = React.useState({})
  const [posterWorldId, setPosterWorldId] = React.useState(null)
  const [posterOpen, setPosterOpen] = React.useState(false)
  const [posterLoading, setPosterLoading] = React.useState(false)
  const [posterUrl, setPosterUrl] = React.useState('')
  const [toast, setToast] = React.useState('')
  const holdRef = React.useRef(null)

  const resultWorld = getWorldById(lastWorldId)
  const posterWorld = getWorldById(posterWorldId || lastWorldId)

  const showToast = (msg) => {
    setToast(msg)
    window.setTimeout(() => setToast(''), 3200)
  }

  const openWorld = (world) => {
    setLastWorldId(world.id)
    setVisitCounts((prev) => ({
      ...prev,
      [world.id]: (prev[world.id] || 0) + 1
    }))
    sfx.page()
    setGameWorld(world)
  }

  const finishGame = (worldId) => {
    setCompletedGames((prev) => ({ ...prev, [worldId]: true }))
    setGameWorld(null)
    showToast('这段旅程已完成 ✨')
  }

  const goPage = (next) => {
    sfx.page()
    setPage(next)
  }

  const handleMiniProgram = (e) => {
    if (isWeChat()) return
    e.preventDefault()
    openMiniProgramFallback(showToast)
  }

  const generatePoster = async () => {
    const worldId = resolvePosterWorldId(visitCounts, lastWorldId)
    const world = getWorldById(worldId)

    setPosterWorldId(worldId)
    setPosterOpen(true)
    setPosterLoading(true)
    setPosterUrl('')

    try {
      const url = await createPersonalityPoster(world)
      setPosterUrl(url)
      sfx.success()
    } catch {
      showToast('海报生成失败，请稍后重试')
      setPosterOpen(false)
    } finally {
      setPosterLoading(false)
    }
  }

  const nextColor = () => {
    if (colors < 3) {
      sfx.collect()
      setColors((prev) => prev + 1)
    }
  }

  React.useEffect(() => {
    if (colors >= 3) {
      sfx.success()
      const timer = setTimeout(() => {
        goPage(2)
      }, 1200)

      return () => clearTimeout(timer)
    }
  }, [colors])

  const startHold = (e) => {
    e.preventDefault()
    clearInterval(holdRef.current)

    let value = hold

    holdRef.current = setInterval(() => {
      value += 2
      setHold(value)

      if (value >= 100) {
        clearInterval(holdRef.current)
        setHold(100)

        sfx.complete()
        setTimeout(() => {
          goPage(4)
        }, 500)
      }
    }, 70)
  }

  const stopHold = () => {
    clearInterval(holdRef.current)
    setHold((current) => (current >= 100 ? 100 : 0))
  }

  React.useEffect(() => {
    return () => clearInterval(holdRef.current)
  }, [])

  return (
    <div className="w-full min-h-screen overflow-hidden bg-[#f6f0e7] text-[#2b2b2b] relative font-sans">
      <AnimatePresence mode="wait">
        {page === 0 && (
          <motion.div
            key="intro"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="min-h-screen min-h-[100dvh] relative overflow-hidden bg-[#0a0c14]"
          >
            <img
              src="/assets/molly-kv.png"
              alt="MOLLY 20周年"
              className="absolute inset-0 w-full h-full object-cover object-top"
              draggable={false}
            />

            <div className="absolute inset-x-0 bottom-0 h-48 bg-gradient-to-t from-black/50 to-transparent pointer-events-none" />

            <div className="absolute inset-0 z-10 flex flex-col justify-end items-center px-6 pb-[max(1.5rem,env(safe-area-inset-bottom))]">
              <motion.button
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.35, duration: 0.5 }}
                whileTap={{ scale: 0.96 }}
                onClick={() => {
                  unlock()
                  sfx.page()
                  setPage(1)
                }}
                aria-label="开启旅程"
                className="w-full max-w-[340px] h-[58px] rounded-full bg-transparent"
              />

              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.6 }}
                className="sr-only"
              >
                和MOLLY一起找回小时候的自己
              </motion.p>
            </div>
          </motion.div>
        )}

        {page === 1 && (
          <motion.div
            key="game1"
            initial={{ opacity: 0, y: 80 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            className="min-h-screen relative overflow-hidden bg-gradient-to-b from-[#dbdbdb] via-[#efefef] to-[#fff6ea] px-6 py-20"
          >
            <div className="absolute inset-0 opacity-30 bg-[radial-gradient(circle_at_center,white,transparent_70%)]" />

            <div className="relative z-10 max-w-md mx-auto text-center">
              <div className="mb-8 flex justify-center">
                <div className="w-28 h-28 rounded-full bg-white shadow-2xl flex items-center justify-center">
                  <Sparkles size={52} className="text-[#ffb347]" />
                </div>
              </div>

              <h2 className="text-4xl font-black mb-6 leading-tight">
                第一站：找回丢失的颜色
              </h2>

              <p className="text-lg leading-9 text-[#555] mb-12">
                成年人的世界变成了灰色。
                <br />
                帮MOLLY重新上色吧。
              </p>

              <div className="grid grid-cols-3 gap-5 mb-12">
                <motion.button
                  whileTap={{ scale: 0.9 }}
                  whileHover={{ scale: 1.06 }}
                  onClick={nextColor}
                  disabled={colors >= 3}
                  className="h-32 rounded-[28px] bg-yellow-300 shadow-2xl disabled:opacity-60"
                />

                <motion.button
                  whileTap={{ scale: 0.9 }}
                  whileHover={{ scale: 1.06 }}
                  onClick={nextColor}
                  disabled={colors >= 3}
                  className="h-32 rounded-[28px] bg-sky-300 shadow-2xl disabled:opacity-60"
                />

                <motion.button
                  whileTap={{ scale: 0.9 }}
                  whileHover={{ scale: 1.06 }}
                  onClick={nextColor}
                  disabled={colors >= 3}
                  className="h-32 rounded-[28px] bg-pink-300 shadow-2xl disabled:opacity-60"
                />
              </div>

              <div className="bg-white rounded-full p-4 shadow-xl text-lg font-semibold mb-10">
                已找回颜色：{colors}/3
              </div>

              {colors >= 3 && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="text-2xl font-bold leading-10"
                >
                  世界正在恢复色彩。
                </motion.div>
              )}
            </div>
          </motion.div>
        )}

        {page === 2 && (
          <motion.div
            key="universe"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="min-h-screen relative overflow-hidden bg-[#0f1724] px-6 py-16"
          >
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(255,255,255,0.15),transparent_60%)]" />

            <div className="relative z-10 max-w-6xl mx-auto">
              <div className="text-center mb-16 text-white">
                <div className="text-sm tracking-[0.5em] text-white/60 mb-4">
                  MOLLY MEMORY UNIVERSE
                </div>

                <h2 className="text-5xl font-black leading-tight mb-6">
                  MOLLY的11段成长旅程
                </h2>

                <p className="text-xl text-white/70 leading-10 max-w-2xl mx-auto">
                  每一个MOLLY，
                  <br />
                  都是长大后的你。点击卡片开启专属小游戏。
                </p>
                <p className="text-sm text-white/50 mt-4">
                  已完成 {Object.keys(completedGames).length}/11
                </p>
              </div>

              <div className="grid md:grid-cols-3 gap-6">
                {MOLLY_WORLDS.map((world, index) => (
                  <motion.button
                    key={world.id}
                    whileHover={{ y: -8, scale: 1.02 }}
                    whileTap={{ scale: 0.97 }}
                    onClick={() => openWorld(world)}
                    className={`rounded-[36px] overflow-hidden bg-gradient-to-br ${world.color} shadow-[0_20px_80px_rgba(0,0,0,0.18)] text-left relative min-h-[360px] cursor-pointer flex flex-col`}
                  >
                    <div className="relative h-44 w-full overflow-hidden">
                      <img
                        src={world.image}
                        alt={world.title}
                        className="w-full h-full object-cover"
                        loading="lazy"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/35 to-transparent" />
                      <div className="absolute top-4 right-4 text-white/90 text-5xl font-black drop-shadow">
                        {(index + 1).toString().padStart(2, '0')}
                      </div>
                      {completedGames[world.id] && (
                        <div className="absolute top-4 left-4 bg-white/90 text-[#d59a44] text-xs font-bold px-3 py-1 rounded-full">
                          已完成
                        </div>
                      )}
                      <div className="absolute bottom-3 left-3 bg-black/50 text-white text-xs px-3 py-1 rounded-full">
                        🎮 小游戏
                      </div>
                    </div>

                    <div className="relative z-10 p-6 flex-1">
                      <div className="text-3xl font-black mb-2">{world.title}</div>
                      <div className="text-base font-semibold mb-3 text-[#444]">
                        {world.emotion}
                      </div>
                      <div className="leading-7 text-[#555] text-base line-clamp-2">
                        {world.description}
                      </div>
                    </div>
                  </motion.button>
                ))}
              </div>

              <div className="text-center mt-16">
                <motion.button
                  whileHover={{ scale: 1.04 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => goPage(3)}
                  className="px-12 py-5 rounded-full bg-white text-black text-xl font-black shadow-2xl"
                >
                  开启最终旅程
                </motion.button>
              </div>
            </div>
          </motion.div>
        )}

        {page === 3 && (
          <motion.div
            key="hold"
            initial={{ opacity: 0, scale: 1.1 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            className="min-h-screen relative overflow-hidden bg-gradient-to-b from-[#dcecff] via-[#fff8f1] to-[#fffdf8] flex items-center justify-center px-8"
          >
            <div className="absolute inset-0 overflow-hidden">
              <motion.div
                animate={{ scale: [1, 1.3, 1] }}
                transition={{ duration: 8, repeat: Infinity }}
                className="absolute top-10 left-10 w-72 h-72 rounded-full bg-[#fff1ca]/40 blur-3xl"
              />
            </div>

            <div className="relative z-10 max-w-md text-center">
              <div className="w-40 h-40 rounded-full bg-white shadow-[0_20px_80px_rgba(255,194,90,0.35)] flex items-center justify-center mx-auto mb-10 border border-white/60">
                <Heart size={70} className="text-[#ffb257]" />
              </div>

              <h2 className="text-5xl font-black leading-tight mb-8">
                最后一站：拥抱小时候的自己
              </h2>

              <p className="text-xl leading-10 text-[#666] mb-12">
                长按屏幕。
                <br />
                打破那道隔开童年的墙。
              </p>

              <motion.div
                whileTap={{ scale: 0.95 }}
                onMouseDown={startHold}
                onMouseUp={stopHold}
                onMouseLeave={stopHold}
                onTouchStart={startHold}
                onTouchEnd={stopHold}
                onTouchCancel={stopHold}
                className="w-72 h-72 rounded-full bg-white mx-auto shadow-[0_30px_100px_rgba(255,190,110,0.4)] border border-white flex items-center justify-center text-4xl font-black select-none touch-none"
              >
                MOLLY
              </motion.div>

              <div className="mt-10 h-5 rounded-full bg-white overflow-hidden shadow-xl">
                <motion.div
                  className="h-full bg-gradient-to-r from-[#ffbf6f] to-[#ffd97f]"
                  style={{ width: `${hold}%` }}
                />
              </div>

              <p className="mt-4 text-[#999] text-sm">
                {hold >= 100 ? '拥抱完成' : `进度 ${hold}%`}
              </p>
            </div>
          </motion.div>
        )}

        {page === 4 && (
          <motion.div
            key="result"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="min-h-screen bg-gradient-to-b from-[#fff0c7] via-[#fff9ef] to-white flex items-center justify-center px-6 py-20"
          >
            <div className="max-w-md text-center">
              <div className="rounded-[32px] overflow-hidden shadow-[0_20px_80px_rgba(0,0,0,0.12)] mb-8">
                <img
                  src={resultWorld.image}
                  alt={resultWorld.title}
                  className="w-full aspect-[4/5] object-cover"
                />
              </div>

              <div className="text-sm tracking-[0.4em] text-[#d59a44] mb-4">
                YOUR MOLLY TYPE
              </div>

              <h2 className="text-4xl font-black mb-4 leading-tight text-[#2b2b2b]">
                {resultWorld.title}
              </h2>
              <p className="text-2xl font-bold text-[#d59a44] mb-8">
                {resultWorld.typeName}
              </p>

              <div className="bg-white rounded-[40px] p-8 shadow-[0_20px_80px_rgba(0,0,0,0.08)] mb-10 text-left">
                <p className="leading-10 text-lg text-[#555] italic">
                  「{resultWorld.posterQuote}」
                </p>
                <p className="leading-9 text-[#888] mt-4">
                  情绪关键词：{resultWorld.emotion}
                </p>
              </div>

              <div className="bg-[#fff7e8] border border-[#ffe2a8] rounded-[32px] p-6 mb-10 text-left shadow-xl">
                <div className="font-bold text-xl mb-4">推荐MOLLY系列</div>
                <div className="leading-9 text-[#555] text-lg">
                  {resultWorld.series.map((name) => (
                    <React.Fragment key={name}>
                      ✦ {name}
                      <br />
                    </React.Fragment>
                  ))}
                </div>
              </div>

              <div className="flex flex-col gap-5">
                <motion.a
                  href={MINI_PROGRAM_LINK}
                  onClick={handleMiniProgram}
                  whileTap={{ scale: 0.95 }}
                  whileHover={{ scale: 1.03 }}
                  className="block w-full py-5 rounded-full bg-black text-white text-xl font-bold shadow-2xl text-center no-underline"
                >
                  前往泡泡玛特抽盒机
                </motion.a>

                <motion.button
                  type="button"
                  whileTap={{ scale: 0.95 }}
                  whileHover={{ scale: 1.03 }}
                  onClick={generatePoster}
                  className="w-full py-5 rounded-full bg-white border border-[#ddd] text-xl font-bold shadow-xl"
                >
                  生成专属人格海报
                </motion.button>

                {!isWeChat() && (
                  <p className="text-sm text-[#999] leading-7">
                    抽盒机需在微信中打开；非微信环境将自动复制小程序链接。
                  </p>
                )}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {toast && (
        <div className="fixed left-1/2 bottom-24 z-[60] -translate-x-1/2 max-w-[90%] px-5 py-3 rounded-2xl bg-black/85 text-white text-sm leading-7 text-center shadow-2xl">
          {toast}
        </div>
      )}

      <AnimatePresence>
        {posterOpen && (
          <motion.div
            key="poster-modal"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-4 bg-black/60 backdrop-blur-sm"
            onClick={() => !posterLoading && setPosterOpen(false)}
          >
            <motion.div
              initial={{ y: 40, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: 40, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-md max-h-[90vh] overflow-y-auto rounded-[32px] bg-white p-6 shadow-2xl"
            >
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-2xl font-black">专属人格海报</h3>
                <button
                  type="button"
                  onClick={() => setPosterOpen(false)}
                  disabled={posterLoading}
                  className="w-10 h-10 rounded-full bg-[#f5f5f5] flex items-center justify-center"
                  aria-label="关闭"
                >
                  <X size={20} />
                </button>
              </div>

              {posterLoading && (
                <div className="py-16 text-center text-[#666]">
                  <div className="w-10 h-10 border-4 border-[#ffe2a8] border-t-[#d59a44] rounded-full animate-spin mx-auto mb-4" />
                  <p className="font-semibold">正在生成「{posterWorld.title}」海报…</p>
                </div>
              )}

              {!posterLoading && posterUrl && (
                <div>
                  <p className="text-sm text-[#d59a44] mb-3 text-center">
                    {posterWorld.title} · {posterWorld.typeName}
                  </p>
                  <img
                    src={posterUrl}
                    alt={`${posterWorld.typeName} 专属海报`}
                    className="w-full rounded-2xl shadow-lg mb-4"
                  />
                  <p className="text-sm text-[#888] text-center mb-4 leading-7 italic px-2">
                    {posterWorld.posterQuote}
                  </p>
                  <p className="text-sm text-[#888] text-center mb-4 leading-7">
                    长按图片保存到相册
                  </p>
                  <a
                    href={posterUrl}
                    download={`molly-${posterWorld.id}.png`}
                    className="flex items-center justify-center gap-2 w-full py-4 rounded-full bg-[#fff7e8] border border-[#ffe2a8] font-bold text-[#2b2b2b] no-underline"
                  >
                    <Download size={20} />
                    保存海报
                  </a>
                </div>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {gameWorld && (
          <WorldGame
            key={gameWorld.id}
            world={gameWorld}
            onClose={() => setGameWorld(null)}
            onWin={() => finishGame(gameWorld.id)}
          />
        )}
      </AnimatePresence>
    </div>
  )
}
