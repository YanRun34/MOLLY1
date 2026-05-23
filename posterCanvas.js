function loadImage(src) {
  return new Promise((resolve, reject) => {
    const img = new Image()
    img.crossOrigin = 'anonymous'
    img.onload = () => resolve(img)
    img.onerror = () => reject(new Error('图片加载失败'))
    img.src = src
  })
}

function wrapText(ctx, text, x, y, maxWidth, lineHeight) {
  const chars = [...text]
  let line = ''
  let cy = y

  for (const ch of chars) {
    const test = line + ch
    if (ctx.measureText(test).width > maxWidth && line) {
      ctx.fillText(line, x, cy)
      line = ch
      cy += lineHeight
    } else {
      line = test
    }
  }
  if (line) ctx.fillText(line, x, cy)
  return cy + lineHeight
}

function roundRect(ctx, x, y, width, height, radius) {
  ctx.beginPath()
  ctx.moveTo(x + radius, y)
  ctx.lineTo(x + width - radius, y)
  ctx.quadraticCurveTo(x + width, y, x + width, y + radius)
  ctx.lineTo(x + width, y + height - radius)
  ctx.quadraticCurveTo(x + width, y + height, x + width - radius, y + height)
  ctx.lineTo(x + radius, y + height)
  ctx.quadraticCurveTo(x, y + height, x, y + height - radius)
  ctx.lineTo(x, y + radius)
  ctx.quadraticCurveTo(x, y, x + radius, y)
  ctx.closePath()
}

function coverDraw(ctx, img, dx, dy, dw, dh) {
  const ir = img.width / img.height
  const dr = dw / dh
  let sx = 0
  let sy = 0
  let sw = img.width
  let sh = img.height

  if (ir > dr) {
    sw = img.height * dr
    sx = (img.width - sw) / 2
  } else {
    sh = img.width / dr
    sy = (img.height - sh) / 2
  }

  ctx.drawImage(img, sx, sy, sw, sh, dx, dy, dw, dh)
}

export async function createPersonalityPoster(world) {
  const w = 750
  const h = 1334
  const canvas = document.createElement('canvas')
  canvas.width = w
  canvas.height = h
  const ctx = canvas.getContext('2d')

  const img = await loadImage(world.image)
  const photoH = 820

  coverDraw(ctx, img, 0, 0, w, photoH)

  const fade = ctx.createLinearGradient(0, photoH - 200, 0, photoH + 40)
  fade.addColorStop(0, 'rgba(0,0,0,0)')
  fade.addColorStop(1, 'rgba(15,12,8,0.85)')
  ctx.fillStyle = fade
  ctx.fillRect(0, photoH - 200, w, 240)

  ctx.fillStyle = '#fff9ef'
  ctx.fillRect(0, photoH, w, h - photoH)

  ctx.textAlign = 'center'
  ctx.fillStyle = 'rgba(255,255,255,0.95)'
  ctx.font = '500 20px system-ui, sans-serif'
  ctx.fillText('MOLLY 20TH ANNIVERSARY', w / 2, photoH - 52)

  ctx.fillStyle = '#ffffff'
  ctx.font = 'bold 40px system-ui, "PingFang SC", "Microsoft YaHei", sans-serif'
  ctx.fillText(world.title, w / 2, photoH - 8)

  ctx.textAlign = 'left'
  ctx.fillStyle = '#d59a44'
  ctx.font = '500 20px system-ui, sans-serif'
  ctx.fillText('YOUR MOLLY TYPE', 56, photoH + 56)

  ctx.fillStyle = '#2b2b2b'
  ctx.font = 'bold 48px system-ui, "PingFang SC", "Microsoft YaHei", sans-serif'
  ctx.fillText(world.typeName, 56, photoH + 118)

  ctx.fillStyle = '#666'
  ctx.font = '30px system-ui, "PingFang SC", "Microsoft YaHei", sans-serif'
  let y = wrapText(ctx, world.posterQuote, 56, photoH + 178, w - 112, 46)

  ctx.fillStyle = '#999'
  ctx.font = '26px system-ui, sans-serif'
  y = wrapText(ctx, world.description, 56, y + 8, w - 112, 40)

  ctx.fillStyle = '#fff7e8'
  ctx.strokeStyle = '#ffe2a8'
  ctx.lineWidth = 2
  const boxY = y + 24
  roundRect(ctx, 48, boxY, w - 96, 120, 24)
  ctx.fill()
  ctx.stroke()

  ctx.fillStyle = '#555'
  ctx.font = '26px system-ui, sans-serif'
  ctx.fillText(`推荐：${world.series.join(' · ')}`, 72, boxY + 48)

  ctx.textAlign = 'center'
  ctx.fillStyle = '#d59a44'
  ctx.font = '24px system-ui, sans-serif'
  ctx.fillText('和MOLLY一起 · 找回小时候的自己', w / 2, h - 48)

  return canvas.toDataURL('image/png')
}
