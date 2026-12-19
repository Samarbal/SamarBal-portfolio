import { useEffect, useRef, useState } from 'react'
import { prefersReducedMotion } from '../hooks/usePrefersReducedMotion'

export function CountUp({ value, duration = 1100 }: { value: number; duration?: number }) {
  const ref = useRef<HTMLSpanElement>(null)
  const [shown, setShown] = useState(() => (typeof window !== 'undefined' && prefersReducedMotion() ? value : 0))

  useEffect(() => {
    const node = ref.current
    if (!node) return

    if (prefersReducedMotion() || !('IntersectionObserver' in window)) {
      setShown(value)
      return
    }

    let started = false
    let frame = 0
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry?.isIntersecting || started) return
        started = true
        observer.disconnect()
        const start = performance.now()
        const tick = (now: number) => {
          const progress = Math.min(1, (now - start) / duration)
          const eased = 1 - (1 - progress) ** 3
          setShown(Math.round(value * eased))
          if (progress < 1) frame = window.requestAnimationFrame(tick)
        }
        frame = window.requestAnimationFrame(tick)
      },
      { threshold: 0.45 },
    )

    observer.observe(node)
    return () => {
      observer.disconnect()
      window.cancelAnimationFrame(frame)
    }
  }, [duration, value])

  return <span ref={ref}>{shown}</span>
}
