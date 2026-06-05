interface TimelineSectionProps {
  onOrder: () => void
}

const milestones = [
  {
    period: 'Jour 1 à 3',
    side: 'left',
    text: 'Vos papilles gustatives sont insensibles à cause des dommages causés par le vapotage.Les saveurs semblent faibles, voire absentes. Ce n\'est pas un échec : votre corps commence à guérir.',
    bullets: [
      'Les envies irrésistibles sont intenses, mais INHALO vous aide à les surmonter.',
      'Chaque inspiration commence à remodeler votre cerveau.',
      'Vous faites déjà ce que 97 % des fumeurs ne peuvent pas faire.',
    ],
  },
  {
    period: 'Jour 4–10',
    side: 'right',
    text: 'Soudain, vous respirez mieux le matin. Votre énergie remonte. Le brouillard se dissipe.',
    bullets: [
      'Les envies de cigarettes diminuent de 40 %.',
      'La toux matinale commence à disparaître.',
      'La première fois, vous oubliez de penser à vapoter.',
      'Votre niveau d\'énergie vous surprendra.',
    ],
  },
  {
    period: 'Jours 11 à 21',
    side: 'left',
    text: 'C\'est à ce moment là que beaucoup abandonnent. Pas vous. Tout change.',
    bullets: [
      '89 % de nos utilisateurs n\'ont plus aucune envie de vapoter.',
      'La nourriture retrouve son goût incroyable.',
      'Vos proches remarquent que vous sentez différemment.',
      'Vous choisissez INHALO par plaisir, non par nécessité.',
    ],
  },
  {
    period: 'Jours 22 à 30',
    side: 'right',
    text: 'C\'est fini. Vous avez gagné. C\'est votre vie maintenant.',
    bullets: [
      'Les envies ne sont plus qu\'un lointain souvenir.',
      'Vos poumons vous semblent rajeunis de 10 ans.',
      'Vous avez déjà économisé plus de 15 000 FCFA.',
      'Vous avez fait ce que la plupart ne feront jamais.',
    ],
  },
]

export default function TimelineSection({ onOrder }: TimelineSectionProps) {
  return (
    <section className="bg-white py-20">
      <div className="max-w-5xl mx-auto px-4 sm:px-6">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="section-title">À quoi s&apos;attendre</h2>
          <p className="section-subtitle">
            Vous envisagez de changer ? Voici à quoi pourraient ressembler vos 30 premiers jours :
          </p>
        </div>

        {/* Zigzag Timeline */}
        <div className="relative">
          {/* Center vertical line */}
          <div className="absolute left-1/2 top-0 bottom-0 w-0.5 bg-gray-200 -translate-x-1/2 hidden md:block" />

          <div className="space-y-0">
            {milestones.map((m, i) => (
              <div key={m.period} className="relative">
                {/* Period pill — always centered */}
                <div className="flex justify-center relative z-10 py-6">
                  <div className="bg-primary text-white text-sm font-bold px-5 py-2 rounded-full shadow-sm">
                    {m.period}
                  </div>
                </div>

                {/* Card — alternates left / right */}
                <div
                  className={`flex mb-8 ${
                    m.side === 'left'
                      ? 'md:justify-start justify-center'
                      : 'md:justify-end justify-center'
                  }`}
                >
                  <div className="w-full md:w-[46%] bg-white border border-gray-100 rounded-2xl p-6 shadow-sm">
                    <p className="text-gray-600 text-sm leading-relaxed mb-4">{m.text}</p>
                    <ul className="space-y-2">
                      {m.bullets.map((b) => (
                        <li key={b} className="flex items-start gap-2 text-sm text-gray-700">
                          <div className="flex-shrink-0 w-5 h-5 rounded-full bg-primary flex items-center justify-center mt-0.5">
                            <svg className="w-3 h-3" fill="none" viewBox="0 0 12 12" stroke="white" strokeWidth="2">
                              <path d="M2.5 6l2.5 2.5 4.5-5" strokeLinecap="round" strokeLinejoin="round"/>
                            </svg>
                          </div>
                          <span>{b}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* CTA */}
        <div className="text-center mt-10">
          <button onClick={onOrder} className="btn-primary px-10 py-4 shadow-lg shadow-primary/25">
            Commencer mon parcours de 30 jours
          </button>
        </div>
      </div>

      {/* Scrolling trust ticker */}
      <div className="mt-16 bg-charcoal text-white overflow-hidden py-3">
        <div className="flex whitespace-nowrap animate-marquee gap-0">
          {[...Array(3)].map((_, rep) => (
            <span key={rep} className="flex items-center gap-12 px-6">
              {[
                { icon: '♡', text: 'Plus de 1 500 vies transformées au Bénin' },
                { icon: '↩', text: 'Satisfait ou remboursé — 30 jours' },
                { icon: '☆', text: 'Plus de 1 247 avis 5 étoiles' },
                { icon: '♡', text: 'Livraison rapide partout au Bénin' },
                { icon: '↩', text: 'Paiement à la livraison' },
                { icon: '☆', text: 'Sans nicotine, 100 % naturel' },
              ].map((item) => (
                <span key={item.text} className="inline-flex items-center gap-2 text-sm font-medium">
                  <span className="text-primary">{item.icon}</span>
                  {item.text}
                </span>
              ))}
            </span>
          ))}
        </div>
      </div>
    </section>
  )
}
