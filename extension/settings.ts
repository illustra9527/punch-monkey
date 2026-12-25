import type { Show } from '../src/zoo'

/** on 是要不要出現在網頁上。其他的打勾才會出現，剛裝好只有パンチ和娃娃 */
export interface Settings extends Show { on: boolean }
// 用 local 不用 sync：設定只留在這台電腦，不會跟著 Google 帳號上傳
export const load = () => chrome.storage.local.get({ on: true, rocks: false, others: false, ball: false, keeper: false }) as Promise<Settings>
export const save = (change: Partial<Settings>) => chrome.storage.local.set(change)
