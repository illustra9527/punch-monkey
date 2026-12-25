// 畫圖示：パンチ的臉。小張給 Chrome 套件，背景透明；大張給手機主畫面，背景是天空和草地
// 用法：node tools/icon.mjs，會寫出 public/icon-*.png
import { writeFileSync } from 'node:fs'
import { png, rig } from './pixel.mjs'

const FUR = ['#40342a', '#5e4e3e', '#80705a'], FACE = ['#cf8478', '#eda99b', '#f9cdbf'], EAR = ['#b86f63', '#dc968a', '#eda99b'], DARK = '#17110d'

// 在 S x S 的格子裡畫臉，k 是臉的大小
function face(S, k) {
  const { sheet, ell, limb, set, frame } = rig(S), c = (S - 1) / 2, y = c + k * .06
  frame('face', () => {
    for (const d of [-1, 1]) { ell(c + d * k * .84, y + k * .1, k * .26, k * .3, FUR); ell(c + d * k * .86, y + k * .12, k * .14, k * .18, EAR) }
    for (const d of [-1, 0, 1]) limb([[c + d * k * .16, y - k * .7], [c + d * k * .34, y - k * 1.02]], Math.max(.6, k * .09), FUR) // 翹起來的頭毛
    ell(c, y, k * .86, k * .84, FUR, { edge: FUR[0] })
    for (const d of [-1, 1]) ell(c + d * k * .28, y - k * .02, k * .32, k * .34, FACE)
    ell(c, y + k * .34, k * .5, k * .42, FACE)
    const w = k > 9 ? 3 : 1, h = k > 9 ? 4 : 2, l = Math.round(c - k * .3 - w / 2), t = Math.round(y - k * .08) // 眼睛一格一格放，左右才會對稱
    for (const x of [l, S - l - w]) {
      for (let i = 0; i < w * h; i++) if (w < 3 || ![0, 2, 9, 11].includes(i)) set(x + i % w, t + Math.floor(i / w), DARK)
      if (w > 1) set(x, t + 1, '#ffffff')
    }
    if (k > 9) for (const x of [S / 2 - 2, S / 2 + 1]) set(x, y + k * .34, FACE[0])
    limb([[c - k * .16, y + k * .54], [c + k * .16, y + k * .54]], .5, [FACE[0], FACE[0], FACE[0]])
  })
  return (x, y) => sheet[0][1][y * S + x]
}
const save = (size, S, k, back) => {
  const at = face(S, k), n = size / S
  writeFileSync(new URL(`../public/icon-${size}.png`, import.meta.url), png(size, size, (x, y) => { x = Math.floor(x / n); y = Math.floor(y / n); return at(x, y) ?? back?.(x, y, S) }))
}
save(16, 16, 6.6); save(32, 32, 14.4); save(48, 24, 10.8); save(128, 32, 14.4)
const meadow = (x, y, S) => (y > S * .72 + Math.sin(x / S * 5) * 1.2 ? ((x + y) % 2 && y < S * .78 ? '#66b226' : '#4c9a1f') : y > S * .5 && (x + y) % 2 ? '#7ab1f4' : '#5c9bee')
save(180, 36, 12.4, meadow); save(192, 32, 11, meadow); save(512, 32, 11, meadow)
console.log('圖示畫好了')
