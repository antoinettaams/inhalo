'use client'
import { useState } from 'react'
import Link from 'next/link'
import Header from '@/components/Header'
import Footer from '@/components/Footer'
import BatonSaveursModal from '@/components/BatonSaveursModal'
import HowToUseSection from '@/components/HowToUseSection'
import TimelineSection from '@/components/TimelineSection'
import ComparisonSection from '@/components/ComparisonSection'
import TestimonialsSection from '@/components/TestimonialsSection'
import MythSection from '@/components/MythSection'
import FaqSection from '@/components/FaqSection'
import Image from 'next/image'

const FLAVORS = [
  {
    name: 'Menthe Fraîche',
    image: '/images/menthe.png',
    color: '#2B9E6E',
    bg: '#E8F7F1',
    desc: 'Fraîcheur intense...',
  },
  {
    name: 'Mangue Tropicale',
    image: '/images/mangue.png',
    color: '#D4924A',
    bg: '#FFF4E8',
    desc: 'Douceur fruitée...',
  },
  {
    name: 'Citron-Gingembre',
    image: '/images/citron.png',
    color: '#D4A820',
    bg: '#FEFCE8',
    desc: 'Tonifiant...',
  },
  {
    name: 'Fraise des bois',
    image: '/images/fraise.png',
    color: '#E05080',
    bg: '#FFF0F4',
    desc: 'Goût sucré...',
  },
]

export default function BatonSaveursPage() {
  const [modalOpen, setModalOpen] = useState(false)
  const [activeTab, setActiveTab] = useState<'baton' | 'saveurs'>('baton')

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
          <span className="text-charcoal font-medium">Bâton + Saveurs</span>
        </div>

        {/* Hero produit */}
        <section className="max-w-6xl mx-auto px-4 sm:px-6 pb-16">
          <div className="grid md:grid-cols-2 gap-12 items-start">

            {/* Galerie avec onglets */}
            <div className="space-y-3">
              {/* Tabs illustration */}
              <div className="grid grid-cols-2 gap-2 mb-3">
                {(['baton','saveurs'] as const).map(tab => (
                  <button key={tab} onClick={() => setActiveTab(tab)}
                    className={`py-2 rounded-xl text-xs font-black uppercase tracking-wider transition-all border-2 ${
                      activeTab === tab
                        ? 'bg-primary text-white border-primary'
                        : 'bg-white text-gray-500 border-gray-200 hover:border-primary/40'
                    }`}>
                    {tab === 'baton' ? '🪵 Le Bâton' : '🌿 Les Saveurs'}
                  </button>
                ))}
              </div>

                <div className="relative rounded-2xl overflow-hidden aspect-square bg-white">
                  <Image
                    src={
                      activeTab === 'baton'
                        ? '/images/inhalo-baton.png'
                        : '/images/saveurs.png'
                    }
                    alt={activeTab === 'baton' ? 'Bâton INHALO' : 'Capsules INHALO'}
                    fill
                    className="object-cover"
                  />
                </div>
            </div>

            {/* Infos produit */}
            <div className="space-y-5">
              <div>
                <Link href="/produits" className="text-xs text-primary font-semibold hover:underline">← Retour aux produits</Link>
                <div className="flex text-yellow-400 mt-3 mb-1">
                  {[...Array(5)].map((_,i) => <svg key={i} className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"/></svg>)}
                </div>
                <p className="text-xs text-gray-400 mb-3">4,8 / 5 · 689 avis</p>
                <h1 className="text-3xl md:text-4xl font-black text-charcoal">Bâton INHALO + Saveurs</h1>
                <p className="text-gray-500 mt-2 leading-relaxed">
                  Composez librement votre commande : choisissez le bâton seul, des sachets de saveurs à la carte, ou les deux — dans les quantités que vous souhaitez.
                </p>
              </div>

              {/* Tarifs */}
              <div className="grid grid-cols-2 gap-3">
                <div className="bg-primary-light rounded-2xl p-4 text-center">
                  <p className="text-xs text-primary font-bold uppercase tracking-wider mb-1"> Le Bâton</p>
                  <p className="text-2xl font-black text-charcoal">20 000 <span className="text-base font-bold">FCFA</span></p>
                  <p className="text-xs text-gray-400 mt-1">Acier inox + bois naturel</p>
                </div>
                <div className="bg-[#FFF4E8] rounded-2xl p-4 text-center">
                  <p className="text-xs font-bold uppercase tracking-wider mb-1" style={{ color: '#D4924A' }}> Par sachet</p>
                  <p className="text-2xl font-black text-charcoal">1 000 <span className="text-base font-bold">FCFA</span></p>
                  <p className="text-xs text-gray-400 mt-1">Dure environ 72 heures</p>
                </div>
              </div>

              {/* Avantages bâton */}
              <div>
                <p className="text-xs font-black uppercase tracking-widest text-gray-500 mb-2">Le bâton inclut</p>
                <ul className="space-y-2">
                  {['Acier inoxydable + bois naturel premium', 'Flux d\'air réglable (molette de précision)', 'Compatible avec toutes les capsules INHALO', 'Réutilisable — aucune batterie'].map(item => (
                    <li key={item} className="flex items-start gap-2.5 text-sm text-gray-700">
                      <div className="flex-shrink-0 w-4 h-4 rounded-full bg-primary flex items-center justify-center mt-0.5">
                        <svg className="w-2.5 h-2.5" fill="none" viewBox="0 0 12 12" stroke="white" strokeWidth="2.2">
                          <path d="M2 6l3 3 5-5" strokeLinecap="round" strokeLinejoin="round"/>
                        </svg>
                      </div>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>

              {/* Saveurs disponibles */}
              <div>
                <p className="text-xs font-black uppercase tracking-widest text-gray-500 mb-2">4 saveurs disponibles · 1 000 FCFA chacune</p>
                <div className="grid grid-cols-2 gap-2">
                  {FLAVORS.map(f => (
                    <div key={f.name} className="rounded-xl p-2.5 flex items-center gap-2" style={{ backgroundColor: f.bg }}>
                      <Image
                        src={f.image}
                        alt={f.name}
                        width={40}
                        height={40}
                        className="object-contain"
                      />
                      <span className="text-xs font-bold" style={{ color: f.color }}>{f.name}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* CTA */}
              <button onClick={() => setModalOpen(true)}
                className="btn-primary w-full py-5 text-base shadow-xl shadow-primary/30">
                🛒 Composer ma commande
              </button>

              {/* Trust */}
              <div className="grid grid-cols-3 gap-3 text-center text-xs text-gray-500">
                {[['🛡️','Garantie','30 jours'],['🚚','Livraison','rapide'],['💳','Paiement','à réception']].map(([icon,l1,l2]) => (
                  <div key={l1} className="flex flex-col items-center gap-0.5">
                    <span className="text-lg">{icon}</span>
                    <span className="font-semibold">{l1}</span>
                    <span>{l2}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Saveurs détaillées */}
        <section className="bg-white py-14">
          <div className="max-w-5xl mx-auto px-4 sm:px-6">
            <h2 className="text-2xl md:text-3xl font-black text-charcoal text-center mb-10">Les 4 saveurs INHALO</h2>
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {FLAVORS.map(f => (
                <div key={f.name} className="rounded-2xl p-5 text-center" style={{ backgroundColor: f.bg }}>
                  <div className="flex justify-center mb-3">
                    <Image
                      src={f.image}
                      alt={f.name}
                      width={80}
                      height={80}
                      className="object-contain"
                    />
                  </div>
                  <h3 className="font-black mb-2" style={{ color: f.color }}>{f.name}</h3>
                  <p className="text-xs text-gray-500 leading-relaxed mb-2">{f.desc}</p>
                  <p className="text-xs font-bold" style={{ color: f.color }}>1 000 FCFA / sachet</p>
                </div>
              ))}
            </div>

            <div className="text-center mt-8">
              <button onClick={() => setModalOpen(true)} className="btn-primary px-10 py-4">
                Choisir mes saveurs →
              </button>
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
        
        {/*MythSection*/}
        <MythSection onOrder={() => setModalOpen(true)} />

        {/*FaqSection*/}
        <FaqSection />
      </main>

      <Footer onOrder={() => setModalOpen(true)} />
      <BatonSaveursModal isOpen={modalOpen} onClose={() => setModalOpen(false)} />
    </>
  )
}
