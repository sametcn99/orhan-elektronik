import { ImageResponse } from 'next/og'
import { colors } from '@/config/colors'
import { SITE_NAME } from '@/config/site'
import { contactInfo } from '@/data/constants'

export function socialImage(title: string) {
  return new ImageResponse(
    <div
      style={{
        width: '100%',
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        padding: '65px 82px',
        background: colors.night,
        color: colors.paper,
        justifyContent: 'space-between',
      }}
    >
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: 20,
          fontSize: 34,
          letterSpacing: -1,
        }}
      >
        <svg
          viewBox="0 0 48 48"
          width="58"
          height="58"
          stroke={colors.amber}
          strokeWidth="2"
          fill="none"
          aria-hidden="true"
        >
          <path d="M46 24A22 22 0 1 0 24 46M7 29A18 18 0 1 1 13 38" />
          <circle cx="24" cy="24" r="12" />
          <circle cx="24" cy="24" r="8" />
          <circle cx="24" cy="24" r="4" />
        </svg>
        {SITE_NAME}
      </div>
      <div
        style={{
          fontSize: title.length > 26 ? 84 : 92,
          letterSpacing: -4,
          lineHeight: 1.06,
          maxWidth: 990,
        }}
      >
        {title}
      </div>
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          borderTop: '1px solid #49535c',
          paddingTop: 24,
          fontSize: 28,
          color: colors.amber,
        }}
      >
        <span>Çankaya, Ankara</span>
        <span>{contactInfo.phone}</span>
      </div>
    </div>,
    { width: 1200, height: 630 },
  )
}
