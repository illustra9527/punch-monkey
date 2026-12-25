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
