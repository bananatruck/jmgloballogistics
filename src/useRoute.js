import { useEffect, useState } from 'react'
import { meta } from './meta'
import { paths } from './paths'

/** The page for an address, or '404' if there is none. */
export function routeFor(pathname) {
  const path = pathname.replace(/\/+$/, '') || '/'
  return paths[path] ? path : '404'
}

export function useRoute(initial) {
  const [route, setRoute] = useState(initial)
  useEffect(() => {
    const update = () => setRoute(routeFor(window.location.pathname))
    window.addEventListener('popstate', update)
    return () => window.removeEventListener('popstate', update)
  }, [])
  useEffect(() => { document.title = meta[route].title }, [route])
  const navigate = (path) => {
    if (path === route) {
      window.scrollTo({ top: 0, behavior: 'smooth' })
      return
    }
    window.history.pushState({}, '', path)
    setRoute(path)
    window.scrollTo({ top: 0, behavior: 'instant' })
    // Moves the keyboard and screen readers to the new page.
    requestAnimationFrame(() => document.getElementById('main')?.focus({ preventScroll: true }))
  }
  return [route, navigate]
}
