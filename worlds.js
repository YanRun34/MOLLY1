/** 11 段成长旅程 · 统一数据（图片 + 文案 + 人格） */
export const MOLLY_WORLDS = [
  {
    id: 'look',
    icon: '👀',
    title: '看着我',
    emotion: '渴望被理解',
    description: '小时候的你，也曾希望有人真正理解自己。',
    posterQuote: '愿有人看见你沉默背后，那颗从未熄灭的心。',
    color: 'from-[#b7d7ff] to-[#fff1d6]',
    image: '/assets/worlds/look.png',
    typeName: '渴望被理解者',
    series: ['看着我', '第一只MOLLY']
  },
  {
    id: 'flower',
    icon: '🌼',
    title: '花花世界',
    emotion: '理想主义',
    description: '你依然相信世界会重新开花。',
    posterQuote: '即使天空偶尔阴沉，你也相信花会再次盛开。',
    color: 'from-[#ffe7a8] to-[#fff8e6]',
    image: '/assets/worlds/flower.png',
    typeName: '理想主义者',
    series: ['花花世界', '我是蜂子']
  },
  {
    id: 'forest',
    icon: '🌲',
    title: '童年森林',
    emotion: '怀念童年',
    description: '有些记忆，藏在小时候的森林里。',
    posterQuote: '森林深处的童话，是你永远不想走丢的路。',
    color: 'from-[#cfe9c8] to-[#fff8e6]',
    image: '/assets/worlds/forest.png',
    typeName: '童年漫游者',
    series: ['童年森林', '红顶小屋']
  },
  {
    id: 'kingdom',
    icon: '👑',
    title: '我的国度',
    emotion: '自我保护',
    description: '长大后，我们开始建造自己的世界。',
    posterQuote: '在自己的世界里，你就是无可替代的王。',
    color: 'from-[#ffd6d6] to-[#fff3e5]',
    image: '/assets/worlds/kingdom.png',
    typeName: '王国建造者',
    series: ['我的国度', '城堡外的星星']
  },
  {
    id: 'thunder',
    icon: '⛈️',
    title: '一起听打雷',
    emotion: '缺乏安全感',
    description: '长大以后，你是不是越来越害怕下雨天？',
    posterQuote: '雷声再大，也别忘了拥抱心里那个柔软的自己。',
    color: 'from-[#d4d9f8] to-[#fff7e8]',
    image: '/assets/worlds/thunder.png',
    typeName: '雨夜倾听者',
    series: ['一起听打雷', '抱你入睡']
  },
  {
    id: 'stars',
    icon: '⭐',
    title: '城堡外的星星',
    emotion: '孤独幻想',
    description: '你依然喜欢星星与晚风。',
    posterQuote: '你依然喜欢晚风、星星，和那些无人打扰的发呆时刻。',
    color: 'from-[#ffe6af] to-[#fff9ef]',
    image: '/assets/worlds/stars.png',
    typeName: '孤独幻想家',
    series: ['城堡外的星星', '红顶小屋']
  },
  {
    id: 'sleep',
    icon: '🧸',
    title: '抱你入睡',
    emotion: '渴望治愈',
    description: '今天辛苦了。晚安。',
    posterQuote: '今天辛苦了。愿有人轻轻抱住小时候的你。',
    color: 'from-[#cfe0ff] to-[#fff8ef]',
    image: '/assets/worlds/sleep.png',
    typeName: '温柔治愈者',
    series: ['抱你入睡', '红顶小屋']
  },
  {
    id: 'house',
    icon: '🏠',
    title: '红顶小屋',
    emotion: '想回家',
    description: '原来我们一直都在想念某个地方。',
    posterQuote: '原来我们一直都在想念，那座亮着灯的红顶小屋。',
    color: 'from-[#ffd8c7] to-[#fff6ef]',
    image: '/assets/worlds/house.png',
    typeName: '归途旅人',
    series: ['红顶小屋', '童年森林']
  },
  {
    id: 'bee',
    icon: '🐝',
    title: '我是蜂子',
    emotion: '热爱生活',
    description: '请继续保持对世界的热爱。',
    posterQuote: '请继续保持对世界的热爱，像蜂子飞向远方。',
    color: 'from-[#ffe59a] to-[#fff9eb]',
    image: '/assets/worlds/bee.png',
    typeName: '热爱生活家',
    series: ['我是蜂子', '花花世界']
  },
  {
    id: 'origin',
    icon: '🎨',
    title: '第一只MOLLY',
    emotion: '最初的自己',
    description: '那个喜欢画画的小孩，从来没有离开。',
    posterQuote: '那个喜欢画画的小孩，其实从来没有真正离开。',
    color: 'from-[#f8d8a8] to-[#fff7ef]',
    image: '/assets/worlds/origin.png',
    typeName: '最初的小孩',
    series: ['第一只MOLLY', '看着我']
  },
  {
    id: 'future',
    icon: '🌿',
    title: '长大后的自己',
    emotion: '重新出发',
    description: '愿你依然热爱这个世界。',
    posterQuote: '愿你依然热爱这个世界，勇敢驶向下一片海。',
    color: 'from-[#d9f0d7] to-[#fff9ef]',
    image: '/assets/worlds/future.png',
    typeName: '重新出发者',
    series: ['长大后的自己', '花花世界']
  }
]

export const DEFAULT_WORLD_ID = 'stars'

export function getWorldById(id) {
  return MOLLY_WORLDS.find((w) => w.id === id) || MOLLY_WORLDS.find((w) => w.id === DEFAULT_WORLD_ID)
}

/** 根据浏览记录选海报：最常浏览优先；并列时取最近浏览；未浏览则随机 */
export function resolvePosterWorldId(visitCounts, lastWorldId) {
  const visited = Object.entries(visitCounts).filter(([, count]) => count > 0)

  if (visited.length > 0) {
    const max = Math.max(...visited.map(([, count]) => count))
    const tops = visited.filter(([, count]) => count === max).map(([id]) => id)
    if (tops.includes(lastWorldId)) return lastWorldId
    return tops[0]
  }

  if (lastWorldId && getWorldById(lastWorldId)) return lastWorldId

  return MOLLY_WORLDS[Math.floor(Math.random() * MOLLY_WORLDS.length)].id
}
