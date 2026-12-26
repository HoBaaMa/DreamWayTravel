import { useSyncExternalStore } from 'react'

// One comparison selection shared by every page. Persisted per browser session so it
// survives navigation and reloads, without pretending to be a saved account feature.
const KEY = 'dw-compare'
export const COMPARE_MAX = 4

const read = (): string[] => {
  try {
    const v = JSON.parse(sessionStorage.getItem(KEY) ?? '[]')
    return Array.isArray(v) ? v.filter((x): x is string => typeof x === 'string').slice(0, COMPARE_MAX) : []
  } catch {
    return []
  }
}

let ids: string[] = read()
const listeners = new Set<() => void>()

function set(next: string[]) {
  ids = next
  try {
    sessionStorage.setItem(KEY, JSON.stringify(ids))
  } catch {
    /* storage unavailable: keep in memory */
  }
  listeners.forEach((l) => l())
}

const subscribe = (l: () => void) => {
  listeners.add(l)
  return () => listeners.delete(l)
}

export const compareActions = {
  toggle(slug: string) {
    if (ids.includes(slug)) set(ids.filter((x) => x !== slug))
    else if (ids.length < COMPARE_MAX) set([...ids, slug])
  },
  remove: (slug: string) => set(ids.filter((x) => x !== slug)),
  clear: () => set([]),
}

export function useCompare() {
  const selected = useSyncExternalStore(subscribe, () => ids, () => ids)
  return {
    ids: selected,
    has: (slug: string) => selected.includes(slug),
    isFull: selected.length >= COMPARE_MAX,
    ...compareActions,
  }
}
