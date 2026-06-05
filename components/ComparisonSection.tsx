import Image from 'next/image'

const rows = [
  {
    inhalo: 'Huiles essentielles naturelles',
    vape: 'Plus de 200 produits chimiques toxiques recouvrent vos poumons',
  },
  {
    inhalo: 'Zéro nicotine, zéro dépendance',
    vape: 'Plus addictif que les cigarettes',
  },
  {
    inhalo: "Pas de vapeur, pas de risque d'exposition indirecte",
    vape: 'Des nuages de produits chimiques affectent tout le monde',
  },
  {
    inhalo: 'Coûte moins de 250 FCFA/jour',
    vape: 'Peut coûter plus de 200 000 FCFA/an',
  },
  {
    inhalo: 'Aucune batterie ni recharge nécessaire',
    vape: "Nécessite de l'énergie et de l'entretien",
  },
  {
    inhalo: 'Guérit votre corps naturellement',
    vape: 'Détruit le goût et la capacité pulmonaire',
  },
  {
    inhalo: 'Libérez-vous en 30 jours',
    vape: 'Piégé pendant des années',
  },
]

export default function ComparisonSection() {
  return (
    <section className="bg-[#F5EDE0] py-16 md:py-20">
      <div className="max-w-5xl mx-auto px-4 sm:px-6">

        {/* Header */}
        <div className="text-center mb-10 max-w-4xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-black text-charcoal mb-4 leading-tight">
            Mieux que les patchs. Plus sûr que les cigarettes électroniques.
          </h2>

          <p className="text-gray-600 text-sm md:text-base mb-2">
            La plupart des « outils pour arrêter de consommer » sont soit perçus
            comme une punition, soit ne font que remplacer une addiction par une autre.
          </p>

          <p className="text-gray-700 text-sm md:text-base mb-1">
            INHALO propose une approche différente : il{' '}
            <strong>remplace l&apos;habitude</strong>, pas la substance chimique.
          </p>

          <p className="text-gray-600 text-sm md:text-base">
            Sans nicotine. Sans culpabilité. Sans stress. Une façon naturelle de
            reprendre le contrôle.
          </p>
        </div>

        {/* Product cards */}
        <div className="grid grid-cols-2 gap-4 mb-6 max-w-2xl mx-auto">

          {/* INHALO */}
          <div className="bg-white rounded-2xl border-2 border-primary p-4 aspect-[4/3]">
            <div className="relative w-full h-full">
              <Image
                src="/images/inhalo-baton.png"
                alt="INHALO"
                fill
                priority
                className="object-contain"
              />
            </div>
          </div>

          {/* Vape */}
          <div className="bg-white rounded-2xl border border-gray-200 p-4 aspect-[4/3]">
            <div className="relative w-full h-full">
              <Image
                src="/images/cigarette-electronique.png"
                alt="Cigarette électronique"
                fill
                className="object-contain"
              />
            </div>
          </div>

        </div>

        {/* Comparison rows */}
        <div className="max-w-2xl mx-auto space-y-3">
          {rows.map((row) => (
            <div
              key={row.inhalo}
              className="grid grid-cols-2 gap-3 items-center"
            >
              {/* INHALO */}
              <div className="bg-primary rounded-full px-4 py-2.5 flex items-center justify-between gap-2">
                <span className="text-white text-xs md:text-sm font-bold leading-snug text-center flex-1">
                  {row.inhalo}
                </span>

                <div className="flex-shrink-0 w-6 h-6 rounded-full bg-white/25 border-2 border-white flex items-center justify-center">
                  <svg
                    className="w-3.5 h-3.5"
                    fill="none"
                    viewBox="0 0 14 14"
                    stroke="white"
                    strokeWidth="2.5"
                  >
                    <path
                      d="M2.5 7 L5.5 10 L11.5 4"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </div>
              </div>

              {/* Vape */}
              <div className="flex items-start gap-2.5">
                <div className="flex-shrink-0 w-6 h-6 rounded-full bg-red-500 flex items-center justify-center mt-0.5">
                  <svg
                    className="w-3.5 h-3.5"
                    fill="none"
                    viewBox="0 0 14 14"
                    stroke="white"
                    strokeWidth="2.5"
                  >
                    <path
                      d="M3 3 L11 11 M11 3 L3 11"
                      strokeLinecap="round"
                    />
                  </svg>
                </div>

                <p className="text-sm text-charcoal font-medium leading-snug">
                  {row.vape}
                </p>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  )
}