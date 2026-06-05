interface FooterProps {
  onOrder: () => void
}

export default function Footer({ onOrder }: FooterProps) {
  return (
    <footer className="bg-charcoal text-white">
      {/* Final CTA banner */}
      <div className="bg-primary py-12 text-center px-4">
        <h2 className="text-3xl md:text-4xl font-black mb-3">Prêt à commencer ?</h2>
        <p className="text-white/80 mb-6 max-w-lg mx-auto">
          Rejoignez les 500+ Béninois qui ont déjà choisi leur santé. Commandez maintenant et recevez INHALO demain.
        </p>
        <button onClick={onOrder} className="bg-white text-primary font-black py-4 px-10 rounded-full uppercase tracking-widest text-sm hover:bg-cream transition-colors shadow-lg">
          Commander Maintenant
        </button>
        <p className="text-white/60 text-xs mt-3">Paiement à la livraison · Garantie 30 jours · Livraison gratuite</p>
      </div>

      {/* Footer content */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-12 grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
        {/* Brand */}
        <div>
          <div className="flex items-center gap-2 mb-4">
            <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center">
              <svg viewBox="0 0 24 24" fill="white" className="w-4 h-4">
                <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8zm-1-13h2v6h-2zm0 8h2v2h-2z"/>
              </svg>
            </div>
            <span className="text-xl font-black">INHALO</span>
          </div>
          <p className="text-gray-400 text-sm leading-relaxed">
            L&apos;inhalateur à vapeur et à saveurs conçu pour aider les fumeurs béninois à reprendre le contrôle de leur santé.
          </p>
        </div>

        {/* Quick links */}
        <div>
          <h4 className="font-bold text-sm uppercase tracking-wider mb-4">Navigation</h4>
          <ul className="space-y-2 text-sm text-gray-400">
            <li><a href="#produit" className="hover:text-white transition-colors">Notre Produit</a></li>
            <li><a href="#comment" className="hover:text-white transition-colors">Comment ça marche</a></li>
            <li><a href="#temoignages" className="hover:text-white transition-colors">Témoignages</a></li>
            <li><a href="#faq" className="hover:text-white transition-colors">FAQ</a></li>
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h4 className="font-bold text-sm uppercase tracking-wider mb-4">Contact</h4>
          <ul className="space-y-2 text-sm text-gray-400">
            <li className="flex items-center gap-2">
              <svg className="w-4 h-4 text-primary flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                <path d="M2 3a1 1 0 011-1h2.153a1 1 0 01.986.836l.74 4.435a1 1 0 01-.54 1.06l-1.548.773a11.037 11.037 0 006.105 6.105l.774-1.548a1 1 0 011.059-.54l4.435.74a1 1 0 01.836.986V17a1 1 0 01-1 1h-2C7.82 18 2 12.18 2 5V3z"/>
              </svg>
              <a href="https://wa.me/2290143757982">WhatsApp</a>
            </li>
            <li className="flex items-center cursor-pointer gap-2">
              <svg className="w-4 h-4 text-primary flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"/>
              </svg>
              <a href="mailto:antoinettaams@gmail.com">E-mail</a>
            </li>
            <li className="flex items-center gap-2">
              <svg className="w-4 h-4 text-primary flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"/>
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"/>
              </svg>
              Cotonou, Bénin
            </li>
          </ul>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-white/10 py-5 px-4">
        <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-gray-500">
          <p>© 2024 INHALO Bénin. Tous droits réservés.</p>
        </div>
      </div>
    </footer>
  )
}
