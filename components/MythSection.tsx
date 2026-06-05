'use client'
import { useState } from 'react'

interface MythSectionProps {
  onOrder: () => void
}

const myths = [
  {
    myth: '« Vapoter, c\'est simplement de la vapeur d\'eau inoffensive. »',
    truth:
      'FAUX. Les cigarettes électroniques contiennent de la glycérine végétale, du propylène glycol et des arômes chimiques synthétiques. Chauffés à haute température, ces composants produisent des particules ultra-fines qui pénètrent profondément dans les poumons. Des études montrent des inflammations pulmonaires similaires à celles causées par le tabac classique.',
  },
  {
    myth: '« Pas de nicotine = pas de dépendance. »',
    truth:
      'FAUX. La dépendance à la cigarette est autant comportementale que chimique. Le geste main-bouche, le rituel des pauses, la sensation buccale — tout cela crée des circuits neuronaux puissants. C\'est précisément pourquoi INHALO agit sur le geste et non uniquement sur la nicotine. Sans cibler l\'habitude, le manque revient.',
  },
  {
    myth: '« Mes papilles gustatives sont en parfait état. »',
    truth:
      'PAS TOUT À FAIT. La fumée et les aérosols chimiques réduisent progressivement la sensibilité des récepteurs gustatifs et olfactifs. La plupart des fumeurs ne réalisent l\'étendue des dégâts qu\'après avoir arrêté : en 2 à 3 semaines, les saveurs et les odeurs reviennent avec une intensité surprenante.',
  },
  {
    myth: '« Les huiles essentielles, c\'est juste un truc de spa. »',
    truth:
      'FAUX. Les huiles essentielles de menthe, citron et plantes aromatiques agissent sur le système limbique — la zone du cerveau qui gère les émotions et les envies. Des études en aromacologie démontrent leur effet sur la réduction de l\'anxiété et des comportements compulsifs. INHALO utilise ces principes actifs naturels de façon précise et ciblée.',
  },
  {
    myth: '« De toute façon, rien ne fonctionne. »',
    truth:
      'FAUX. Beaucoup d\'échecs viennent d\'une approche inadaptée : les patchs remplacent la nicotine mais ignorent le geste ; la volonté seule confronte le cerveau à un manque brutal. INHALO combine le remplacement gestuel, l\'aromathérapie et un programme de 30 jours pour agir sur toutes les dimensions de la dépendance. 87 % de nos utilisateurs constatent une réduction significative dès les 10 premiers jours.',
  },
]

export default function MythSection({ onOrder }: MythSectionProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(null)

  return (
    <section className="bg-[#253830] py-16 md:py-20">
      <div className="max-w-3xl mx-auto px-4 sm:px-6">

        {/* Header */}
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-black text-white mb-4">
            Science contre mythe
          </h2>
          <p className="text-white/60 text-sm md:text-base leading-relaxed max-w-xl mx-auto">
            Il n&apos;y a pas de honte à être mal informé l&apos;industrie du tabac s&apos;en est assurée.
            Déconstruisons les mythes un par un, grâce à la science (et un peu de bon sens).
          </p>
        </div>

        {/* Accordion items avec cercles numérotés + ligne verticale */}
        <div className="relative">
          {/* Ligne verticale connectant les cercles */}
          <div className="absolute left-5 top-5 bottom-5 w-0.5 bg-[#E8A830]/30" style={{ left: '20px' }}/>

          <div className="space-y-0">
            {myths.map((item, i) => {
              const isOpen = openIndex === i
              return (
                <div key={i} className="relative">
                  {/* Row : cercle + question + chevron */}
                  <button
                    className="w-full flex items-center gap-5 py-5 text-left group"
                    onClick={() => setOpenIndex(isOpen ? null : i)}
                  >
                    {/* Cercle numéroté orange */}
                    <div className="flex-shrink-0 w-10 h-10 rounded-full bg-[#E8A830] flex items-center justify-center z-10">
                      <span className="text-white font-black text-sm">{i + 1}</span>
                    </div>

                    {/* Texte mythe */}
                    <span className="flex-1 text-white font-bold text-base md:text-lg leading-snug group-hover:text-[#E8A830] transition-colors">
                      {item.myth}
                    </span>

                    {/* Chevron */}
                    <div className={`flex-shrink-0 text-[#E8A830] transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`}>
                      <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7"/>
                      </svg>
                    </div>
                  </button>

                  {/* Réponse (accordion) */}
                  <div className={`accordion-content ${isOpen ? 'open' : ''}`}>
                    <div className="pl-15 pb-5 ml-14">
                      <p className="text-white/70 text-sm leading-relaxed border-l-2 border-[#E8A830]/40 pl-4">
                        {item.truth}
                      </p>
                    </div>
                  </div>

                  {/* Séparateur */}
                  {i < myths.length - 1 && (
                    <div className="ml-14 h-px bg-white/10"/>
                  )}
                </div>
              )
            })}
          </div>
        </div>

        {/* CTA */}
        <div className="text-center mt-12">
          <p className="text-white/60 text-sm mb-5">
            Vous connaissez maintenant la vérité. La prochaine étape, c&apos;est à vous de la faire.
          </p>
          <button
            onClick={onOrder}
            className="bg-primary text-white font-black py-4 px-10 rounded-full uppercase tracking-widest text-sm hover:bg-primary-dark transition-colors shadow-lg shadow-primary/30"
          >
            Commencer avec INHALO
          </button>
          <p className="text-white/40 text-xs mt-3">Paiement à la livraison · Garantie 30 jours</p>
        </div>

      </div>
    </section>
  )
}
