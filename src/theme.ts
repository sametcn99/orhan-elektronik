import localFont from 'next/font/local'
import type { CSSProperties } from 'react'
import { colors } from '@/config/colors'
import { HEADER_HEIGHT } from '@/data/constants'

export const inter = localFont({
  src: './fonts/inter-latin.woff2',
  weight: '100 900',
  display: 'swap',
  variable: '--inter',
})

export const themeVars = {
  ...Object.fromEntries(
    Object.entries(colors).map(([key, value]) => [`--${key}`, value]),
  ),
  '--header-height': `${HEADER_HEIGHT}px`,
} as CSSProperties
