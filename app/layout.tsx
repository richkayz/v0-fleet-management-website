import type { Metadata, Viewport } from 'next'
import { Inter, Geist_Mono } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import './globals.css'

const inter = Inter({ 
  subsets: ["latin"],
  variable: '--font-inter'
})

const geistMono = Geist_Mono({ 
  subsets: ["latin"],
  variable: '--font-geist-mono'
})

export const metadata: Metadata = {
  title: {
    default: 'NAVITREK Solutions Ltd - Intelligent Fleet Management',
    template: '%s | NAVITREK Solutions Ltd'
  },
  description: 'NAVITREK Solutions Ltd delivers advanced GPS tracking, fuel intelligence, AI-powered telematics, dash camera systems, and fleet optimization technologies for modern transport operations.',
  keywords: ['fleet management', 'GPS tracking', 'fuel monitoring', 'telematics', 'dash cameras', 'logistics', 'transport intelligence'],
  authors: [{ name: 'NAVITREK Solutions Ltd' }],
  creator: 'NAVITREK Solutions Ltd',
  openGraph: {
    type: 'website',
    locale: 'en_US',
    siteName: 'NAVITREK Solutions Ltd',
    title: 'NAVITREK Solutions Ltd - Intelligent Fleet Management',
    description: 'Advanced GPS tracking, fuel intelligence, AI-powered telematics for modern transport operations.',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'NAVITREK Solutions Ltd - Intelligent Fleet Management',
    description: 'Advanced GPS tracking, fuel intelligence, AI-powered telematics for modern transport operations.',
  },
  robots: {
    index: true,
    follow: true,
  },
}

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
  themeColor: '#1a1f2e',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${geistMono.variable} bg-background`}>
      <body className="font-sans antialiased min-h-screen bg-background text-foreground">
        {children}
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
