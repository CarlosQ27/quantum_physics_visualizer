import { useSyncExternalStore } from 'react'
import { problems } from '../problems/catalog'

function subscribe(callback: () => void) {
  window.addEventListener('hashchange', callback)
  return () => window.removeEventListener('hashchange', callback)
}

export function readRoute(hash: string) {
  const path = hash.slice(1)
  if (path === '' || path === '/') return { page: 'catalog' } as const
  if (path === '/proyecto') return { page: 'project' } as const
  const problem = problems.find(item => path === '/problemas/' + item.id)
  if (problem) return { page: 'problem', problem } as const
  return { page: 'missing' } as const
}

export function useRoute() {
  const hash = useSyncExternalStore(subscribe, () => window.location.hash)
  return readRoute(hash)
}

export const problemLink = (id: string) => '#/problemas/' + id
