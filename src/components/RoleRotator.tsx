import { useEffect, useState } from 'react'
import { rotatingRoles } from '../content'
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion'

export function RoleRotator() {
  const reduced = usePrefersReducedMotion()
  const [index, setIndex] = useState(0)

  useEffect(() => {
    if (reduced) {
      setIndex(0)
      return
    }
    const timer = window.setInterval(() => {
      setIndex((current) => (current + 1) % rotatingRoles.length)
    }, 2600)
    return () => window.clearInterval(timer)
  }, [reduced])

  return (
    <p className="role-rotator">
      <span className="sr-only">{rotatingRoles.join(', ')}</span>
      <span className="role-rotator-stage" aria-hidden="true">
        {rotatingRoles.map((role, roleIndex) => (
          <span key={role} className={roleIndex === index ? 'is-active' : undefined}>
            {role}
          </span>
        ))}
      </span>
    </p>
  )
}
