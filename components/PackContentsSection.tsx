import Image from 'next/image'

/* Checkmark icon */
const Check = () => (
  <span className="flex-shrink-0 w-6 h-6 rounded-md bg-primary flex items-center justify-center mt-0.5">
    <svg
      className="w-3.5 h-3.5"
      fill="none"
      viewBox="0 0 14 14"
      stroke="white"
      strokeWidth="2.2"
    >
      <path
        d="M2.5 7 L5.5 10 L11.5 4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  </span>
)

export default function PackContentsSection() {
  return (
    <section className="bg-white py-16 md:py-20">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">

        {/* Header */}
        <div className="text-center mb-14">
          <h2 className="text-3xl md:text-4xl font-black text-charcoal mb-3">
            Contenu du kit de démarrage
          </h2>

          <p className="text-gray-500 text-base">
            Tout ce dont vous avez besoin pour commencer votre aventure INHALO :
          </p>
        </div>

        {/* 2-column layout */}
        <div className="grid md:grid-cols-2 gap-12 items-center">

          {/* Colonne gauche — Image produit */}
          <div className="flex items-center justify-center">
            <div className="relative w-full max-w-sm aspect-square">
              <Image
                src="/images/inhalo-baton.png"
                alt="Stick INHALO"
                fill
                priority
                className="object-contain"
              />
            </div>
          </div>

          {/* Colonne droite — Contenu */}
          <div className="space-y-8">

            {/* Bloc 1 — Le bâton */}
            <div>
              <h3 className="text-2xl md:text-3xl font-black text-primary mb-3">
                Le bâton INHALO
              </h3>

              <p className="font-bold text-charcoal text-sm md:text-base leading-snug mb-3">
                Un dispositif élégant, réutilisable et sans pile, conçu pour un confort optimal lors du port de la main à la bouche.
              </p>

              <p className="text-gray-500 text-sm leading-relaxed">
                Fabriqué en acier inoxydable et en bois, avec un flux d&apos;air réglable pour une inhalation personnalisée.
                Conçu pour fonctionner parfaitement avec nos capsules aromatisées.
              </p>
            </div>

            {/* Bloc 2 — Saveurs */}
            <div>
              <p className="text-xs font-black text-charcoal uppercase tracking-widest mb-2">
                Choisissez votre humeur en une respiration
              </p>

              <p className="text-sm text-gray-500 mb-4">
                Choisissez parmi des capsules aromatisées naturelles infusées d&apos;huiles essentielles chacune dure jusqu&apos;à 3 jours :
              </p>

              <ul className="space-y-2.5">
                {[
                  'Énergie : Menthe Fraîche',
                  "Détente : Pastèque",
                  'Douceur : Fraise',
                ].map((flavor) => (
                  <li
                    key={flavor}
                    className="flex items-start gap-3 text-sm font-semibold text-charcoal"
                  >
                    <Check />
                    {flavor}
                  </li>
                ))}
              </ul>
            </div>

            {/* Bloc 3 — Kit de nettoyage */}
            <div>
              <h4 className="text-lg font-black text-primary mb-1">
                Kit de nettoyage
              </h4>

              <p className="text-sm text-gray-500 leading-relaxed">
                Un outil de nettoyage simple pour garder votre stick INHALO frais et efficace à chaque utilisation.
              </p>
            </div>

            {/* Bloc 4 — Suivi des habitudes */}
            <div>
              <h4 className="text-lg font-black text-primary mb-1">
                Suivi des habitudes
              </h4>

              <p className="text-sm text-gray-500 leading-relaxed">
                Restez constant et instaurez des routines conscientes grâce à votre carnet de suivi des habitudes inclus dans le pack.
              </p>
            </div>

          </div>
        </div>
      </div>
    </section>
  )
}