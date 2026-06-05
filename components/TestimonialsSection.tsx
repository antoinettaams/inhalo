export default function TestimonialsSection() {
  const testimonials = [
    {
      name: 'Koffi A.',
      city: 'Cotonou, Littoral',
      initials: 'KA',
      color: '#2B9E6E',
      stars: 5,
      days: '28 jours',
      text: 'Je fumais depuis 12 ans, un paquet par jour. J\'avais essayé les patchs, les gommes à la nicotine rien n\'avait tenu plus de deux semaines. Avec INHALO, le déclic a été immédiat : le geste est identique à la cigarette, mais sans le goût amer et sans la honte. Dès la troisième semaine, mes collègues m\'ont demandé ce que j\'avais changé. Je respire mieux, je dors mieux. Je recommande sans hésiter.',
    },
    {
      name: 'Adjoua M.',
      city: 'Porto-Novo, Ouémé',
      initials: 'AM',
      color: '#1E7A53',
      stars: 5,
      days: '30 jours',
      text: 'En tant que femme, je fumais en cachette depuis des années à cause du jugement social. INHALO m\'a permis de gérer mes envies discrètement, sans odeur, sans fumée. La saveur Menthe Fraîche est absolument délicieuse. Au bout de 30 jours, je n\'ai plus eu aucune envie de reprendre une vraie cigarette. Mon mari ne savait même pas que je fumais maintenant il sait que j\'ai arrêté!',
    },
    {
      name: 'Sékou D.',
      city: 'Parakou, Borgou',
      initials: 'SD',
      color: '#34C58A',
      stars: 5,
      days: '21 jours',
      text: 'Chauffeur longue distance, je fumais pour rester éveillé la nuit. Je ne croyais pas du tout qu\'un inhalateur pourrait remplacer ça. Mais dès les premiers jours, l\'arôme citron m\'a surpris c\'est frais, ça réveille, et ça occupe les mains sur le volant. En 3 semaines, mes envies de cigarettes ont fondu. Je dépensais 18 000 FCFA par mois en cigarettes, maintenant c\'est fini.',
    },
    {
      name: 'Eunice T.',
      city: 'Abomey-Calavi, Atlantique',
      initials: 'ET',
      color: '#2B9E6E',
      stars: 5,
      days: '30 jours',
      text: 'Infirmière de profession, je connaissais tous les dangers du tabac mais je n\'arrivais pas à m\'arrêter. La honte était immense. INHALO a été ma solution : pas de nicotine, pas de combustion, juste des arômes naturels. Ce qui m\'a le plus frappée, c\'est la rapidité des résultats dès la première semaine, ma toux matinale avait déjà diminué. Après 30 jours, je suis fière de dire : je suis libre.',
    },
    {
      name: 'Rodrigue B.',
      city: 'Bohicon, Zou',
      initials: 'RB',
      color: '#1E7A53',
      stars: 4,
      days: '18 jours',
      text: 'Je suis honnête : les 5 premiers jours ont été difficiles, les envies étaient encore fortes. Mais j\'ai tenu avec INHALO et à partir du 8ème jour, quelque chose a changé. Je fume encore une cigarette de temps en temps dans les moments de stress, mais je suis passé de 15 cigarettes par jour à 2 ou 3 maximum. C\'est un vrai progrès. Je continue le programme et je suis confiant pour la suite.',
    },
    {
      name: 'Faridath K.',
      city: 'Natitingou, Atacora',
      initials: 'FK',
      color: '#34C58A',
      stars: 5,
      days: '30 jours',
      text: 'La livraison est arrivée rapidement jusqu\'à Natitingou, ce qui m\'a déjà impressionnée. Mais c\'est le produit lui-même qui a tout changé. La saveur pastèque me rappelle nos fruits locaux c\'est un vrai plaisir. Mon mari était sceptique au départ, mais après avoir vu ma transformation en 30 jours, il m\'a félicitée. Je n\'aurais jamais pensé pouvoir arrêter un jour. Merci INHALO.',
    },
  ]

  return (
    <section id="temoignages" className="bg-cream-dark py-16">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 bg-white text-primary font-semibold text-xs uppercase tracking-widest px-4 py-2 rounded-full mb-4 shadow-sm">
            ⭐ Avis de nos clients
          </div>
          <h2 className="section-title">Ce que disent nos clients</h2>
          <p className="section-subtitle">
            Des Béninois de tout le pays ont déjà transformé leur vie avec INHALO.
          </p>

          {/* Overall rating */}
          <div className="inline-flex items-center gap-3 bg-white rounded-2xl px-6 py-3 shadow-sm border border-gray-100">
            <div className="flex text-yellow-400">
              {[...Array(5)].map((_, i) => (
                <svg key={i} className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"/>
                </svg>
              ))}
            </div>
            <span className="font-black text-2xl text-charcoal">4,9</span>
            <span className="text-sm text-gray-500">basé sur 1 247 avis</span>
          </div>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {testimonials.map((t) => (
            <div key={t.name} className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm hover:shadow-md transition-shadow flex flex-col">
              {/* Stars */}
              <div className="flex gap-0.5 mb-3">
                {[...Array(5)].map((_, i) => (
                  <svg key={i} className={`w-4 h-4 ${i < t.stars ? 'text-yellow-400' : 'text-gray-200'}`} fill="currentColor" viewBox="0 0 20 20">
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"/>
                  </svg>
                ))}
              </div>

              {/* Quote icon */}
              <svg className="w-6 h-6 text-primary/30 mb-2" fill="currentColor" viewBox="0 0 24 24">
                <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z"/>
              </svg>

              {/* Testimonial text */}
              <p className="text-sm text-gray-600 leading-relaxed flex-1">
                {t.text}
              </p>

              {/* User info */}
              <div className="flex items-center gap-3 mt-4 pt-4 border-t border-gray-50">
                <div
                  className="w-10 h-10 rounded-full flex items-center justify-center text-white font-bold text-sm flex-shrink-0"
                  style={{ backgroundColor: t.color }}
                >
                  {t.initials}
                </div>
                <div>
                  <p className="font-bold text-charcoal text-sm">{t.name}</p>
                  <p className="text-xs text-gray-400">{t.city}</p>
                </div>
                <div className="ml-auto bg-primary-light text-primary text-xs font-bold px-2 py-1 rounded-full">
                  {t.days}
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  )
}
