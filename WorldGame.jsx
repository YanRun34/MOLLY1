import React from 'react'
import GameShell from './GameShell'
import { sfx } from '../audio/audioEngine'

function useDone(goal, progress) {
  return progress >= goal
}

/** 👀 看着我：在格子里找出现的眼睛 */
function LookGame({ world, onClose, onWin }) {
  const [hits, setHits] = React.useState(0)
  const [active, setActive] = React.useState(-1)
  const goal = 8

  React.useEffect(() => {
    if (hits >= goal) return
    const tick = () => {
      setActive(Math.floor(Math.random() * 9))
    }
    tick()
    const id = setInterval(tick, 900)
    return () => clearInterval(id)
  }, [hits, goal])

  const tap = (i) => {
    if (i === active) {
      sfx.collect()
      setHits((h) => h + 1)
    } else sfx.tap()
  }

  const done = useDone(goal, hits)

  return (
    <GameShell
      world={world}
      title="看见我了么"
      hint="快速点击亮起的眼睛，渴望被看见的瞬间。"
      progress={hits}
      goal={goal}
      done={done}
      onClose={onClose}
      onComplete={onWin}
    >
      <div className="grid grid-cols-3 gap-3 flex-1 content-center">
        {Array.from({ length: 9 }).map((_, i) => (
          <button
            key={i}
            type="button"
            onClick={() => tap(i)}
            className={`aspect-square rounded-3xl text-4xl transition-all ${
              i === active ? 'bg-white shadow-2xl scale-105' : 'bg-white/40'
            }`}
          >
            {i === active ? '👀' : '·'}
          </button>
        ))}
      </div>
    </GameShell>
  )
}

/** 🌼 花花世界：接住飘落的花瓣 */
function FlowerGame({ world, onClose, onWin }) {
  const [caught, setCaught] = React.useState(0)
  const [petals, setPetals] = React.useState([])
  const goal = 10
  const idRef = React.useRef(0)

  React.useEffect(() => {
    const spawn = setInterval(() => {
      setPetals((p) => [
        ...p.slice(-12),
        {
          id: idRef.current++,
          x: 10 + Math.random() * 80,
          y: 0
        }
      ])
    }, 700)
    return () => clearInterval(spawn)
  }, [])

  React.useEffect(() => {
    const move = setInterval(() => {
      setPetals((p) =>
        p
          .map((pt) => ({ ...pt, y: pt.y + 8 }))
          .filter((pt) => pt.y < 100)
      )
    }, 80)
    return () => clearInterval(move)
  }, [])

  const catchPetal = (id) => {
    setPetals((p) => p.filter((x) => x.id !== id))
    sfx.collect()
    setCaught((c) => c + 1)
  }

  const done = useDone(goal, caught)

  return (
    <GameShell
      world={world}
      title="接住花瓣"
      hint="点击飘落的花瓣，让理想重新开花。"
      progress={caught}
      goal={goal}
      done={done}
      onClose={onClose}
      onComplete={onWin}
    >
      <div className="relative flex-1 rounded-[32px] bg-white/50 overflow-hidden min-h-[320px]">
        {petals.map((p) => (
          <button
            key={p.id}
            type="button"
            onClick={() => catchPetal(p.id)}
            className="absolute text-3xl -translate-x-1/2"
            style={{ left: `${p.x}%`, top: `${p.y}%` }}
          >
            🌸
          </button>
        ))}
      </div>
    </GameShell>
  )
}

/** 🌲 童年森林：找出森林里的秘密 */
function ForestGame({ world, onClose, onWin }) {
  const hidden = React.useMemo(
    () =>
      Array.from({ length: 16 }, (_, i) => i)
        .sort(() => Math.random() - 0.5)
        .slice(0, 5),
    []
  )
  const [found, setFound] = React.useState([])
  const goal = 5

  const tap = (i) => {
    if (hidden.includes(i) && !found.includes(i)) {
      sfx.collect()
      setFound((f) => [...f, i])
    } else sfx.tap()
  }

  const done = useDone(goal, found.length)

  return (
    <GameShell
      world={world}
      title="森林寻宝"
      hint="点击藏在林间的蘑菇与树叶，找回童年记忆。"
      progress={found.length}
      goal={goal}
      done={done}
      onClose={onClose}
      onComplete={onWin}
    >
      <div className="grid grid-cols-4 gap-2 flex-1 content-center">
        {Array.from({ length: 16 }).map((_, i) => (
          <button
            key={i}
            type="button"
            onClick={() => tap(i)}
            className="aspect-square rounded-2xl bg-white/60 text-2xl"
          >
            {found.includes(i) ? '🍄' : '🌲'}
          </button>
        ))}
      </div>
    </GameShell>
  )
}

/** 👑 我的国度：建造城堡方块 */
function KingdomGame({ world, onClose, onWin }) {
  const [blocks, setBlocks] = React.useState(0)
  const [pos, setPos] = React.useState(0)
  const [dir, setDir] = React.useState(1)
  const goal = 6

  React.useEffect(() => {
    const id = setInterval(() => {
      setPos((p) => {
        let next = p + dir * 4
        if (next >= 100) {
          setDir(-1)
          next = 100
        }
        if (next <= 0) {
          setDir(1)
          next = 0
        }
        return next
      })
    }, 40)
    return () => clearInterval(id)
  }, [dir])

  const place = () => {
    if (pos > 35 && pos < 65) {
      sfx.collect()
      setBlocks((b) => b + 1)
    } else sfx.tap()
  }

  const done = useDone(goal, blocks)

  return (
    <GameShell
      world={world}
      title="建造王国"
      hint="在光标进入中央时点击，一块块垒起你的城堡。"
      progress={blocks}
      goal={goal}
      done={done}
      onClose={onClose}
      onComplete={onWin}
    >
      <div className="flex-1 flex flex-col justify-end items-center gap-2 pb-8">
        <div className="w-full h-4 bg-white/50 rounded-full relative mb-8">
          <div
            className="absolute top-1/2 -translate-y-1/2 w-6 h-6 bg-[#ffd700] rounded-full shadow"
            style={{ left: `calc(${pos}% - 12px)` }}
          />
          <div className="absolute left-[35%] right-[35%] top-0 bottom-0 bg-green-300/40 rounded-full" />
        </div>
        <button
          type="button"
          onClick={place}
          className="px-10 py-4 rounded-full bg-white font-bold shadow-xl mb-4"
        >
          放置方块 👑
        </button>
        <div className="flex gap-1 items-end h-32">
          {Array.from({ length: blocks }).map((_, i) => (
            <div
              key={i}
              className="w-12 bg-[#c9a227] rounded-t-lg border-2 border-[#8b6914]"
              style={{ height: 40 + i * 12 }}
            />
          ))}
        </div>
      </div>
    </GameShell>
  )
}

/** ⛈️ 一起听打雷：雷光闪现时点击 */
function ThunderGame({ world, onClose, onWin }) {
  const [hits, setHits] = React.useState(0)
  const [flash, setFlash] = React.useState(false)
  const goal = 7

  React.useEffect(() => {
    if (hits >= goal) return
    const timers = []

    const schedule = () => {
      const delay = 800 + Math.random() * 1200
      const t1 = setTimeout(() => {
        setFlash(true)
        sfx.thunder()
        const t2 = setTimeout(() => setFlash(false), 500)
        timers.push(t2)
        schedule()
      }, delay)
      timers.push(t1)
    }

    schedule()
    return () => timers.forEach(clearTimeout)
  }, [hits, goal])

  const tap = () => {
    if (flash) {
      sfx.collect()
      setHits((h) => h + 1)
    } else sfx.tap()
  }

  const done = useDone(goal, hits)

  return (
    <GameShell
      world={world}
      title="听见雷声"
      hint="闪电亮起时立刻点击，与害怕的自己击掌。"
      progress={hits}
      goal={goal}
      done={done}
      onClose={onClose}
      onComplete={onWin}
    >
      <button
        type="button"
        onClick={tap}
        className={`flex-1 rounded-[32px] border-4 transition-all min-h-[280px] ${
          flash ? 'bg-[#fff7c0] border-yellow-400 scale-[1.02]' : 'bg-[#4a5568] border-[#2d3748]'
        }`}
      >
        <span className="text-7xl">{flash ? '⚡' : '☁️'}</span>
        <p className="mt-4 text-lg font-bold text-white/90">
          {flash ? '快点击！' : '等待雷声…'}
        </p>
      </button>
    </GameShell>
  )
}

/** ⭐ 城堡外的星星：按顺序点星 */
function StarsGame({ world, onClose, onWin }) {
  const seq = React.useMemo(() => [2, 0, 4, 1, 3], [])
  const [step, setStep] = React.useState(0)
  const [phase, setPhase] = React.useState('show')
  const [lit, setLit] = React.useState(-1)
  const goal = seq.length

  const playSequence = React.useCallback(() => {
    setPhase('show')
    let i = 0
    const run = () => {
      if (i >= seq.length) {
        setLit(-1)
        setPhase('play')
        return
      }
      setLit(seq[i])
      i += 1
      setTimeout(() => {
        setLit(-1)
        setTimeout(run, 200)
      }, 500)
    }
    run()
  }, [seq])

  React.useEffect(() => {
    playSequence()
  }, [playSequence])

  const tap = (i) => {
    if (phase !== 'play') return
    if (i === seq[step]) {
      sfx.collect()
      setStep((s) => s + 1)
    } else {
      sfx.tap()
      setStep(0)
      playSequence()
    }
  }

  const done = useDone(goal, step)

  return (
    <GameShell
      world={world}
      title="星星密码"
      hint="记住闪烁顺序，依次点亮星星。"
      progress={step}
      goal={goal}
      done={done}
      onClose={onClose}
      onComplete={onWin}
    >
      <p className="text-center text-sm text-[#888] mb-2">
        {phase === 'show' ? '记住顺序…' : '轮到你了'}
      </p>
      <div className="flex justify-center gap-4 flex-wrap flex-1 content-center">
        {Array.from({ length: 5 }).map((_, i) => (
          <button
            key={i}
            type="button"
            onClick={() => tap(i)}
            className={`w-16 h-16 rounded-full text-3xl ${
              lit === i ? 'bg-yellow-300 shadow-lg scale-110' : 'bg-white/70'
            }`}
          >
            ⭐
          </button>
        ))}
      </div>
    </GameShell>
  )
}

/** 🧸 抱你入睡：长按安抚 */
function SleepGame({ world, onClose, onWin }) {
  const [warmth, setWarmth] = React.useState(0)
  const holding = React.useRef(false)
  const goal = 100

  React.useEffect(() => {
    const id = setInterval(() => {
      if (holding.current) {
        setWarmth((w) => Math.min(goal, w + 3))
      }
    }, 80)
    return () => clearInterval(id)
  }, [])

  const done = useDone(goal, warmth)

  return (
    <GameShell
      world={world}
      title="温柔拥抱"
      hint="长按屏幕，把温暖传递给小时候的自己。"
      progress={warmth}
      goal={goal}
      done={done}
      onClose={onClose}
      onComplete={onWin}
    >
      <button
        type="button"
        onMouseDown={() => { holding.current = true }}
        onMouseUp={() => { holding.current = false }}
        onMouseLeave={() => { holding.current = false }}
        onTouchStart={(e) => { e.preventDefault(); holding.current = true }}
        onTouchEnd={() => { holding.current = false }}
        className="flex-1 rounded-[32px] bg-white shadow-inner flex flex-col items-center justify-center min-h-[280px] touch-none select-none"
      >
        <span className="text-8xl mb-4">🧸</span>
        <p className="text-xl font-bold text-[#666]">长按不放</p>
        <div className="w-48 h-3 bg-[#eee] rounded-full mt-6 overflow-hidden">
          <div className="h-full bg-[#9ec5ff]" style={{ width: `${warmth}%` }} />
        </div>
      </button>
    </GameShell>
  )
}

/** 🏠 红顶小屋：按顺序点亮窗户 */
function HouseGame({ world, onClose, onWin }) {
  const order = [3, 1, 4, 2]
  const [lit, setLit] = React.useState([])
  const goal = 4

  const tap = (n) => {
    const next = lit.length
    if (order[next] === n) {
      sfx.collect()
      setLit((l) => [...l, n])
    } else {
      sfx.tap()
      setLit([])
    }
  }

  const done = useDone(goal, lit.length)

  return (
    <GameShell
      world={world}
      title="点亮小屋"
      hint="按 3→1→4→2 顺序点击窗户，让家亮起来。"
      progress={lit.length}
      goal={goal}
      done={done}
      onClose={onClose}
      onComplete={onWin}
    >
      <div className="flex-1 flex items-center justify-center">
        <div className="relative w-48 h-44">
          <div className="absolute bottom-0 w-full h-28 bg-[#e8d4c4] rounded-lg border-4 border-[#c4a882]" />
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-0 h-0 border-l-[70px] border-r-[70px] border-b-[50px] border-l-transparent border-r-transparent border-b-[#c44]" />
          {[1, 2, 3, 4].map((n) => (
            <button
              key={n}
              type="button"
              onClick={() => tap(n)}
              className={`absolute w-10 h-10 rounded-lg border-2 ${
                lit.includes(n) ? 'bg-yellow-300 border-yellow-500' : 'bg-[#87ceeb]/60 border-white'
              }`}
              style={{
                left: n % 2 === 1 ? '20%' : '55%',
                top: n <= 2 ? '45%' : '62%'
              }}
            />
          ))}
        </div>
      </div>
    </GameShell>
  )
}

/** 🐝 我是蜂子：跟随鼠标/手指移动采蜜 */
function BeeGame({ world, onClose, onWin }) {
  const [beeX, setBeeX] = React.useState(50)
  const [score, setScore] = React.useState(0)
  const [items, setItems] = React.useState([])
  const arenaRef = React.useRef(null)
  const beeXRef = React.useRef(50)
  const idRef = React.useRef(0)
  const goal = 12

  const moveBee = React.useCallback((clientX) => {
    const el = arenaRef.current
    if (!el) return
    const rect = el.getBoundingClientRect()
    const pct = ((clientX - rect.left) / rect.width) * 100
    const x = Math.max(6, Math.min(94, pct))
    beeXRef.current = x
    setBeeX(x)
  }, [])

  React.useEffect(() => {
    const spawn = setInterval(() => {
      const isFlower = Math.random() > 0.35
      setItems((it) => [
        ...it.slice(-10),
        {
          id: idRef.current++,
          x: 12 + Math.random() * 76,
          y: 0,
          flower: isFlower
        }
      ])
    }, 600)
    return () => clearInterval(spawn)
  }, [])

  React.useEffect(() => {
    const move = setInterval(() => {
      const bx = beeXRef.current
      setItems((it) => {
        let gained = 0
        const next = it
          .map((item) => ({ ...item, y: item.y + 8 }))
          .filter((item) => {
            const hit =
              item.y > 78 &&
              item.y < 96 &&
              Math.abs(item.x - bx) < 14 &&
              item.flower
            if (hit) {
              gained += 1
              return false
            }
            return item.y < 98
          })
        if (gained) {
          sfx.collect()
          setScore((s) => Math.min(goal, s + gained))
        }
        return next
      })
    }, 100)
    return () => clearInterval(move)
  }, [goal])

  const done = useDone(goal, score)

  return (
    <GameShell
      world={world}
      title="蜂子采蜜"
      hint="移动鼠标或手指控制小蜂，接住花朵，躲开乌云。"
      progress={score}
      goal={goal}
      done={done}
      onClose={onClose}
      onComplete={onWin}
    >
      <div
        ref={arenaRef}
        className="relative flex-1 rounded-[32px] bg-sky-100/80 min-h-[320px] overflow-hidden touch-none select-none cursor-none"
        onPointerDown={(e) => {
          e.currentTarget.setPointerCapture(e.pointerId)
          moveBee(e.clientX)
        }}
        onPointerMove={(e) => moveBee(e.clientX)}
        onPointerUp={(e) => e.currentTarget.releasePointerCapture(e.pointerId)}
      >
        <p className="absolute top-3 inset-x-0 text-center text-xs text-[#6b8fa3] pointer-events-none">
          在此区域滑动控制
        </p>
        <div
          className="absolute bottom-6 text-4xl -translate-x-1/2 will-change-[left]"
          style={{ left: `${beeX}%` }}
        >
          🐝
        </div>
        {items.map((item) => (
          <div
            key={item.id}
            className="absolute text-2xl -translate-x-1/2 pointer-events-none"
            style={{ left: `${item.x}%`, top: `${item.y}%` }}
          >
            {item.flower ? '🌼' : '☁️'}
          </div>
        ))}
      </div>
    </GameShell>
  )
}

/** 🎨 第一只MOLLY：调色盘顺序 */
function OriginGame({ world, onClose, onWin }) {
  const colors = ['🟡', '🔵', '🔴', '🟢']
  const pattern = React.useMemo(
    () => Array.from({ length: 6 }, () => colors[Math.floor(Math.random() * colors.length)]),
    []
  )
  const [step, setStep] = React.useState(0)
  const goal = pattern.length

  const pick = (c) => {
    if (c === pattern[step]) {
      sfx.collect()
      setStep((s) => s + 1)
    } else {
      sfx.tap()
      setStep(0)
    }
  }

  const done = useDone(goal, step)

  return (
    <GameShell
      world={world}
      title="调色记忆"
      hint="按上方顺序点击颜料，完成第一幅画。"
      progress={step}
      goal={goal}
      done={done}
      onClose={onClose}
      onComplete={onWin}
    >
      <div className="flex justify-center gap-2 mb-6 text-3xl">
        {pattern.map((c, i) => (
          <span key={i} className={i < step ? 'opacity-100' : 'opacity-30'}>{c}</span>
        ))}
      </div>
      <div className="grid grid-cols-2 gap-4 flex-1 content-center max-h-[200px]">
        {colors.map((c) => (
          <button
            key={c}
            type="button"
            onClick={() => pick(c)}
            className="py-8 rounded-3xl bg-white text-5xl shadow-lg"
          >
            {c}
          </button>
        ))}
      </div>
    </GameShell>
  )
}

/** 🌿 长大后的自己：冲刺障碍 */
function FutureGame({ world, onClose, onWin }) {
  const [round, setRound] = React.useState(0)
  const [alert, setAlert] = React.useState(false)
  const goal = 5

  React.useEffect(() => {
    if (round >= goal) return
    const delay = 1000 + Math.random() * 800
    const t = setTimeout(() => setAlert(true), delay)
    return () => clearTimeout(t)
  }, [round, goal])

  const jump = () => {
    if (alert) {
      sfx.collect()
      setAlert(false)
      setRound((r) => r + 1)
    } else sfx.tap()
  }

  const done = useDone(goal, round)

  return (
    <GameShell
      world={world}
      title="向前出发"
      hint="出现「跳！」时立刻点击，越过每一段风浪。"
      progress={round}
      goal={goal}
      done={done}
      onClose={onClose}
      onComplete={onWin}
    >
      <button
        type="button"
        onClick={jump}
        className="flex-1 rounded-[32px] bg-gradient-to-b from-sky-200 to-sky-400 flex flex-col items-center justify-center min-h-[300px] relative overflow-hidden"
      >
        <div className="text-6xl mb-8">🌊</div>
        <div className="text-5xl">🚤</div>
        {alert && (
          <span className="absolute top-1/3 text-4xl font-black text-red-500 animate-pulse">
            跳！
          </span>
        )}
        {!alert && round < goal && (
          <p className="mt-6 text-white font-bold">等待风浪…</p>
        )}
      </button>
    </GameShell>
  )
}

const GAMES = {
  look: LookGame,
  flower: FlowerGame,
  forest: ForestGame,
  kingdom: KingdomGame,
  thunder: ThunderGame,
  stars: StarsGame,
  sleep: SleepGame,
  house: HouseGame,
  bee: BeeGame,
  origin: OriginGame,
  future: FutureGame
}

export default function WorldGame({ world, onClose, onWin }) {
  const Game = GAMES[world.id]
  if (!Game) return null
  return <Game world={world} onClose={onClose} onWin={onWin} />
}
