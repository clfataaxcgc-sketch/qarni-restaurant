import { Analytics } from '@vercel/analytics/next'
import type { Metadata } from 'next'
import { Playfair_Display, Plus_Jakarta_Sans } from 'next/font/google'
import './globals.css'

const playfair = Playfair_Display({
  variable: '--font-playfair',
  subsets: ['latin'],
  display: 'swap',
})

const jakarta = Plus_Jakarta_Sans({
  variable: '--font-jakarta',
  subsets: ['latin'],
  display: 'swap',
})

export const metadata: Metadata = {
  title: 'Qarni Restaurant | Exceptional Taste in Hargeisa, Somaliland',
  description:
    'Qarni Restaurant in Hargeisa, Somaliland serves exceptional Somali and international cuisine. Fresh ingredients, family atmosphere, and excellent service. Open daily 7:00 AM - 12:00 AM.',
  keywords: [
    'Qarni Restaurant',
    'Hargeisa restaurant',
    'Somaliland restaurant',
    'Somali food',
    'fine dining Hargeisa',
    'biryani',
    'breakfast',
  ],
  generator: 'v0.app',
  openGraph: {
    title: 'Qarni Restaurant | Exceptional Taste, Memorable Experience',
    description:
      'Premium Somali and international cuisine in the heart of Hargeisa, Somaliland.',
    type: 'website',
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html
      lang="en"
      className={`${playfair.variable} ${jakarta.variable} bg-background`}
    >
      <body className="font-sans antialiased">
        {children}
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
