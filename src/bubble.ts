/** 紀念文字的泡泡，貼在 parent 的底部。place 把它放在 (x, y) 正上方，y 從底部算、往上是負的，靠近邊緣時泡泡往內移，尖角還是指著パンチ */
export function createBubble(parent: Node) {
  const box = document.createElement('div')
  box.className = 'bubble'
  box.hidden = true
  box.append('僅此紀念世界的小天使 パンチ', document.createElement('br'), '2025.7-2026.12')
  parent.appendChild(box)
  return {
    place(x: number, y: number, left: number, right: number) {
      box.hidden = false
      const w = box.offsetWidth, at = Math.round(Math.max(left + 8, Math.min(right - w - 8, x - w / 2)))
      box.style.transform = `translate(${at}px, ${Math.round(y - 14)}px)`
      box.style.setProperty('--tip', `${Math.round(x - at)}px`)
    },
    hide() { box.hidden = true },
  }
}
