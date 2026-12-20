'use client'

import { type ReactNode, useState } from 'react'

export function FaqItem({
  service,
  question,
  children,
}: {
  service: string
  question: string
  children: ReactNode
}) {
  const [open, setOpen] = useState(false)
  // The group can close a sibling automatically. Only the clicked summary counts.
  return (
    <details
      name="hizmet-sorulari"
      onToggle={(event) => setOpen(event.currentTarget.open)}
    >
      <summary
        data-umami-event="faq_toggle"
        data-umami-event-location="service_detail"
        data-umami-event-service={service}
        data-umami-event-question={question}
        data-umami-event-action={open ? 'close' : 'open'}
      >
        {question}
      </summary>
      {children}
    </details>
  )
}
