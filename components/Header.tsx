'use client'
import { useState } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'

interface HeaderProps {
  onOrder: () => void
}

export default function Header({ onOrder }: HeaderProps) {
  const [menuOpen, setMenuOpen] = useState(false)
  const pathname = usePathname()
  const isHome = pathname === '/'

  return (
    <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-sm border-b border-gray-100 shadow-sm">
      {/* Announcement bar */}
      <div className="bg-primary text-white text-center py-2 text-xs font-semibold tracking-wider uppercase">
        🚚 Livraison gratuite à Cotonou &nbsp;|&nbsp; Paiement à la livraison disponible
      </div>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 flex items-center justify-between h-16">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2">
          <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center">
            <svg viewBox="0 0 24 24" fill="white" className="w-4 h-4">
              <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8zm-1-13h2v6h-2zm0 8h2v2h-2z"/>
            </svg>
          </div>
          <span className="text-xl font-black tracking-tight text-charcoal">INHALO</span>
        </Link>

        {/* Desktop nav */}
        <nav className="hidden md:flex items-center gap-7 text-sm font-medium text-gray-600">
          <Link href="/" className={`hover:text-primary transition-colors ${pathname === '/' ? 'text-primary font-bold' : ''}`}>
            Accueil
          </Link>
          <Link href="/produits" className={`hover:text-primary transition-colors ${pathname.startsWith('/produits') ? 'text-primary font-bold' : ''}`}>
            Produits
          </Link>
          {isHome && (
            <>
              <a href="#comment" className="hover:text-primary transition-colors">Comment ça marche</a>
              <a href="#temoignages" className="hover:text-primary transition-colors">Témoignages</a>
              <a href="#faq" className="hover:text-primary transition-colors">FAQ</a>
            </>
          )}
        </nav>

        {/* CTA */}
        <div className="flex items-center gap-3">
          <button onClick={onOrder} className="hidden sm:block btn-primary py-2.5 px-6 text-xs">
            Commander
          </button>
          <button className="md:hidden p-2" onClick={() => setMenuOpen(!menuOpen)} aria-label="Menu">
            <div className="w-5 space-y-1">
              <span className={`block h-0.5 bg-charcoal transition-all ${menuOpen ? 'rotate-45 translate-y-1.5' : ''}`}/>
              <span className={`block h-0.5 bg-charcoal transition-all ${menuOpen ? 'opacity-0' : ''}`}/>
              <span className={`block h-0.5 bg-charcoal transition-all ${menuOpen ? '-rotate-45 -translate-y-1.5' : ''}`}/>
            </div>
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {menuOpen && (
        <div className="md:hidden bg-white border-t border-gray-100 px-4 py-4 space-y-1">
          <Link href="/" className="block text-sm font-medium text-gray-700 py-2.5 border-b border-gray-50" onClick={() => setMenuOpen(false)}>Accueil</Link>
          <Link href="/produits" className="block text-sm font-medium text-gray-700 py-2.5 border-b border-gray-50" onClick={() => setMenuOpen(false)}>Produits</Link>
          {isHome && (
            <>
              <a href="#comment" className="block text-sm font-medium text-gray-700 py-2.5 border-b border-gray-50" onClick={() => setMenuOpen(false)}>Comment ça marche</a>
              <a href="#temoignages" className="block text-sm font-medium text-gray-700 py-2.5 border-b border-gray-50" onClick={() => setMenuOpen(false)}>Témoignages</a>
              <a href="#faq" className="block text-sm font-medium text-gray-700 py-2.5" onClick={() => setMenuOpen(false)}>FAQ</a>
            </>
          )}
          <div className="pt-3">
            <button onClick={() => { onOrder(); setMenuOpen(false) }} className="btn-primary w-full py-3 text-sm">
              Commander maintenant
            </button>
          </div>
        </div>
      )}
    </header>
  )
}
