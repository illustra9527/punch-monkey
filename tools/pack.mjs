// 打包 Chrome 套件：先輸出到 dist-chrome/（開發時可以直接載入），再壓成 dist/punch-monkey-chrome.zip 給人下載
// 用法：node tools/pack.mjs（pnpm build 會自動跑）
import { execFileSync } from 'node:child_process'
import { cpSync, readFileSync, rmSync, statSync, writeFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { build } from 'vite'

const out = resolve('dist-chrome'), zip = resolve('dist/punch-monkey-chrome.zip')
const shared = { configFile: false, publicDir: false, logLevel: 'warn' }
rmSync(out, { recursive: true, force: true })
await build({ ...shared, build: { outDir: out, lib: { entry: 'extension/content.ts', formats: ['iife'], name: 'punch', fileName: () => 'content.js' } } })
await build({ ...shared, root: 'extension', base: './', build: { outDir: out, emptyOutDir: false, modulePreload: { polyfill: false }, rollupOptions: { input: 'extension/popup.html' } } })
const manifest = JSON.parse(readFileSync('extension/manifest.json', 'utf8'))
manifest.version = JSON.parse(readFileSync('package.json', 'utf8')).version
writeFileSync(`${out}/manifest.json`, JSON.stringify(manifest, null, 2) + '\n')
for (const size of Object.keys(manifest.icons)) cpSync(`public/icon-${size}.png`, `${out}/icon-${size}.png`)

// 檔案直接放在壓縮檔最外層，解壓縮後選那個資料夾就好，不用再往裡面找
rmSync(zip, { force: true })
execFileSync('zip', ['-qrX', zip, '.', '-x', '.DS_Store'], { cwd: out })
console.log('套件', manifest.version, (statSync(zip).size / 1024).toFixed(0), 'KB')
