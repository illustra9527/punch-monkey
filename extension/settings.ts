export interface Settings {
  /** 要不要出現在網頁上 */
  on: boolean
  /** true 是整座猿山，false 只有パンチ和娃娃 */
  all: boolean
}
export const load = () => chrome.storage.local.get({ on: true, all: false }) as Promise<Settings>
export const save = (change: Partial<Settings>) => chrome.storage.local.set(change)
