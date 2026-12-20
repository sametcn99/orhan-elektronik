'use client'

import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { type ComponentProps, useEffect, useRef } from 'react'
import { preconnect } from 'react-dom'

type Props = ComponentProps<typeof Link> & { href: string }

// Avoid fetching every detail page when the horizontal rail enters the viewport.
export function IntentLink({ href, onFocus, ...props }: Props) {
  const router = useRouter()
  const pending = useRef<number | undefined>(undefined)
  const target = href.split('#')[0]
  const contact = href === '/iletisim'
  const cancel = () => window.clearTimeout(pending.current)
  useEffect(() => cancel, [])
  function prepare() {
    cancel()
    if (
      !target ||
      target === window.location.pathname ||
      (navigator as Navigator & { connection?: { saveData?: boolean } })
        .connection?.saveData
    )
      return
    if (contact)
      preconnect('https://tiles.openfreemap.org', { crossOrigin: 'anonymous' })
    else router.prefetch(target)
  }
  return (
    <Link
      {...props}
      href={href}
      prefetch={false}
      onPointerEnter={(event) => {
        if (event.pointerType === 'mouse')
          pending.current = window.setTimeout(prepare, 150)
      }}
      onPointerLeave={cancel}
      onBlur={cancel}
      onFocus={(event) => {
        onFocus?.(event)
        if (event.currentTarget.matches(':focus-visible')) prepare()
      }}
    />
  )
}
