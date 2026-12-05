import { onMounted, onUnmounted, ref } from 'vue'
import { checkStageStatus } from '../api/arg.js'

export function useStageStatus(stage, onStatus, enabled = true) {
  const status = ref(null)
  let timer
  let controller
  let active = true
  let busy = false

  async function refresh() {
    if (busy || !active) return
    busy = true
    controller = new AbortController()
    try {
      const value = await checkStageStatus(stage, AbortSignal.any([controller.signal, AbortSignal.timeout(12000)]))
      if (active) {
        status.value = value
        onStatus?.(value)
      }
    } catch { /* Keep the page still while the connection recovers. */ }
    finally { busy = false }
  }

  onMounted(() => {
    if (!enabled) return
    refresh()
    timer = setInterval(refresh, 5000)
  })
  onUnmounted(() => {
    active = false
    clearInterval(timer)
    controller?.abort()
  })
  return status
}
