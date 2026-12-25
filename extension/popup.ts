import { load, save } from './settings'

const on = document.querySelector<HTMLInputElement>('#on')!
const scene = document.querySelector<HTMLFieldSetElement>('#scene')!
const choices = [...scene.querySelectorAll('input')]

const now = await load()
on.checked = now.on
scene.disabled = !now.on
for (const c of choices) {
  c.checked = !!c.value === now.all
  c.onchange = () => save({ all: !!c.value })
}
on.onchange = () => { scene.disabled = !on.checked; void save({ on: on.checked }) }
