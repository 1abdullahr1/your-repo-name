import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Resume & Portfolio Builder',
  description: 'Build and share your resume and portfolio',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>{children}</body>
    </html>
  )
}
