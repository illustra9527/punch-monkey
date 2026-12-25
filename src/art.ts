import mountain from './art/mountain.png?inline'
import swing from './art/swing.png?inline'
import zoo from './art/zoo.png?inline'

// 圖直接包進程式裡：和程式永遠是同一版，套件也不用去下載，網站的安全設定擋不到
export const bytes = (url: string) => Uint8Array.from(atob(url.slice(url.indexOf(',') + 1)), c => c.charCodeAt(0))
const image = (url: string) => createImageBitmap(new Blob([bytes(url)], { type: 'image/png' }))

export async function loadArt() {
  const [a, b, c] = await Promise.all([image(zoo), image(mountain), image(swing)])
  return { zoo: a, mountain: b, swing: c }
}
