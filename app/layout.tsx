import type { Metadata } from 'next'
import { ThemeProvider } from '@/components/theme-provider'
import Navbar from '@/components/Navbar'
import '../globals.css'

export const metadata: Metadata = {
  title: 'SwiftUI - React Animation Components',
  description: 'Beautiful production-ready animation components for React and Next.js',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          <Navbar />
          <main className="pt-16">
            {children}
          </main>
        </ThemeProvider>
      </body>
    </html>
  )
}
