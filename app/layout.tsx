import type { Metadata, Viewport } from 'next'
import { Analytics } from '@vercel/analytics/next'
import { Providers } from '@/components/providers'
import { ChatWidgetLoader } from '@/components/chat-widget-loader'
import './globals.css'

export const metadata: Metadata = {
  metadataBase: new URL('https://www.riphahcollegedaska.com'),
  title: 'Riphah International College | Shaping Future Leaders',
  description: 'Experience the future of education with Riphah International College. Apply now for admissions and explore our world-class programs.',
  keywords: ['riphah', 'college', 'education', 'admissions', 'scholarships', 'campus', 'daska', 'sialkot'],
  alternates: {
    canonical: '/',
  },
  openGraph: {
    type: 'website',
    url: 'https://www.riphahcollegedaska.com',
    siteName: 'Riphah International College Daska',
    title: 'Riphah International College | Shaping Future Leaders',
    description: 'Experience the future of education with Riphah International College. Apply now for admissions and explore our world-class programs.',
    images: [
      {
        url: '/riphahdaska-logo.png',
        width: 1024,
        height: 1024,
        alt: 'Riphah International College Daska',
      },
    ],
  },
  twitter: {
    card: 'summary',
    title: 'Riphah International College | Shaping Future Leaders',
    description: 'Experience the future of education with Riphah International College. Apply now for admissions and explore our world-class programs.',
    images: ['/riphahdaska-logo.png'],
  },
  icons: {
    icon: '/riphahdaska-logo.png',
    shortcut: '/riphahdaska-logo.png',
    apple: '/riphahdaska-logo.png',
  },
}

export const viewport: Viewport = {
  themeColor: '#1E3A8A',
  width: 'device-width',
  initialScale: 1,
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className="scroll-smooth" data-scroll-behavior="smooth" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@100..900&family=Poppins:wght@300;400;500;600;700;800&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="font-sans antialiased overflow-x-hidden" suppressHydrationWarning>
        <Providers>
          {children}
        </Providers>
        <ChatWidgetLoader />
        <Analytics />
      </body>
    </html>
  )
}
