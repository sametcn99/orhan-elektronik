'use client'

import { type ComponentProps, useEffect, useState } from 'react'
import { businessInfo } from '@/config/site'

const { latitude, longitude } = businessInfo.geo
const destination = `${latitude},${longitude}`
const maps = {
  google: {
    label: 'Google Maps',
    url:
      'https://www.google.com/maps/dir/?api=1&destination=' +
      encodeURIComponent(destination),
  },
  apple: {
    label: 'Apple Haritalar',
    url: `https://maps.apple.com/?daddr=${destination}`,
  },
}
type Props = Omit<ComponentProps<'a'>, 'href'> & { alternate?: boolean }

export function DirectionsLink({
  alternate = false,
  children,
  ...props
}: Props) {
  const [apple, setApple] = useState(false)
  useEffect(() => {
    const { userAgent, maxTouchPoints } = navigator
    setApple(
      /iPhone|iPad|iPod/i.test(userAgent) ||
        (/Macintosh/.test(userAgent) && maxTouchPoints > 1),
    )
  }, [])
  const provider = apple !== alternate ? maps.apple : maps.google
  return (
    <a
      {...props}
      data-umami-event-provider={provider === maps.apple ? 'apple' : 'google'}
      href={provider.url}
      target="_blank"
      rel="noopener noreferrer"
    >
      {children ?? provider.label}
    </a>
  )
}
