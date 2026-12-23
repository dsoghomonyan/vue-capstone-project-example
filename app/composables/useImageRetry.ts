import type { MaybeRefOrGetter } from 'vue'

/** Use `attempt` as the image key: a new key makes the browser request it again. */
export function useImageRetry(src: MaybeRefOrGetter<string>) {
  const attempt = ref(0)
  let timer: ReturnType<typeof setTimeout> | undefined

  function retry() {
    const delay = RETRY_DELAYS_MS[attempt.value]
    if (delay === undefined) return
    clearTimeout(timer)
    timer = setTimeout(() => attempt.value++, delay)
  }

  watch(
    () => toValue(src),
    () => {
      clearTimeout(timer)
      attempt.value = 0
    },
  )
  onScopeDispose(() => clearTimeout(timer))

  return { attempt, retry }
}
