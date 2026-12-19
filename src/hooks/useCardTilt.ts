import { useEffect, useRef } from 'react'

export function useCardTilt<T extends HTMLElement>() {
  const ref = useRef<T>(null)

  useEffect(() => {
    const node = ref.current
    if (!node) return

    const finePointer = window.matchMedia('(pointer: fine)')
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)')
    if (!finePointer.matches || reducedMotion.matches) return

    let frame = 0

    const onMove = (event: PointerEvent) => {
      if (event.pointerType !== 'mouse') return
      window.cancelAnimationFrame(frame)
      frame = window.requestAnimationFrame(() => {
        const rect = node.getBoundingClientRect()
        const px = rect.width === 0 ? 0.5 : (event.clientX - rect.left) / rect.width
        const py = rect.height === 0 ? 0.5 : (event.clientY - rect.top) / rect.height
        node.style.setProperty('--rx', `${((0.5 - py) * 7).toFixed(2)}deg`)
        node.style.setProperty('--ry', `${((px - 0.5) * 9).toFixed(2)}deg`)
        node.style.setProperty('--sx', `${(px * 100).toFixed(2)}%`)
        node.style.setProperty('--sy', `${(py * 100).toFixed(2)}%`)
        node.classList.add('is-tilting')
      })
    }

    const onLeave = () => {
      window.cancelAnimationFrame(frame)
      node.style.setProperty('--rx', '0deg')
      node.style.setProperty('--ry', '0deg')
      node.classList.remove('is-tilting')
    }

    node.addEventListener('pointermove', onMove)
    node.addEventListener('pointerleave', onLeave)
    return () => {
      window.cancelAnimationFrame(frame)
      node.removeEventListener('pointermove', onMove)
      node.removeEventListener('pointerleave', onLeave)
    }
  }, [])

  return ref
}
