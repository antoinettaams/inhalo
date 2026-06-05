export default function GuaranteeSection() {
  const phases = [
    {
      days: 'Jours 1–10',
      title: 'Adaptation',
      desc: 'Votre corps s\'habitue au nouveau geste. La vapeur aromatique occupe les mains et la bouche les envies diminuent graduellement.',
      color: 'bg-primary-light',
      dot: 'bg-primary',
    },
    {
      days: 'Jours 11–20',
      title: 'Percée',
      desc: 'Le cerveau commence à dissocier le geste de la nicotine. Vous dormez mieux, respirez plus librement. Les envies de vapoter s\'espacent.',
      color: 'bg-blue-50',
      dot: 'bg-blue-400',
    },
    {
      days: 'Jours 21–30',
      title: 'Transformation',
      desc: 'La liberté totale. Vous contrôlez les situations stressantes sans avoir besoin d\'une cigarette. Votre goût et votre odorat sont restaurés.',
      color: 'bg-yellow-50',
      dot: 'bg-yellow-400',
    },
  ]

  return (
    <section className="bg-cream-dark py-16">
      <div className="max-w-5xl mx-auto px-4 sm:px-6">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 bg-white text-primary font-semibold text-xs uppercase tracking-widest px-4 py-2 rounded-full mb-4 shadow-sm">
            <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" clipRule="evenodd"/>
            </svg>
            Garantie Transformation 30 Jours
          </div>
          <h2 className="section-title">Votre voyage vers la liberté</h2>
          <p className="section-subtitle">
            Chaque semaine, vous sentirez la différence. Si ce n&apos;est pas le cas dans les 30 jours, nous vous remboursons intégralement.
          </p>
        </div>

        {/* Timeline */}
        <div className="grid md:grid-cols-3 gap-6">
          {phases.map((phase, i) => (
            <div key={phase.days} className={`${phase.color} rounded-2xl p-6 relative`}>
              {/* Number */}
              <div className={`${phase.dot} w-10 h-10 rounded-full flex items-center justify-center text-white font-black text-lg mb-4`}>
                {i + 1}
              </div>
              <p className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-1">{phase.days}</p>
              <h3 className="text-xl font-black text-charcoal mb-2">{phase.title}</h3>
              <p className="text-sm text-gray-600 leading-relaxed">{phase.desc}</p>
            </div>
          ))}
        </div>

        {/* Money back banner */}
        <div className="mt-10 bg-white rounded-2xl p-6 flex flex-col sm:flex-row items-center gap-4 shadow-sm border border-gray-100">
          <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
            <svg className="w-8 h-8 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
            </svg>
          </div>
          <div>
            <h4 className="font-black text-charcoal text-lg">Satisfait ou Remboursé 30 Jours</h4>
            <p className="text-gray-500 text-sm mt-1">
              Nous croyons en notre produit. Si vous n&apos;êtes pas satisfait à 100% dans les 30 jours suivant la réception, contactez-nous et nous vous remboursons sans poser de questions.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
