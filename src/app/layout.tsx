import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Life Assistant — Tâches, Calendrier & Rappels',
  description: 'Votre assistant de vie intelligent',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="fr" className="dark">
      <body>{children}</body>
    </html>
  )
}
