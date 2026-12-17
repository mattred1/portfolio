import { useSyncExternalStore } from 'react'

const subscribe = () => () => {}

/**
 * `false` during SSR and hydration, `true` once running on the client.
 * Replaces the `useEffect(() => setMounted(true), [])` pattern without a
 * second render pass.
 */
export function useMounted() {
  return useSyncExternalStore(
    subscribe,
    () => true,
    () => false,
  )
}
