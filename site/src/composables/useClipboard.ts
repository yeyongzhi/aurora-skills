import { toast } from 'vue-sonner'

function fallbackCopy(text: string): boolean {
  const textarea = document.createElement('textarea')
  textarea.value = text
  textarea.setAttribute('readonly', '')
  textarea.style.position = 'fixed'
  textarea.style.opacity = '0'
  textarea.style.pointerEvents = 'none'
  document.body.append(textarea)
  textarea.select()
  try {
    return document.execCommand('copy')
  } catch {
    return false
  } finally {
    textarea.remove()
  }
}

/** 写入剪贴板，失败时弹出统一错误提示；返回是否成功。 */
export async function copyText(content: string): Promise<boolean> {
  try {
    if (navigator.clipboard?.writeText) {
      try {
        await navigator.clipboard.writeText(content)
      } catch {
        if (!fallbackCopy(content)) throw new Error('clipboard unavailable')
      }
    } else if (!fallbackCopy(content)) {
      throw new Error('clipboard unavailable')
    }
    return true
  } catch {
    toast.error('复制失败', { description: '浏览器没有授予剪贴板访问权限。' })
    return false
  }
}
