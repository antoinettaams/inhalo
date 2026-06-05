'use client'

interface HeroProps {
  onOrder: () => void
}

export default function Hero({ onOrder }: HeroProps) {
  return (
    <section className="bg-cream py-12 md:py-16 border-b border-cream-dark">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 text-center">
        {/* Badge */}
        <div className="inline-flex items-center gap-2 bg-primary-light text-primary font-semibold text-xs uppercase tracking-widest px-4 py-2 rounded-full mb-6">
          <span className="w-1.5 h-1.5 rounded-full bg-primary inline-block"></span>
          500+ Béninois déjà libérés de la cigarette
        </div>

        {/* Main headline */}
        <h1 className="text-4xl md:text-6xl font-black text-charcoal leading-[1.1] mb-4">
          Il est temps de se débarrasser de cette mauvaise habitude !
        </h1>

        {/* Sub-headline */}
        <p className="text-lg md:text-xl text-gray-500 mb-8 max-w-2xl mx-auto">
         La méthode naturelle qui a permis à plus de 500 personnes d'arrêter de vapoter.
        </p>

        {/* Trust badges */}
        <div className="flex flex-wrap items-center justify-center gap-6 mb-8 text-sm text-gray-600">
          <div className="flex items-center gap-1.5">
            <svg className="w-4 h-4 text-primary" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
            </svg>
            Garantie satisfait ou remboursé 30 jours
          </div>
          <div className="flex items-center gap-1.5">
            <svg className="w-4 h-4 text-primary" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
            </svg>
            Livraison rapide au Bénin
          </div>
          <div className="flex items-center gap-1.5">
            <svg className="w-4 h-4 text-primary" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
            </svg>
            Paiement à la livraison
          </div>
        </div>

        <button onClick={onOrder} className="btn-primary text-base px-10 py-4 shadow-lg shadow-primary/25">
          Commander Maintenant
        </button>
      </div>
    </section>
  )
}
