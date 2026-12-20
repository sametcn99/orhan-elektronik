'use client'

import { usePathname } from 'next/navigation'
import type { ComponentProps } from 'react'
import { IntentLink } from './IntentLink'

type Props = Omit<ComponentProps<'a'>, 'href'> & { section: string }

export function HomeSectionLink({ section, children, ...props }: Props) {
  const home = usePathname() === '/'
  const hash = `#${section}`

  return (
    <IntentLink
      {...props}
      href={home ? hash : `/${hash}`}
      scroll={false}
      onNavigate={(event) => {
        // On a new page the sticky services row must be measured first.
        if (!home) return
        // A second click should scroll back without a redundant navigation.
        if (window.location.hash === hash) event.preventDefault()
        document.getElementById(section)?.scrollIntoView()
      }}
    >
      {children}
    </IntentLink>
  )
}
