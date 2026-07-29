import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'LIL RUGA Plugin Store',
  description: 'DAW Plugin Publishing Platform',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
