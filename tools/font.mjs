// 從俐方體 11 號（Cubic 11）取出用到的字，存到 src/font/。bubble 只有紀念文字，給套件用
// 用法：node tools/font.mjs（pnpm build 會自動先跑）
import { globSync, readFileSync, writeFileSync } from 'node:fs'
import subset from 'subset-font'

const full = readFileSync('tools/font/Cubic_11.woff2')
const save = async (name, files, extra = '') => {
  const text = globSync(files).map(f => readFileSync(f, 'utf8')).join('') + extra
  const font = await subset(full, [...new Set(text)].filter(c => c >= ' ').join(''), { targetFormat: 'woff2' })
  writeFileSync(`src/font/${name}.woff2`, font)
  console.log('字型', name, (font.length / 1024).toFixed(1), 'KB')
}
await save('page', ['index.html', 'src/*.ts', 'extension/*.html'], Array.from({ length: 95 }, (_, i) => String.fromCharCode(32 + i)).join(''))
await save('bubble', ['src/bubble.ts'])
