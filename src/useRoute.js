import { useEffect, useState } from 'react'
import { paths } from './paths'

export function useRoute() {
  const cleanPath = () => {
    const path = window.location.pathname.replace(/\/+$/, '') || '/'
    return paths[path] ? path : '/'
  }
  const [route, setRoute] = useState(cleanPath)
  const [transitioning, setTransitioning] = useState(false)
  useEffect(() => {
    const update = () => setRoute(cleanPath())
    window.addEventListener('popstate', update)
    return () => window.removeEventListener('popstate', update)
  }, [])
  const navigate = (path) => {
    if (path === route) {
      window.scrollTo({ top: 0, behavior: 'smooth' })
      return
    }
    const commit = () => {
      window.history.pushState({}, '', path)
      setRoute(path)
      window.scrollTo({ top: 0 })
    }
    if (document.startViewTransition) {
      setTransitioning(true)
      const transition = document.startViewTransition(commit)
      transition.finished.finally(() => setTransitioning(false))
    } else {
      setTransitioning(true)
      commit()
      requestAnimationFrame(() => {
        requestAnimationFrame(() => setTransitioning(false))
      })
    }
  }
  return [route, navigate, transitioning]
}
