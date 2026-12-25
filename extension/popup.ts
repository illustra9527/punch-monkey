import { type Settings, load, save } from './settings'

const more = document.querySelector<HTMLFieldSetElement>('#more')!
const now = await load()
more.disabled = !now.on
for (const box of document.querySelectorAll('input')) {
  const name = box.id as keyof Settings // 每個勾選框的 id 就是設定的名字
  box.checked = now[name]
  box.onchange = () => {
    if (name === 'on') more.disabled = !box.checked
    void save({ [name]: box.checked })
  }
}

// 問目前這一頁他在不在。沒有回應，就是 Chrome 不讓套件進去的頁面，或還沒重新整理
const [tab] = await chrome.tabs.query({ active: true, currentWindow: true })
const here = await chrome.tabs.sendMessage(tab!.id!, 'here?').catch(() => false)
document.querySelector<HTMLElement>('#away')!.hidden = !!here
