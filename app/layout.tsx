import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'INHALO — Libérez-vous de la cigarette | Bénin',
  description: 'Inhalateur à vapeur et à saveurs conçu pour aider les fumeurs à arrêter de fumer. Livraison partout au Bénin.',
  keywords: 'arrêter fumer, inhalateur, vapeur, saveurs, bénin, cotonou, santé',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fr">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        {/* DM Sans — police principale du site (même style que HÜM) */}
        <link href="https://fonts.googleapis.com/css2?family=DM+Sans:ital,opsz,wght@0,9..40,300;0,9..40,400;0,9..40,500;0,9..40,600;0,9..40,700;0,9..40,800;0,9..40,900;1,9..40,400&display=swap" rel="stylesheet" />
      </head>
      <body>{children}</body>
    </html>
  )
}
