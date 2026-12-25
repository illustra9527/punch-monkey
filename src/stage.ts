import { loadArt } from './art'
import { TALL, type Show, createZoo } from './zoo'

interface Options {
  /** 畫面有幾格寬、一格放大幾倍 */
  size: () => [cells: number, scale: number]
  /** 滑鼠在パンチ上面時，他會停下來 */
  hold: () => boolean
  /** パンチ在畫布上的位置（px），不在就是 undefined */
  moved: (at?: { x: number, y: number }) => void
  show: Show
  shadow?: string
  /** 把時間往前撥幾毫秒，用來直接看餵食 */
  ahead?: number
}

/** 在畫布上演猿山，回傳停止的函式 */
export async function play(canvas: HTMLCanvasElement, { size, hold, moved, show, shadow, ahead = 0 }: Options) {
  const art = await loadArt(), ctx = canvas.getContext('2d')!
  const calm = matchMedia('(prefers-reduced-motion: reduce)')
  let scene: ReturnType<typeof createZoo>, cells = 0, scale = 0, before = 0, id = 0

  function step(dt: number) {
    scene.update(Date.now() + ahead, dt, hold())
    const at = scene.where()
    moved(at && { x: at.x * scale, y: at.y * scale })
  }
  function build() {
    const [c, s] = size()
    if (c === cells && s === scale) return // 手機的網址列縮起來也會觸發 resize，寬度沒變就不用重來
    [cells, scale] = [c, s]
    canvas.width = cells
    canvas.height = TALL
    canvas.style.width = `${cells * scale}px`
    canvas.style.height = `${TALL * scale}px`
    scene = createZoo(ctx, art, cells, show, shadow)
    step(0)
  }
  function loop(now: number) {
    id = requestAnimationFrame(loop)
    if (now - before < 45) return // 一秒約 20 格就好
    const dt = Math.min(.1, (now - before) / 1000)
    before = now
    if (!calm.matches) step(dt)
  }
  build()
  addEventListener('resize', build)
  id = requestAnimationFrame(loop)
  return () => { cancelAnimationFrame(id); removeEventListener('resize', build) }
}
