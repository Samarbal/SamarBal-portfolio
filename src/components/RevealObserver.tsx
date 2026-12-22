import { useEffect } from 'react'

export function RevealObserver() {
  useEffect(() => {
    const root = document.documentElement
    const media = window.matchMedia('(prefers-reduced-motion: reduce)')

    const showAll = () => {
      document.querySelectorAll('[data-reveal]').forEach((node) => {
        node.classList.add('is-visible')
      })
    }

    if (!('IntersectionObserver' in window) || media.matches) {
      showAll()
      return
    }

    root.classList.add('js-reveal')

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue
          entry.target.classList.add('is-visible')
          observer.unobserve(entry.target)
        }
      },
      { threshold: 0.14, rootMargin: '0px 0px -7% 0px' },
    )

    const observePending = () => {
      document.querySelectorAll('[data-reveal]:not(.is-visible)').forEach((node) => {
        observer.observe(node)
      })
    }

    observePending()
    const mutations = new MutationObserver(observePending)
    mutations.observe(document.body, { childList: true, subtree: true })

    const onMotionChange = () => {
      if (!media.matches) return
      showAll()
      root.classList.remove('js-reveal')
      observer.disconnect()
    }
    media.addEventListener('change', onMotionChange)

    return () => {
      observer.disconnect()
      mutations.disconnect()
      media.removeEventListener('change', onMotionChange)
      root.classList.remove('js-reveal')
    }
  }, [])

  return null
}
