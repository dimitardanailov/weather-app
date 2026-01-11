import React from 'react'

import Navbar from '@/components/layout/Navbar'
import {Roboto} from 'next/font/google'
import '@/assets/styles/globals.css'
import type {Metadata} from 'next'

const roboto = Roboto({
  weight: ['400', '500', '700'],
  subsets: ['latin'],
  display: 'swap',
})

export const metadata: Metadata = {
  title: 'Demo website',
  description: 'Demo website',
}

export default function RootLayout({children}: {children: React.ReactNode}) {
  return (
    <html lang="en" className={roboto.className}>
      <body className="bg-white text-gray-900">
        <Navbar />
        <main>{children}</main>
      </body>
    </html>
  )
}
