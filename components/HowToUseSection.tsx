interface HowToUseSectionProps {
  onOrder: () => void
}

/* ─── Data ─────────────────────────────────────────────────────────────────── */

const steps = [
  {
    label: 'Étape 1',
    desc: 'Insérez le noyau aromatisé dans le bâtonnet.',
    image: '/images/step-1.png',
  },
  {
    label: 'Étape 2',
    desc: "Réglez le flux d'air selon votre tirage préféré.",
    image: '/images/step-2.png',
  },
  {
    label: 'Étape 3',
    desc: "Inhalations lentes et conscientes. Ressentez l'action des huiles essentielles. Voici votre nouveau rituel.",
    image: '/images/step-3.png',
  },
  {
    label: 'Étape 4',
    desc: "Chaque cartouche dure 72 heures environ. Quand la saveur s'estompe, remplacez-la. C'est tout.",
    image: '/images/step-4.png',
  },
]

/* ─── Component ─────────────────────────────────────────────────────────────── */

export default function HowToUseSection({ onOrder }: HowToUseSectionProps) {
  return (
    <section id="comment" className="bg-white py-16 border-t border-gray-50">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">

        {/* Header */}
        <div className="text-center mb-14">
          <h2 className="text-3xl md:text-4xl font-black text-charcoal mb-4">
            Comment utiliser
          </h2>

          <p className="text-gray-500 text-base max-w-lg mx-auto leading-relaxed">
            Pas de recharge, pas de boutons, pas de complications. Il suffit de
            changer la cartouche, de régler le flux d&apos;air et de profiter
            n&apos;importe où, n&apos;importe quand.
          </p>
        </div>

        {/* Steps */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-10">
          {steps.map(({ label, desc, image }) => (
            <div key={label} className="flex flex-col items-start gap-3">

              {/* Illustration */}
              <div className="w-36 h-36 flex items-center justify-center">
                <img
                  src={image}
                  alt={label}
                  className="w-full h-full object-contain"
                />
              </div>

              <p className="text-lg font-black text-charcoal">
                {label}
              </p>

              <p className="text-sm text-gray-500 leading-relaxed">
                {desc}
              </p>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="text-center mt-12">
          <button
            onClick={onOrder}
            className="btn-primary px-10 py-4"
          >
            Je veux essayer INHALO
          </button>

          <p className="text-xs text-gray-400 mt-3">
            Livraison 24–48h à Cotonou · Paiement à réception
          </p>
        </div>
      </div>
    </section>
  )
}