import { MINI_PROGRAM_LINK } from '../config'

export function isWeChat() {
  return /MicroMessenger/i.test(navigator.userAgent || '')
}

export async function copyMiniProgramLink() {
  try {
    await navigator.clipboard.writeText(MINI_PROGRAM_LINK)
    return true
  } catch {
    const ta = document.createElement('textarea')
    ta.value = MINI_PROGRAM_LINK
    ta.style.cssText = 'position:fixed;left:-9999px'
    document.body.appendChild(ta)
    ta.select()
    const ok = document.execCommand('copy')
    document.body.removeChild(ta)
    return ok
  }
}

export function openMiniProgramFallback(onCopied) {
  copyMiniProgramLink().then((ok) => {
    onCopied?.(
      ok
        ? '链接已复制。请在微信聊天框粘贴发送后，点击链接打开「泡泡抽盒机」'
        : '请使用微信打开本页面，或手动搜索小程序「泡泡抽盒机」'
    )
  })
}
