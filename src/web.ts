import { loadArt } from './art'
import sheet from './art/sheet.json'
import { createBubble } from './bubble'
import { play } from './stage'
import { TALL } from './zoo'

const get = <T extends HTMLElement>(id: string) => document.getElementById(id) as T
const view = get('view'), canvas = get<HTMLCanvasElement>('zoo'), punch = get<HTMLButtonElement>('punch')
const WORLD = 480 // 整座猿山有幾格寬，和背景圖一樣

// ---- 鏡頭：跟著パンチ走，手指滑動後先讓你看四秒 ----
let target: number | undefined, free = 0
const calm = matchMedia('(prefers-reduced-motion: reduce)')
const rest = () => { free = performance.now() + 4000 }
for (const e of ['pointerdown', 'touchmove', 'wheel'] as const) view.addEventListener(e, rest, { passive: true })
let x = -1
function camera(now: number) {
  requestAnimationFrame(camera)
  if (target === undefined || view.scrollWidth <= view.clientWidth) return
  if (now < free) { x = view.scrollLeft; return }
  const to = Math.max(0, Math.min(view.scrollWidth - view.clientWidth, target - view.clientWidth / 2))
  x = x < 0 || calm.matches ? to : x + (to - x) * .05
  view.scrollLeft = Math.round(x)
}
requestAnimationFrame(camera)

// ---- 猿山 ----
const bubble = createBubble(canvas.parentElement!)
let note = false
punch.onpointerenter = punch.onfocus = punch.onclick = () => { note = true }
punch.onpointerleave = e => { if (e.pointerType === 'mouse') note = false }
punch.onblur = () => { note = false }
addEventListener('pointerdown', e => { if (e.target !== punch) note = false })

// 網址加 ?feed 可以直接看餵食，不用等到時間
const ahead = new URLSearchParams(location.search).has('feed') ? (11 * 3600 - (Date.now() / 1000 + 8 * 3600) % 86400) * 1000 : 0
void play(canvas, {
  size() {
    const s = Math.max(2, Math.ceil(innerWidth / WORLD), Math.round(innerHeight / 270))
    document.documentElement.style.setProperty('--s', `${s}`)
    return [WORLD, s]
  },
  show: { rocks: true, others: true, ball: true, keeper: true },
  hold: () => note,
  ahead,
  moved(at) {
    punch.hidden = !at
    target = at?.x
    if (!at) { note = false; return bubble.hide() }
    const s = parseInt(canvas.style.width) / WORLD, up = at.y - TALL * s
    punch.style.transform = `translate(${Math.round(at.x)}px, ${Math.round(up)}px)`
    if (note) bubble.place(at.x, up - 21 * s, view.scrollLeft, view.scrollLeft + view.clientWidth); else bubble.hide()
  },
})

// ---- 年表：每件事旁邊放一格パンチ，圖從動作圖裡剪出來 ----
void loadArt().then(({ zoo }) => {
  const { size, cols } = sheet, frames: Record<string, number[]> = sheet.frames, top = 13
  for (const c of document.querySelectorAll<HTMLCanvasElement>('.history canvas')) {
    const f = frames[c.dataset.pose!]![0]!
    c.width = size
    c.height = size - top
    c.getContext('2d')!.drawImage(zoo, -(f % cols) * size, -Math.floor(f / cols) * size - top)
  }
})

// ---- 視窗 ----
for (const b of document.querySelectorAll<HTMLElement>('[data-open]')) b.onclick = () => get<HTMLDialogElement>(b.dataset.open!).showModal()
for (const d of document.querySelectorAll('dialog')) d.onclick = (e) => { if (e.target === d || (e.target as Element).closest('[data-close]')) d.close() }
if (location.hash === '#history') get<HTMLDialogElement>('history').showModal() // 套件的設定視窗會直接連到年表
