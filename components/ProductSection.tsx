'use client'
import { useState } from 'react'
import Image from 'next/image'

interface ProductSectionProps {
  onOrder: () => void
}

const FLAVORS = ['Menthe Fraîche', 'Citron', 'Fraise', 'Pastèque']

const PRODUCT_IMAGES = [
  { id: 1, bg: '#E8F7F1', label: 'Vue principale' },
  { id: 2, bg: '#F0EFE8', label: 'Détails' },
  { id: 3, bg: '#EAF3FF', label: 'Saveurs' },
  { id: 4, bg: '#FFF4E8', label: 'Kit complet' },
]

export default function ProductSection({ onOrder }: ProductSectionProps) {
  const [activeImg, setActiveImg] = useState(0)
  const [selectedFlavor, setSelectedFlavor] = useState(0)

  return (
    <section id="produit" className="max-w-6xl mx-auto px-4 sm:px-6 py-16">
      <div className="grid md:grid-cols-2 gap-12 items-start">

        {/* Left — Image gallery */}
        <div className="space-y-3">
          {/* Main image */}
          <div
            className="rounded-2xl overflow-hidden aspect-square flex items-center justify-center"
            style={{ backgroundColor: PRODUCT_IMAGES[activeImg].bg }}
          >
            {/* SVG placeholder illustration */}
            <svg viewBox="0 0 200 200" className="w-2/3 h-2/3" fill="none" xmlns="http://www.w3.org/2000/svg">
              {activeImg === 0 && (
                <g>
                  <rect x="80" y="20" width="40" height="120" rx="20" fill="#2B9E6E" opacity="0.9"/>
                  <rect x="88" y="28" width="24" height="80" rx="12" fill="white" opacity="0.3"/>
                  <circle cx="100" cy="155" r="12" fill="#1E7A53"/>
                  <rect x="90" y="167" width="20" height="14" rx="4" fill="#1E7A53"/>
                  <circle cx="100" cy="50" r="5" fill="white" opacity="0.6"/>
                  <text x="100" y="195" textAnchor="middle" fill="#2B9E6E" fontSize="10" fontWeight="bold">INHALO</text>
                </g>
              )}
              {activeImg === 1 && (
                <g>
                  <rect x="70" y="30" width="60" height="130" rx="22" fill="#2B9E6E" opacity="0.85"/>
                  <rect x="78" y="38" width="44" height="90" rx="14" fill="white" opacity="0.25"/>
                  <circle cx="100" cy="95" r="18" fill="white" opacity="0.2"/>
                  <rect x="85" y="168" width="30" height="8" rx="4" fill="#1E7A53"/>
                  <text x="100" y="195" textAnchor="middle" fill="#2B9E6E" fontSize="9" fontWeight="bold">Vue détaillée</text>
                </g>
              )}
              {activeImg === 2 && (
                <g>
                  <circle cx="65" cy="80" r="25" fill="#2B9E6E" opacity="0.7"/>
                  <circle cx="100" cy="65" r="25" fill="#34C58A" opacity="0.7"/>
                  <circle cx="135" cy="80" r="25" fill="#1E7A53" opacity="0.7"/>
                  <circle cx="100" cy="110" r="25" fill="#5DD6A1" opacity="0.7"/>
                  <text x="65" y="125" textAnchor="middle" fill="white" fontSize="6" fontWeight="bold">Menthe</text>
                  <text x="100" y="42" textAnchor="middle" fill="white" fontSize="6" fontWeight="bold">Mangue</text>
                  <text x="135" y="125" textAnchor="middle" fill="white" fontSize="6" fontWeight="bold">Citron</text>
                  <text x="100" y="155" textAnchor="middle" fill="white" fontSize="6" fontWeight="bold">Fraise</text>
                  <text x="100" y="185" textAnchor="middle" fill="#2B9E6E" fontSize="10" fontWeight="bold">4 Saveurs</text>
                </g>
              )}
              {activeImg === 3 && (
                <g>
                  <rect x="55" y="40" width="30" height="100" rx="15" fill="#2B9E6E" opacity="0.8"/>
                  <rect x="95" y="55" width="20" height="70" rx="10" fill="#34C58A" opacity="0.8"/>
                  <rect x="125" y="60" width="20" height="65" rx="10" fill="#1E7A53" opacity="0.8"/>
                  <rect x="45" y="150" width="110" height="12" rx="6" fill="#E8C547" opacity="0.7"/>
                  <text x="100" y="185" textAnchor="middle" fill="#2B9E6E" fontSize="10" fontWeight="bold">Kit Complet</text>
                </g>
              )}
            </svg>
          </div>

          {/* Thumbnails */}
          <div className="grid grid-cols-4 gap-2">
            {PRODUCT_IMAGES.map((img, i) => (
              <button
                key={img.id}
                onClick={() => setActiveImg(i)}
                className={`rounded-xl overflow-hidden aspect-square flex items-center justify-center transition-all border-2 ${
                  activeImg === i ? 'border-primary shadow-md' : 'border-transparent opacity-60 hover:opacity-90'
                }`}
                style={{ backgroundColor: img.bg }}
              >
                <span className="text-xs text-gray-500 font-medium px-1 text-center leading-tight">{img.label}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Right — Product info */}
        <div className="space-y-6">
          {/* Stars */}
          <div className="flex items-center gap-2">
            <div className="flex text-yellow-400">
              {[...Array(5)].map((_, i) => (
                <svg key={i} className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"/>
                </svg>
              ))}
            </div>
            <span className="text-sm text-gray-500 font-medium">4,9 / 5 · 1 247 avis</span>
          </div>

          <h2 className="text-3xl md:text-4xl font-black text-charcoal leading-tight">
            INHALO — Pack Starter
          </h2>
          <p className="text-gray-600 leading-relaxed">
            L&apos;inhalateur à vapeur aromatique qui reproduit le geste de la cigarette sans nicotine, sans goudron, sans toxines. Idéal pour les fumeurs du Bénin qui veulent reprendre le contrôle.
          </p>

          {/* Price */}
          <div className="bg-primary-light rounded-2xl p-4">
            <div className="flex items-baseline gap-3">
              <span className="text-4xl font-black text-charcoal">24 900 FCFA</span>
              <span className="text-lg text-gray-400 line-through">35 000 FCFA</span>
              <span className="bg-primary text-white text-xs font-bold px-2 py-1 rounded-full">-30%</span>
            </div>
            <p className="text-sm text-primary font-semibold mt-1">💳 Paiement à la livraison accepté</p>
          </div>

          {/* Flavor selector */}
          <div>
            <p className="text-sm font-bold text-charcoal mb-3 uppercase tracking-widest">Saveur principale</p>
            <div className="grid grid-cols-2 gap-2">
              {FLAVORS.map((flavor, i) => (
                <button
                  key={flavor}
                  onClick={() => setSelectedFlavor(i)}
                  className={`py-2.5 px-3 rounded-xl text-sm font-medium border-2 transition-all ${
                    selectedFlavor === i
                      ? 'border-primary bg-primary-light text-primary'
                      : 'border-gray-200 text-gray-600 hover:border-primary/40'
                  }`}
                >
                  {flavor}
                </button>
              ))}
            </div>
          </div>

          {/* Benefits list */}
          <ul className="space-y-3">
            {[
              'Sans nicotine, sans goudron, 100% naturel',
              'Geste identique à la cigarette zéro frustration',
              '89 % ressentent une diminution l\'envie en moins de 30 jours',
              'Livraison rapide à Cotonou, Porto-Novo, Parakou et plus',
              ].map((item) => (
              <li key={item} className="checkmark-item">
                <div className="green-check">
                  <svg className="w-3 h-3" fill="white" viewBox="0 0 12 12">
                    <path d="M10 3L5 8.5 2 5.5" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" fill="none"/>
                  </svg>
                </div>
                <span>{item}</span>
              </li>
            ))}
          </ul>

          {/* CTA button */}
          <button
            onClick={onOrder}
            className="btn-primary w-full py-5 text-base shadow-xl shadow-primary/30"
          >
            🛒 Commander Maintenant — 24 900 FCFA
          </button>

          {/* Trust row */}
          <div className="grid grid-cols-3 gap-3 text-center text-xs text-gray-500">
            <div className="flex flex-col items-center gap-1">
              <svg className="w-6 h-6 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
              </svg>
              Garantie 30 jours
            </div>
            <div className="flex flex-col items-center gap-1">
              <svg className="w-6 h-6 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
              </svg>
              Livraison rapide
            </div>
            <div className="flex flex-col items-center gap-1">
              <svg className="w-6 h-6 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z" />
              </svg>
              Paiement livraison
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
