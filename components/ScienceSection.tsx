const pillars = [
  {
    title: "Ce n'est pas la nicotine. C'est l'habitude.",
    body1:
      "La plupart des addictions ne sont pas d'origine chimique, mais comportementale. Vous répétez le même mouvement main-bouche des centaines de fois par jour. Voilà le vrai cycle.",
    body2:
      "INHALO offre à votre corps une action physique et saine pour remplacer l'envie dès qu'elle se manifeste.",
    icon: (
      /* Tête de profil + deux flèches circulaires autour */
      <svg viewBox="0 0 32 32" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="w-7 h-7">
        {/* Crâne / visage – profil orienté à droite */}
        <path d="M18 5 Q24 5 24 11.5 Q24 16 21 17 L21 21 Q21 23 19 23 L15 23 Q13 23 13 21 L13 17 Q10 16 10 11.5 Q10 5 16 5 Z"/>
        {/* Oreille */}
        <path d="M24 11 Q26 11 26 13.5 Q26 16 24 16"/>
        {/* Arc gauche montant (bas vers haut) */}
        <path d="M7 21 Q3 17 4 11 Q5 8 8 6"/>
        <path d="M7 21 L5 18.5 M7 21 L9.5 21.5"/>
        {/* Arc droit descendant (haut vers bas) */}
        <path d="M27 9 Q30 13 29 19 Q28 22 25 24"/>
        <path d="M27 9 L29 11.5 M27 9 L24.5 8.5"/>
      </svg>
    ),
  },
  {
    title: "Les huiles essentielles apaisent les envies naturellement.",
    body1:
      "Il est prouvé que des senteurs comme la menthe et les agrumes détendent le centre du cerveau responsable des envies. Ils contribuent à apaiser les tensions et à réduire l'anxiété pendant le sevrage.",
    body2:
      "INHALO les utilise pour soutenir votre système nerveux sans nicotine, médicaments ni produits chimiques.",
    icon: (
      /* Flacon pipette + 3 feuilles */
      <svg viewBox="0 0 32 32" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="w-7 h-7">
        {/* Bulbe caoutchouc (sommet) */}
        <path d="M14 2 Q12 2 12 4.5 Q12 6.5 14 7 L14 8 L18 8 L18 7 Q20 6.5 20 4.5 Q20 2 18 2 Z"/>
        {/* Col + corps flacon */}
        <rect x="14.5" y="8" width="3" height="3" rx="1"/>
        <rect x="13" y="11" width="6" height="11" rx="3"/>
        {/* Embout et goutte */}
        <path d="M15 22 L16 26 L17 22"/>
        <circle cx="16" cy="28" r="1.2"/>
        {/* Feuille gauche */}
        <path d="M11 19 Q5 16 6.5 10 Q11 12 10 17"/>
        <line x1="6.5" y1="10" x2="11" y2="19"/>
        {/* Feuille droite */}
        <path d="M21 19 Q27 16 25.5 10 Q21 12 22 17"/>
        <line x1="25.5" y1="10" x2="21" y2="19"/>
        {/* Petite feuille centrale bas */}
        <path d="M13 24 Q10 28 6 27 Q7 23 11 24"/>
        <line x1="6" y1="27" x2="13" y2="24"/>
      </svg>
    ),
  },
  {
    title: "Votre cerveau a besoin d'une réinitialisation, pas d'un choc.",
    body1:
      "Le changement se produit par phases.\nSemaine 1 = réglage. Semaine 2 = recâblage. Semaine 3 = nouvelle boucle.",
    body2:
      "INHALO est conçu pour accompagner ce calendrier en facilitant la gestion de chaque envie.",
    icon: (
      /* Profil tête gauche + cerveau + lignes circuits sortantes */
      <svg viewBox="0 0 32 32" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="w-7 h-7">
        {/* Contour tête – profil gauche */}
        <path d="M19 4 Q25 4 25 11 Q25 16 21 17 L21 22 Q21 24 19 24 L13 24 Q11 24 11 22 L11 17 Q7 16 7 11 Q7 4 13 4 Z"/>
        {/* Cerveau (formes organiques) */}
        <path d="M12 10 Q13 8 15 9 Q16 7 18 8 Q20 9 19 11 Q20 13 18.5 13.5 Q18 15 16 14.5 Q14 15 13 13.5 Q11.5 12.5 12 10Z"/>
        {/* Nœuds (points ronds) */}
        <circle cx="22" cy="9" r="1.1" fill="currentColor" stroke="none"/>
        <circle cx="26" cy="7" r="1.1" fill="currentColor" stroke="none"/>
        <circle cx="28" cy="12" r="1.1" fill="currentColor" stroke="none"/>
        <circle cx="25" cy="15" r="1.1" fill="currentColor" stroke="none"/>
        {/* Lignes circuits */}
        <path d="M19.5 9.5 L22 9 L26 7"/>
        <path d="M19.5 11.5 L28 12"/>
        <path d="M19.5 13.5 L25 15"/>
        <path d="M22 9 L28 12"/>
      </svg>
    ),
  },
  {
    title: "Vos poumons guérissent en 14 jours",
    body1:
      "La respiration s'améliore. Le goût revient. L'énergie augmente. INHALO ne se contente pas de vous aider à arrêter il permet à votre corps de vous montrer pourquoi cela en vaut la peine.",
    body2:
      "Et ça commence plus vite que vous ne le pensez.",
    icon: (
      /* Deux flèches circulaires + cercle + checkmark */
      <svg viewBox="0 0 32 32" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="w-7 h-7">
        {/* Arc supérieur gauche → droite */}
        <path d="M8 9 Q5 16 9 22"/>
        <path d="M8 9 L11 9.5 M8 9 L8 12.5"/>
        {/* Arc inférieur droite → gauche */}
        <path d="M24 23 Q27 16 23 10"/>
        <path d="M24 23 L21 22.5 M24 23 L24 19.5"/>
        {/* Cercle intérieur */}
        <circle cx="16" cy="16" r="6.5"/>
        {/* Checkmark */}
        <path d="M12.5 16 L15 19 L20.5 12.5" strokeWidth="1.8"/>
      </svg>
    ),
  },
]

export default function ScienceSection() {
  return (
    <section className="bg-[#F7F7F2] py-20">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">

        {/* Header */}
        <div className="text-center mb-14">
          <h2 className="text-3xl md:text-4xl font-black text-charcoal mb-4">
            La science derrière INHALO
          </h2>
          <p className="text-gray-500 text-base max-w-xl mx-auto leading-relaxed">
            Fondé sur des principes établis en sciences comportementales, en
            recherche clinique sur l&apos;aromathérapie et en psychologie de la
            toxicomanie.
          </p>
        </div>

        {/* 4 cards */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {pillars.map((p) => (
            <div
              key={p.title}
              className="bg-[#EEEEE8] rounded-2xl p-6 flex flex-col gap-4"
            >
              {/* Icon badge */}
              <div className="w-12 h-12 rounded-xl bg-primary-light flex items-center justify-center text-primary flex-shrink-0">
                {p.icon}
              </div>

              {/* Title */}
              <h3 className="text-base font-black text-charcoal leading-snug">
                {p.title}
              </h3>

              {/* Body */}
              <div className="space-y-3 text-sm text-gray-600 leading-relaxed">
                <p style={{ whiteSpace: "pre-line" }}>{p.body1}</p>
                <p className="text-gray-400 text-xs">{p.body2}</p>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  )
}
