import { useEffect, useState } from 'react'

function ler() {
  const h = window.location.hash.replace(/^#/, '') || '/'
  const [path] = h.split('?')
  return path.split('/').filter(Boolean)
}

export function useRoute() {
  const [parts, setParts] = useState(ler)
  useEffect(() => {
    const on = () => {
      setParts(ler())
      window.scrollTo({ top: 0, behavior: 'instant' in window ? 'instant' : 'auto' })
    }
    window.addEventListener('hashchange', on)
    return () => window.removeEventListener('hashchange', on)
  }, [])
  return parts
}

export function go(path) {
  window.location.hash = path
}
