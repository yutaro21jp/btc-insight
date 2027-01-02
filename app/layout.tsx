import type { Metadata } from 'next'
import { themeScript } from '@/lib/theme'
import './globals.css'

const siteUrl = process.env.NEXT_PUBLIC_BASE_URL || 'http://localhost:3000'
const defaultTitle = 'BTCインサイト'
const defaultDescription = 'ビットコインの最新ニュースを日本語で、わかりやすく。'
const defaultOgImage = new URL('/images/og/no-image.webp', siteUrl).toString()

// Keep local and Vercel preview visits out of the production reports.
const analyticsScript = `if (location.hostname === 'btc-insight.vercel.app') {
  window.dataLayer = window.dataLayer || [];
  window.gtag = function () { window.dataLayer.push(arguments); };
  window.gtag('js', new Date());
  const tag = document.createElement('script');
  tag.async = true;
  tag.src = 'https://www.googletagmanager.com/gtm.js?id=GTM-N9858DKX';
  document.head.appendChild(tag);
}`

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: defaultTitle,
  description: defaultDescription,
  icons: {
    icon: '/images/common/btc-insight-logo.webp',
  },
  alternates: {
    canonical: '/',
  },
  openGraph: {
    title: defaultTitle,
    description: defaultDescription,
    url: siteUrl,
    siteName: defaultTitle,
    images: [
      {
        url: defaultOgImage,
        width: 1200,
        height: 630,
        alt: 'BTCインサイト ロゴ',
      },
    ],
    locale: 'ja_JP',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: defaultTitle,
    description: defaultDescription,
    images: [defaultOgImage],
  },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ja" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
        <script dangerouslySetInnerHTML={{ __html: analyticsScript }} />
      </head>
      <body>{children}</body>
    </html>
  )
}
