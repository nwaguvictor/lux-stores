import type { Metadata } from 'next'

import '@/assets/styles/globals.css'
import Header from '@/components/shared/header'
import Footer from '@/components/footer'

export const metadata: Metadata = {
  title: 'Store | E-commerce',
  description: 'Modern E-commerce Store',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <div className="flex flex-col h-screen">
      <Header />
      <main className="flex-1 wrapper">{children}</main>
      <Footer />
    </div>
  )
}
