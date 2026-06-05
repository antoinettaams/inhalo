'use client'
import { useState } from 'react'

export default function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(null)

  const faqs = [
    {
      q: 'INHALO contient-il de la nicotine ?',
      a: 'Non. INHALO ne contient absolument aucune nicotine, aucun goudron, aucune substance chimique nocive. Nos capsules sont composées uniquement d\'extraits naturels d\'arômes (menthe, mangue, citron, fraise) qui offrent une expérience sensorielle agréable sans créer de dépendance.',
    },
    {
      q: 'Est-ce que ça marche vraiment pour arrêter de fumer ?',
      a: 'INHALO agit sur les deux dimensions de la dépendance au tabac : le geste (main-bouche) et la sensation buccale. En reproduisant fidèlement le rituel de la cigarette sans les substances nocives, il permet à votre cerveau de se déshabituer progressivement. 89% de nos utilisateurs rapportent une réduction significative de leur consommation dès les 10 premiers jours.',
    },
    {
      q: 'Comment se déroule la livraison au Bénin ?',
      a: 'Nous livrons partout au Bénin dans un délai de 24 à 48 heures pour Cotonou et les villes principales (Porto-Novo, Abomey-Calavi, Parakou, Bohicon), et 48 à 72 heures pour les autres localités. Le paiement se fait à la réception de votre commande — vous payez uniquement quand vous avez le produit entre les mains.',
    },
    {
      q: 'Puis-je utiliser INHALO en public ou au bureau ?',
      a: 'Oui ! C\'est l\'un des grands avantages d\'INHALO. Contrairement à la cigarette, il ne produit ni fumée, ni odeur désagréable, ni brûlure. Vous pouvez l\'utiliser discrètement dans la plupart des lieux. Il se glisse facilement dans une poche ou un sac.',
    },
    {
      q: 'Combien de temps dure une capsule aromatique ?',
      a: 'Chaque capsule dure en moyenne 2 à 3 semaines selon votre fréquence d\'utilisation. Votre Pack Starter inclut 4 capsules (les 4 saveurs), soit environ 2 mois de supply. Vous pouvez ensuite commander des recharges individuellement sur notre boutique.',
    },
    {
      q: 'Et si ça ne fonctionne pas pour moi ?',
      a: 'Nous offrons une garantie satisfait ou remboursé de 30 jours complète. Si vous n\'êtes pas satisfait pour quelque raison que ce soit dans les 30 jours suivant la réception, contactez-nous par WhatsApp ou email et nous procédons à un remboursement intégral, sans question ni condition.',
    },
  ]

  return (
    <section id="faq" className="py-16">
      <div className="max-w-3xl mx-auto px-4 sm:px-6">
        <div className="text-center mb-12">
          <h2 className="section-title">Questions fréquentes</h2>
          <p className="section-subtitle">Tout ce que vous voulez savoir avant de commander.</p>
        </div>

        <div className="space-y-3">
          {faqs.map((faq, i) => (
            <div
              key={i}
              className="bg-white rounded-2xl border border-gray-100 overflow-hidden"
            >
              <button
                className="w-full flex items-center justify-between p-5 text-left group"
                onClick={() => setOpenIndex(openIndex === i ? null : i)}
              >
                <span className="font-bold text-charcoal text-sm md:text-base pr-4 group-hover:text-primary transition-colors">
                  {faq.q}
                </span>
                <div className={`w-6 h-6 rounded-full flex items-center justify-center flex-shrink-0 transition-all ${openIndex === i ? 'bg-primary text-white rotate-45' : 'bg-cream-dark text-gray-500'}`}>
                  <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M12 4v16m8-8H4" />
                  </svg>
                </div>
              </button>

              <div className={`accordion-content ${openIndex === i ? 'open' : ''}`}>
                <div className="px-5 pb-5 text-sm text-gray-500 leading-relaxed border-t border-gray-50 pt-4">
                  {faq.a}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
