'use client'
import { useState } from 'react'
import Link from 'next/link'
import Header from '@/components/Header'
import Footer from '@/components/Footer'
import BatonSaveursModal from '@/components/BatonSaveursModal'
import OrderModal, { PRODUCT_PACK } from '@/components/OrderModal'
import Image from 'next/image'

/* ─── Illustrations ─────────────────────────────────────────────────── */

const BatonSaveursIllu = () => (
  <svg viewBox="0 0 240 200" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
    <ellipse cx="120" cy="110" rx="105" ry="82" fill="#E8F7F1"/>
    {/* Bâton */}
    <g transform="rotate(-35,80,110)">
      <rect x="20" y="100" width="28" height="18" rx="9" fill="#EDE0C0" stroke="#1A1A1A" strokeWidth="3"/>
      <rect x="46" y="96" width="10" height="24" rx="3" fill="#C0B8A0" stroke="#1A1A1A" strokeWidth="2.5"/>
      <rect x="55" y="100" width="75" height="16" rx="4" fill="#E0D8C0" stroke="#1A1A1A" strokeWidth="3"/>
      {[0,1,2,3,4,5,6].map(i=>(
        <line key={i} x1={58+i*10} y1="100" x2={62+i*10} y2="116" stroke="#8A7450" strokeWidth="1.5" opacity="0.5"/>
      ))}
      <rect x="128" y="97" width="9" height="22" rx="3" fill="#C0B8A0" stroke="#1A1A1A" strokeWidth="2.5"/>
      <ellipse cx="136" cy="108" rx="6" ry="9" fill="#2A1A0A" stroke="#1A1A1A" strokeWidth="2.5"/>
    </g>
    {/* Capsules */}
    {[{x:130,y:38,c:'#2B9E6E'},{x:156,y:30,c:'#D4924A'},{x:182,y:38,c:'#D4A820'},{x:143,y:82,c:'#E05080'}].map((p,i)=>(
      <g key={i}>
        <rect x={p.x} y={p.y} width="18" height="48" rx="9" fill={p.c} stroke="#1A1A1A" strokeWidth="2.5"/>
        <ellipse cx={p.x+9} cy={p.y} rx="9" ry="5.5" fill={p.c} stroke="#1A1A1A" strokeWidth="2" opacity="0.85"/>
      </g>
    ))}
  </svg>
)

const PackIllu = () => (
  <svg viewBox="0 0 240 200" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
    <ellipse cx="120" cy="110" rx="105" ry="82" fill="#E8F7F1"/>
    <rect x="50" y="118" width="92" height="64" rx="5" fill="#2B9E6E" stroke="#1A1A1A" strokeWidth="2.5"/>
    <path d="M50 118 L66 108 L142 108 L126 118 Z" fill="#34C58A" stroke="#1A1A1A" strokeWidth="2"/>
    <text x="70" y="146" fill="white" fontSize="9" fontWeight="800" fontFamily="sans-serif">PACK STARTER</text>
    <text x="68" y="159" fill="white" fontSize="7" opacity="0.8" fontFamily="sans-serif">INHALO — Bénin</text>
    {[64,90,116].map((x,i)=>(
      <g key={i}>
        <rect x={x} y={i===1?72:80} width="20" height={i===1?48:42} rx="10" fill="#F0E8D0" stroke="#1A1A1A" strokeWidth="2.5"/>
        <ellipse cx={x+10} cy={i===1?72:80} rx="10" ry="6" fill="#E8DFC8" stroke="#1A1A1A" strokeWidth="2"/>
      </g>
    ))}
    <circle cx="192" cy="84" r="22" fill="#E05050" stroke="#1A1A1A" strokeWidth="2.2"/>
    <text x="192" y="81" textAnchor="middle" fill="white" fontSize="10" fontWeight="800" fontFamily="sans-serif">-38%</text>
    <text x="192" y="93" textAnchor="middle" fill="white" fontSize="7" fontFamily="sans-serif">économies</text>
  </svg>
)

/* ─── Products data ─────────────────────────────────────────────────── */

const products = [
  {
    slug: 'baton',
    name: 'Bâton INHALO + Saveurs',
    tagline: 'À la carte',
    badge: null,
    image: '/images/inhalo-baton.png',
    priceBlock: (
      <div className="space-y-1">
        <p className="text-sm text-gray-500">
          <span className="text-xl font-black text-charcoal">20 000 FCFA</span> · le bâton
        </p>
        <p className="text-sm text-gray-500">
          <span className="text-xl font-black text-charcoal">1 000 FCFA</span> · par sachet de saveur
        </p>
      </div>
    ),
    desc: 'Composez librement : bâton seul, sachets de saveurs à la carte ou les deux.',
    features: [
      'Commande 100% personnalisable',
      'Mix de saveurs libre',
      'Bâton acier inox + bois',
      '4 arômes naturels disponibles',
    ],
    textColor: '#2B9E6E',
  },

  {
    slug: 'pack',
    name: 'Pack Starter Complet',
    tagline: 'La solution complète',
    badge: '⭐ Le plus populaire',
    image: '/images/kit.png',
    priceBlock: (
      <div className="flex items-baseline gap-2">
        <span className="text-2xl font-black text-charcoal">22 000 FCFA</span>
        <span className="text-sm text-gray-400 line-through">25 000 FCFA</span>
        <span className="text-xs font-black text-white bg-primary px-2 py-0.5 rounded-full">
          -12%
        </span>
      </div>
    ),
    desc: 'Tout inclus : bâton INHALO + 4 capsules saveurs + kit de nettoyage.',
    features: [
      'Bâton INHALO inclus',
      '4 capsules aromatiques',
      'Kit de nettoyage',
      'Carnet de progression',
    ],
    textColor: '#2B9E6E',
  },
]

/* ─── Page ──────────────────────────────────────────────────────────── */

export default function ProduitsPage() {
  const [comboModal, setComboModal] = useState(false)
  const [packModal, setPackModal] = useState(false)

  return (
    <>
      <Header onOrder={() => setComboModal(true)} />
      <main className="bg-cream min-h-screen">

        {/* Header */}
        <div className="bg-white border-b border-gray-100 py-10 text-center px-4">
          <p className="text-xs font-bold uppercase tracking-widest text-primary mb-2">Notre boutique</p>
          <h1 className="text-4xl md:text-5xl font-black text-charcoal mb-3">Nos Produits</h1>
          <p className="text-gray-500 max-w-md mx-auto text-base">
            Choisissez la formule qui correspond à votre parcours vers la liberté.
          </p>
        </div>

        {/* Grille 2 produits */}
        <div className="max-w-4xl mx-auto px-4 sm:px-6 py-14">
          <div className="grid md:grid-cols-2 gap-8">
            {products.map((p) => (
              <div key={p.slug} className={`bg-white rounded-3xl overflow-hidden border-2 flex flex-col transition-all hover:shadow-xl hover:-translate-y-1 ${
                p.slug === 'pack' ? 'border-primary shadow-lg shadow-primary/10' : 'border-gray-100'
              }`}>
                {/* Badge */}
                <div className="h-9 flex items-center justify-center">
                  {p.badge && (
                    <span className="text-xs font-black uppercase tracking-widest bg-primary text-white px-3 py-1 rounded-full">
                      {p.badge}
                    </span>
                  )}
                </div>

                {/* Illustration */}
               <div className="relative w-full h-[320px] overflow-hidden">
                  <Image
                    src={p.image}
                    alt={p.name}
                    fill
                    className="object-cover"
                    priority
                  />
                </div>
                {/* Contenu */}
                <div className="p-6 flex flex-col flex-1">
                  <p className="text-xs font-bold uppercase tracking-widest mb-1" style={{ color: p.textColor }}>
                    {p.tagline}
                  </p>
                  <h2 className="text-xl font-black text-charcoal mb-2">{p.name}</h2>
                  <p className="text-sm text-gray-500 leading-relaxed mb-4 flex-1">{p.desc}</p>

                  {/* Features */}
                  <ul className="space-y-1.5 mb-5">
                    {p.features.map(f => (
                      <li key={f} className="flex items-center gap-2 text-xs text-gray-600">
                        <svg className="w-3.5 h-3.5 flex-shrink-0" style={{ color: p.textColor }} fill="currentColor" viewBox="0 0 20 20">
                          <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd"/>
                        </svg>
                        {f}
                      </li>
                    ))}
                  </ul>

                  {/* Prix */}
                  <div className="mb-5">{p.priceBlock}</div>

                  {/* Boutons */}
                  <div className="space-y-2">
                    <Link href={`/produits/${p.slug}`}
                      className={`block text-center font-black py-3 px-6 rounded-full uppercase tracking-wider text-sm transition-all border-2 ${
                        p.slug === 'pack'
                          ? 'border-primary text-primary hover:bg-primary hover:text-white'
                          : 'border-gray-200 text-gray-600 hover:border-primary hover:text-primary'
                      }`}>
                      Voir le détail →
                    </Link>
                    <button
                      onClick={() => p.slug === 'pack' ? setPackModal(true) : setComboModal(true)}
                      className={`w-full font-black py-3.5 px-6 rounded-full uppercase tracking-wider text-sm transition-all ${
                        p.slug === 'pack'
                          ? 'bg-primary text-white hover:bg-primary-dark shadow-lg shadow-primary/25'
                          : 'bg-charcoal text-white hover:bg-gray-800'
                      }`}>
                      {p.slug === 'pack' ? '🛒 Commander' : '🛒 Composer ma commande'}
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </main>

      <Footer onOrder={() => setComboModal(true)} />
      <BatonSaveursModal isOpen={comboModal} onClose={() => setComboModal(false)} />
      <OrderModal isOpen={packModal} onClose={() => setPackModal(false)} product={PRODUCT_PACK} />
    </>
  )
}
