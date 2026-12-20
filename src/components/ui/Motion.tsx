'use client'

import { motion } from 'motion/react'
import { type ReactNode, useSyncExternalStore } from 'react'

const preference = '(prefers-reduced-motion: reduce)'
function subscribe(callback: () => void) {
  const query = window.matchMedia(preference)
  query.addEventListener('change', callback)
  return () => query.removeEventListener('change', callback)
}

// Keep server output readable. Stop motion if the setting changes mid-page.
export function useQuietMotion() {
  return useSyncExternalStore(
    subscribe,
    () => window.matchMedia(preference).matches,
    () => false,
  )
}

type Props = {
  as?: 'li' | 'div' | 'header' | 'h1' | 'article' | 'section' | 'ul'
  className?: string
  delay?: number
  children: ReactNode
  id?: string
}

export function Reveal({ as = 'div', delay = 0, ...props }: Props) {
  const Element = motion[as]
  const quiet = useQuietMotion()
  return (
    <Element
      {...props}
      initial={false}
      whileInView={quiet ? undefined : { y: [14, 0], opacity: [0.55, 1] }}
      viewport={{ once: true, amount: 'some' }}
      transition={{
        duration: quiet ? 0 : 0.3,
        delay,
        ease: [0.22, 1, 0.36, 1],
      }}
    />
  )
}
