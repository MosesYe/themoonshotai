import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'TheMoonshotAI — Dream Big. Build Bold.',
  description: 'Generate AI-powered Moonshot Blueprints for your grandest ambitions. Turn bold ideas into structured 10x plans.',
  keywords: ['AI', 'moonshot', 'innovation', 'blueprint', 'startup', 'future'],
  openGraph: {
    title: 'TheMoonshotAI — Dream Big. Build Bold.',
    description: 'Generate AI-powered Moonshot Blueprints for your grandest ambitions.',
    url: 'https://themoonshotai.com',
    siteName: 'TheMoonshotAI',
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'TheMoonshotAI — Dream Big. Build Bold.',
    description: 'Generate AI-powered Moonshot Blueprints for your grandest ambitions.',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Cinzel:wght@400;600;700;900&family=Inter:wght@300;400;500;600;700&family=JetBrains+Mono:wght@400;500&display=swap"
          rel="stylesheet"
        />
      </head>
      <body style={{ fontFamily: "'Inter', sans-serif" }}>
        {children}
      </body>
    </html>
  )
}
