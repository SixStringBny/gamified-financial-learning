import { registerSW } from 'virtual:pwa-register'

let updateServiceWorker: ((reloadPage?: boolean) => Promise<void>) | null = null

export function registerPwa(onNeedRefresh: () => void): void {
  if (updateServiceWorker) return
  updateServiceWorker = registerSW({
    immediate: true,
    onNeedRefresh() {
      onNeedRefresh()
    }
  })
}

export function applyPwaUpdate(): void {
  if (updateServiceWorker) {
    void updateServiceWorker(true)
  } else {
    window.location.reload()
  }
}
