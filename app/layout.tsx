import type { Metadata } from 'next'
import { Dela_Gothic_One, DM_Sans, Space_Mono } from 'next/font/google'
import './globals.css'

const delaGothicOne = Dela_Gothic_One({
  weight: '400',
  subsets: ['latin'],
  variable: '--font-dela',
  display: 'swap',
})

const dmSans = DM_Sans({
  subsets: ['latin'],
  variable: '--font-sans',
  display: 'swap',
})

const spaceMono = Space_Mono({
  weight: ['400', '700'],
  subsets: ['latin'],
  variable: '--font-mono',
  display: 'swap',
})

export const metadata: Metadata = {
  title: "Story that might not be valid.",
  description: "What in the world is this life?",
  icons: "/favicon.png",
  openGraph: {
    title: "Story that might not be valid.",
    description: "What in the world is this life?",
    url: 'https://www.notoveryet.defiboy.lol/',
    siteName: 'Story that might not be valid.',
    images: [
      {
        url: '/og.png',
        width: 1200,
        height: 630,
        alt: "Story that might not be valid. Open Graph Image",
      },
    ],
    locale: 'en_NG',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: "Story that might not be valid.",
    description: "What in the world is this life?",
    images: ['/og.png'],
    creator: '@southstableday',
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className={`${delaGothicOne.variable} ${dmSans.variable} ${spaceMono.variable} scroll-smooth`}>
      <body className="">{children}</body>
    </html>
  )
}
