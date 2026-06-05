'use client'
import { useState } from 'react'
import Link from 'next/link'
import Header from '@/components/Header'
import Footer from '@/components/Footer'
import OrderModal, { PRODUCT_PACK } from '@/components/OrderModal'
import HowToUseSection from '@/components/HowToUseSection'
import TimelineSection from '@/components/TimelineSection'
import ComparisonSection from '@/components/ComparisonSection'
import TestimonialsSection from '@/components/TestimonialsSection'
import Image from 'next/image'

const PACK_CONTENTS = [
  {
    image: '/images/baton-pack.png',
    name: 'Le Bâton INHALO',
    desc: 'Acier inoxydable + bois naturel, flux d’air réglable.',
    value: '18.000 FCFA',
  },
  {
    image: '/images/capsules-pack.png',
    name: '4 Capsules Aromatiques',
    desc: 'Menthe, Mangue, Citron-Gingembre et Fraise des bois.',
    value: '4000 FCFA',
  },
  {
    image: '/images/nettoyage-pack.png',
    name: 'Kit de nettoyage',
    desc: 'Pour garder votre bâton propre et efficace.',
    value: 'Offert',
  },
  {
    image: '/images/carnet-pack.png',
    name: 'Carnet de progression',
    desc: 'Suivi journalier sur 30 jours pour rester motivé.',
    value: 'Offert',
  },
]

export default function PackPage() {
  const [modalOpen, setModalOpen] = useState(false)
  const [activeImg, setActiveImg] = useState(0)
  const thumbnails = [
    '/images/pack-1.png',
    '/images/pack-2.png',
    '/images/pack-3.png',
    '/images/pack-4.png',
  ]

  return (
    <>
      <Header onOrder={() => setModalOpen(true)} />
      <main className="bg-cream">

        {/* Breadcrumb */}
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-4 flex items-center gap-2 text-xs text-gray-400">
          <Link href="/" className="hover:text-primary">Accueil</Link>
          <span>/</span>
          <Link href="/produits" className="hover:text-primary">Produits</Link>
          <span>/</span>
          <span className="text-charcoal font-medium">Pack Starter Complet</span>
        </div>

        {/* Product */}
        <section className="max-w-6xl mx-auto px-4 sm:px-6 pb-16">
          <div className="grid md:grid-cols-2 gap-12 items-start">

            {/* Gallery */}
            <div className="space-y-3">
              <div className="rounded-2xl overflow-hidden aspect-square relative bg-white">
                <Image
                  src="/images/pack-starter.png"
                  alt="Pack Starter INHALO"
                  fill
                  className="object-cover"
                />
              </div>
              <div className="grid grid-cols-4 gap-2">
                {thumbnails.map((img, i) => (
                  <Image
                    src={thumbnails[activeImg]}
                    alt="Pack Starter INHALO"
                    fill
                    className="object-cover"
                  />
                ))}
              </div>
            </div>

            {/* Info */}
            <div className="space-y-5">
              {/* Badge populaire */}
              <div>
                <div className="inline-flex items-center gap-2 bg-primary text-white text-xs font-black uppercase tracking-wider px-3 py-1.5 rounded-full mb-3">
                  ⭐ Le plus populaire
                </div>
                <Link href="/produits" className="block text-xs text-primary font-semibold hover:underline mb-3">← Retour aux produits</Link>
                <div className="flex text-yellow-400 mb-1">
                  {[...Array(5)].map((_,i) => <svg key={i} className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"/></svg>)}
                </div>
                <p className="text-xs text-gray-400 mb-3">4,9/5 · 1 247 avis</p>
                <h1 className="text-3xl md:text-4xl font-black text-charcoal">Pack Starter Complet</h1>
                <p className="text-gray-500 mt-2 leading-relaxed">
                  Tout ce qu&apos;il vous faut pour démarrer votre parcours de 30 jours : le bâton, les 4 capsules, le kit de nettoyage et le carnet de progression.
                </p>
              </div>

              {/* Prix */}
              <div className="bg-primary-light rounded-2xl p-4">
                <div className="flex items-baseline gap-3">
                  <span className="text-4xl font-black text-charcoal">22 000 FCFA</span>
                  <span className="text-lg text-gray-400 line-through">25 000 FCFA</span>
                  <span className="bg-primary text-white text-xs font-bold px-2 py-1 rounded-full">-12%</span>
                </div>
                <p className="text-sm text-primary font-semibold mt-1">💳 Paiement à la livraison · Économisez 3 000 FCFA</p>
              </div>

              {/* Contenu du pack */}
              <div>
                <p className="text-xs font-black uppercase tracking-widest text-gray-500 mb-3">Inclus dans le pack</p>
                <div className="space-y-2">
                  {PACK_CONTENTS.map(item => (
                    <div key={item.name} className="flex items-center gap-3 bg-white rounded-xl p-3 border border-gray-100">
                      <div className="relative w-12 h-12 flex-shrink-0">
                        <Image
                          src={item.image}
                          alt={item.name}
                          fill
                          className="object-contain"
                        />
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-bold text-charcoal">{item.name}</p>
                        <p className="text-xs text-gray-400">{item.desc}</p>
                      </div>
                      <span className={`text-xs font-black flex-shrink-0 ${item.value === 'Offert' ? 'text-primary' : 'text-gray-500'}`}>
                        {item.value}
                      </span>
                    </div>
                  ))}
                </div>
                <div className="mt-3 bg-cream rounded-xl p-3 flex items-center justify-between">
                  <span className="text-sm font-bold text-gray-500">Valeur totale</span>
                  <span className="text-sm text-gray-400 line-through">22 000 FCFA</span>
                  <span className="text-lg font-black text-primary">25 000 FCFA</span>
                </div>
              </div>

              <button onClick={() => setModalOpen(true)} className="btn-primary w-full py-5 text-base shadow-xl shadow-primary/30">
                🛒 Commander Maintenant
              </button>

              <div className="grid grid-cols-3 gap-3 text-center text-xs text-gray-500">
                {[['🛡️','Garantie','30 jours'],['🚚','Livraison','rapide'],['💳','Paiement','à réception']].map(([icon,l1,l2]) => (
                  <div key={l1} className="flex flex-col items-center gap-1">
                    <span className="text-lg">{icon}</span>
                    <span className="font-semibold">{l1}</span>
                    <span>{l2}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Pack detail */}
        <section className="bg-white py-14">
          <div className="max-w-5xl mx-auto px-4 sm:px-6">
            <h2 className="text-2xl md:text-3xl font-black text-charcoal text-center mb-10">Tout ce que vous recevez</h2>
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {PACK_CONTENTS.map(item => (
                <div key={item.name} className="bg-cream rounded-2xl p-5 text-center">
                 <div className="relative w-20 h-20 mx-auto mb-3">
                  <Image
                    src={item.image}
                    alt={item.name}
                    fill
                    className="object-contain"
                  />
                 </div>
                  <h3 className="font-black text-charcoal text-sm mb-1">{item.name}</h3>
                  <p className="text-xs text-gray-500 leading-relaxed">{item.desc}</p>
                  <p className={`text-xs font-black mt-2 ${item.value === 'Offert' ? 'text-primary' : 'text-gray-500'}`}>{item.value}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Comment utiliser */}
        <HowToUseSection onOrder={() => setModalOpen(true)} />

        {/* À quoi s'attendre */}
        <TimelineSection onOrder={() => setModalOpen(true)} />

        {/* Comparaison */}
        <ComparisonSection />

        {/* Témoignages */}
        <TestimonialsSection />
      </main>
      <Footer onOrder={() => setModalOpen(true)} />
      <OrderModal isOpen={modalOpen} onClose={() => setModalOpen(false)} product={PRODUCT_PACK} />
    </>
  )
}
