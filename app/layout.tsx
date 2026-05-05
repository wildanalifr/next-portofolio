import type { Metadata } from 'next'
import { Playfair_Display, Pacifico } from 'next/font/google'
import './globals.css'

export const playfairFont = Playfair_Display({
  variable: '--font-playfair',
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
})

export const pacificoFont = Pacifico({
  variable: '--font-pacifico',
  subsets: ['latin'],
  weight: ['400'],
})

export const metadata: Metadata = {
  title: 'Wildan Alif R',
  description: 'Web Portofolio',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <body className="min-h-screen text-neutral-950 relative">
        {children}
      </body>
    </html>
  )
}
