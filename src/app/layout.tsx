import { Analytics } from '@vercel/analytics/react'
import type { Metadata } from 'next'
import { inter, themeVars } from '@/theme'
import './globals.css'
import { Footer } from '@/components/home/Footer'
import { Header } from '@/components/home/Header'
import {
  LocalBusinessJsonLd,
  OrganizationJsonLd,
  WebSiteJsonLd,
} from '@/components/seo/JsonLd'
import { Umami } from '@/components/Umami'
import { PageTransition } from '@/components/ui/PageTransition'
import { SkipToContent } from '@/components/ui/SkipToContent'
import {
  SITE_DESCRIPTION,
  SITE_KEYWORDS,
  SITE_NAME,
  SITE_URL,
  THEME_COLOR,
} from '@/config/site'

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: `${SITE_NAME} - Ankara Elektrik`,
    template: `%s | ${SITE_NAME}`,
  },
  description: SITE_DESCRIPTION,
  keywords: SITE_KEYWORDS,
  authors: [{ name: SITE_NAME }],
  creator: SITE_NAME,
  publisher: SITE_NAME,
  formatDetection: {
    telephone: true,
    email: false,
    address: true,
  },
  openGraph: {
    type: 'website',
    locale: 'tr_TR',
    url: SITE_URL,
    title: `${SITE_NAME} - Ankara Elektrik`,
    description:
      "Ankara'da profesyonel elektrik ve güvenlik sistemleri. CCTV, alarm, elektrik altyapısı ve teknik servis.",
    siteName: SITE_NAME,
  },
  twitter: {
    card: 'summary_large_image',
    title: `${SITE_NAME} - Ankara Elektrik`,
    description:
      "Ankara'da profesyonel elektrik ve güvenlik sistemleri. CCTV, alarm ve teknik servis.",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-image-preview': 'large',
      'max-video-preview': -1,
      'max-snippet': -1,
    },
  },
  icons: {
    icon: [
      { url: '/favicon.ico', type: 'image/x-icon' },
      { url: '/icons/icon-32x32.png', sizes: '32x32', type: 'image/png' },
      { url: '/icons/icon-192x192.png', sizes: '192x192', type: 'image/png' },
      { url: '/icons/icon-512x512.png', sizes: '512x512', type: 'image/png' },
    ],
    apple: '/icons/icon-192x192.png',
  },
  manifest: '/manifest.webmanifest',
  category: 'electronics',
  other: {
    'og:logo': `${SITE_URL}/icons/icon-512x512.png`,
  },
}

export const viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: THEME_COLOR,
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html
      className={inter.variable}
      style={themeVars}
      lang="tr"
      data-scroll-behavior="smooth"
      suppressHydrationWarning
    >
      <body>
        <LocalBusinessJsonLd />
        <OrganizationJsonLd />
        <WebSiteJsonLd />
        <Umami />
        <PageTransition />
        <SkipToContent />
        <Header />
        <main id="main-content">{children}</main>
        <Footer />
        {process.env.VERCEL === '1' && <Analytics />}
      </body>
    </html>
  )
}
