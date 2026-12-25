// 在網頁最下面疊一層透明的畫布。滑鼠點得穿過去，不會讀取或改動網頁的內容
import { bytes } from '../src/art'
import { createBubble } from '../src/bubble'
import bubbleCss from '../src/bubble.css?inline'
import font from '../src/font/bubble.woff2?inline'
import { play } from '../src/stage'
import { type Show, TALL } from '../src/zoo'
import css from './content.css?inline'
import { load } from './settings'

const SCALE = 3
let close = () => {}
let turn = 0 // 設定連續改了好幾次時，只留最後一次

function open(show: Show) {
  const host = document.createElement('punch-monkey'), root = host.attachShadow({ mode: 'closed' })
  const style = new CSSStyleSheet(), canvas = document.createElement('canvas'), sky = document.createElement('div')
  style.replaceSync(css + bubbleCss)
  root.adoptedStyleSheets = [style]
  sky.className = 'sky'
  sky.style.height = `${TALL * SCALE}px`
  root.append(canvas, sky)
  document.documentElement.append(host)

  const bubble = createBubble(sky)
  let mouse: [x: number, y: number] | undefined, note = false
  const follow = (e: PointerEvent) => { mouse = [e.clientX, e.clientY] }
  const leave = () => { mouse = undefined }
  addEventListener('pointermove', follow, { capture: true, passive: true })
  document.documentElement.addEventListener('pointerleave', leave)

  const width = () => document.documentElement.clientWidth
  const stop = play(canvas, {
    size: () => [Math.ceil(width() / SCALE), SCALE],
    show,
    shadow: 'rgb(0 0 0 / .22)',
    hold: () => note,
    moved(at) {
      const y = at && mouse && mouse[1] - (innerHeight - TALL * SCALE)
      note = !!at && !!mouse && Math.abs(mouse[0] - at.x) < 12 * SCALE && y! < at.y && y! > at.y - 20 * SCALE
      if (note) bubble.place(at!.x, at!.y - (TALL + 21) * SCALE, 0, width()); else bubble.hide()
    },
  })
  return () => {
    void stop.then(s => s())
    removeEventListener('pointermove', follow, { capture: true })
    document.documentElement.removeEventListener('pointerleave', leave)
    host.remove()
  }
}

async function refresh() {
  const mine = ++turn, { on, ...show } = await load()
  if (mine !== turn) return
  close()
  close = on ? open(show) : () => {}
}

if (document.contentType === 'text/html') {
  document.fonts.add(new FontFace('Cubic', bytes(font)))
  void refresh()
  chrome.storage.onChanged.addListener(() => void refresh())
  chrome.runtime.onMessage.addListener((_, __, reply) => reply(true)) // 設定視窗會問：你在這一頁嗎？
}
