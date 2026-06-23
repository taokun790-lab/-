import type { Metadata } from 'next'
import { Geist, Geist_Mono } from 'next/font/google'
import { ThemeProvider } from 'next-themes'
import { Navbar } from '@/components/layout/Navbar'
import { Footer } from '@/components/layout/Footer'
import { ScrollToTop } from '@/components/layout/ScrollToTop'
import './globals.css'

const geistSans = Geist({
  variable: '--font-geist-sans',
  subsets: ['latin'],
})

const geistMono = Geist_Mono({
  variable: '--font-geist-mono',
  subsets: ['latin'],
})

export const metadata: Metadata = {
  metadataBase: new URL('https://www.shoulian-electric.com'),
  title: {
    default: '杭州首连电气 | Shoulian Electric — Custom High Current Connectors',
    template: '%s | 首连电气 Shoulian Electric',
  },
  description:
    '杭州首连电气有限公司 — 高新技术企业，专注于大电流连接器、耐高温连接器、真空连接器、叉形插座连接器的研发与制造。国家电网/南方电网合格供应商。定制工程支持，单件起订。',
  keywords: [
    'high current connector',
    'high temperature connector',
    'vacuum connector',
    'electrical feedthrough',
    'rack and panel connector',
    'docking connector',
    'industrial connector',
    'custom connector manufacturer',
    '大电流连接器',
    '耐高温连接器',
    '真空连接器',
    '叉形插座连接器',
    '机架面板连接器',
    '首连电气',
    '杭州首连电气',
  ],
  authors: [{ name: '杭州首连电气有限公司' }],
  creator: '杭州首连电气有限公司',
  openGraph: {
    type: 'website',
    locale: 'zh_CN',
    alternateLocale: 'en_US',
    siteName: '首连电气 Shoulian Electric',
    title: '杭州首连电气 | Custom High Current Connectors for Extreme Applications',
    description:
      'High Current • High Temperature • Vacuum Environment • Long Life. Custom engineered connectors from 杭州首连电气, a high-tech enterprise in Hangzhou, China.',
    images: [{ url: '/images/og-image.jpg', width: 1200, height: 630 }],
  },
  twitter: {
    card: 'summary_large_image',
    title: '首连电气 Shoulian Electric — Custom High Current Connectors',
    description:
      'High Current • High Temperature • Vacuum Environment • Long Life. Custom engineered connectors from Hangzhou, China.',
    images: ['/images/og-image.jpg'],
  },
  robots: {
    index: true,
    follow: true,
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html
      lang="zh-CN"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              '@context': 'https://schema.org',
              '@type': 'Organization',
              name: '杭州首连电气有限公司',
              alternateName: 'Shoulian Electric',
              url: 'https://www.shoulian-electric.com',
              description:
                'High-tech enterprise specializing in custom industrial electrical connectors — high current, high temperature, vacuum, and specialty connectors.',
              foundingDate: '2016-07-01',
              founder: { '@type': 'Person', name: '赵峰' },
              address: {
                '@type': 'PostalAddress',
                addressLocality: '杭州',
                addressRegion: '浙江',
                addressCountry: 'CN',
              },
              contactPoint: {
                '@type': 'ContactPoint',
                contactType: 'sales',
                telephone: '+86-18667916981',
                email: '407833686@qq.com',
              },
            }),
          }}
        />
      </head>
      <body className="min-h-full flex flex-col bg-background text-foreground">
        <ThemeProvider
          attribute="class"
          defaultTheme="light"
          enableSystem
          disableTransitionOnChange
        >
          <Navbar />
          <main className="flex-1">{children}</main>
          <Footer />
          <ScrollToTop />
        </ThemeProvider>
      </body>
    </html>
  );
}
