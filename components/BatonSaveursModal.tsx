'use client'
import { useState, useEffect } from 'react'

const CITIES = [
  'Cotonou', 'Porto-Novo', 'Abomey-Calavi', 'Parakou', 'Bohicon',
  'Natitingou', 'Lokossa', 'Ouidah', 'Abomey', 'Kandi',
  'Djougou', 'Tchaourou', 'Autre ville',
]

const FLAVORS = [
  { id: 'menthe',  label: 'Menthe Fraîche', color: '#2B9E6E', bg: '#E8F7F1' },
  { id: 'mangue',  label: 'Mangue Tropicale', color: '#D4924A', bg: '#FFF4E8' },
  { id: 'citron',  label: 'Citron-Gingembre', color: '#D4A820', bg: '#FEFCE8' },
  { id: 'fraise',  label: 'Fraise des bois', color: '#E05080', bg: '#FFF0F4' },
]

const PRICE_BATON   = 20000
const PRICE_CAPSULE = 1000
const FORMSPREE     = 'https://formspree.io/f/xykvqqzz'

interface Props {
  isOpen: boolean
  onClose: () => void
}

export default function BatonSaveursModal({ isOpen, onClose }: Props) {
  const [step, setStep] = useState<'form' | 'success'>('form')
  const [isSubmitting, setIsSubmitting] = useState(false)

  /* Sélection produits */
  const [wantBaton, setWantBaton] = useState(true)
  const [flavorQty, setFlavorQty] = useState<Record<string, number>>({
    menthe: 0, mangue: 0, citron: 0, fraise: 0,
  })

  /* Infos livraison */
  const [form, setForm] = useState({
    name: '', phone: '', city: '', address: '', note: '',
  })
  const [errors, setErrors] = useState<Record<string, string>>({})

  /* Reset à l'ouverture */
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden'
      setStep('form')
      setErrors({})
      setWantBaton(true)
      setFlavorQty({ menthe: 0, mangue: 0, citron: 0, fraise: 0 })
      setForm({ name: '', phone: '', city: '', address: '', note: '' })
    } else {
      document.body.style.overflow = ''
    }
    return () => { document.body.style.overflow = '' }
  }, [isOpen])

  /* Calcul total */
  const totalCapsules = Object.values(flavorQty).reduce((a, b) => a + b, 0)
  const totalPrice    = (wantBaton ? PRICE_BATON : 0) + totalCapsules * PRICE_CAPSULE

  /* Helper quantité */
  const setQty = (id: string, delta: number) =>
    setFlavorQty(prev => ({ ...prev, [id]: Math.max(0, Math.min(10, (prev[id] ?? 0) + delta)) }))

  /* Validation */
  const validate = () => {
    const e: Record<string, string> = {}
    if (!wantBaton && totalCapsules === 0)
      e.selection = 'Veuillez sélectionner au moins un article (bâton ou sachet de saveur).'
    if (!form.name.trim()) e.name = 'Votre nom est requis'
    if (!form.phone.trim() || form.phone.replace(/\D/g, '').length < 8)
      e.phone = 'Numéro invalide (8 chiffres minimum)'
    if (!form.city) e.city = 'Veuillez sélectionner votre ville'
    if (!form.address.trim()) e.address = "L'adresse est requise"
    return e
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    const errs = validate()
    if (Object.keys(errs).length > 0) { setErrors(errs); return }
    setIsSubmitting(true)
    try {
      const flavorDetail = FLAVORS
        .filter(f => flavorQty[f.id] > 0)
        .map(f => `${f.label} × ${flavorQty[f.id]}`)
        .join(', ') || 'Aucune capsule'

      await fetch(FORMSPREE, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          _subject: `Commande INHALO — ${form.name}`,
          nom: form.name,
          telephone: `+229 ${form.phone}`,
          ville: form.city,
          adresse: form.address,
          baton: wantBaton ? 'Oui — 20 000 FCFA' : 'Non',
          capsules: flavorDetail,
          total: `${totalPrice.toLocaleString('fr-FR')} FCFA`,
          note: form.note || 'Aucune',
          message: `🛒 COMMANDE INHALO\n\n👤 ${form.name}\n📞 +229 ${form.phone}\n🏙️ ${form.city} — ${form.address}\n\n🪵 Bâton : ${wantBaton ? 'Oui (20 000 FCFA)' : 'Non'}\n🌿 Capsules : ${flavorDetail}\n\n💰 TOTAL : ${totalPrice.toLocaleString('fr-FR')} FCFA\n📝 ${form.note || 'Aucune note'}`,
        }),
      })
      setStep('success')
    } catch (err) {
      console.error(err)
      alert("Impossible d'envoyer la commande. Veuillez réessayer.")
    } finally {
      setIsSubmitting(false)
    }
  }

  if (!isOpen) return null

  return (
    <div className="modal-overlay fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-4 bg-black/60">
      <div className="modal-box bg-white w-full sm:max-w-lg rounded-t-3xl sm:rounded-3xl max-h-[95vh] overflow-y-auto">

        {step === 'form' ? (
          <>
            {/* Header */}
            <div className="sticky top-0 bg-white px-6 pt-6 pb-4 border-b border-gray-100 flex items-center justify-between z-10">
              <div>
                <h2 className="text-xl font-black text-charcoal">Commander INHALO</h2>
                <p className="text-xs text-gray-400 mt-0.5">Composez votre commande · Paiement à la réception</p>
              </div>
              <button onClick={onClose} className="w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center text-gray-500 hover:bg-gray-200 transition-colors">
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12"/>
                </svg>
              </button>
            </div>

            <form onSubmit={handleSubmit} className="px-6 py-5 space-y-6">

              {/* ─── SECTION 1 : Bâton ─── */}
              <div>
                <p className="text-xs font-black uppercase tracking-widest text-gray-500 mb-3">
                  1 · Le Bâton INHALO
                </p>
                <button
                  type="button"
                  onClick={() => setWantBaton(!wantBaton)}
                  className={`w-full flex items-center justify-between p-4 rounded-2xl border-2 transition-all ${
                    wantBaton
                      ? 'border-primary bg-primary-light'
                      : 'border-gray-200 bg-white hover:border-primary/40'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <div className="text-left">
                      <p className={`font-bold text-sm ${wantBaton ? 'text-primary' : 'text-charcoal'}`}>
                        Le Bâton INHALO
                      </p>
                      <p className="text-xs text-gray-400">Acier inox + bois naturel · flux d'air réglable</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3 flex-shrink-0">
                    <span className={`text-sm font-black ${wantBaton ? 'text-primary' : 'text-gray-500'}`}>
                      20 000 FCFA
                    </span>
                    <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center transition-all ${
                      wantBaton ? 'bg-primary border-primary' : 'border-gray-300'
                    }`}>
                      {wantBaton && (
                        <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 12 12" stroke="white" strokeWidth="2.2">
                          <path d="M2 6l3 3 5-5" strokeLinecap="round" strokeLinejoin="round"/>
                        </svg>
                      )}
                    </div>
                  </div>
                </button>
              </div>

              {/* ─── SECTION 2 : Saveurs ─── */}
              <div>
                <p className="text-xs font-black uppercase tracking-widest text-gray-500 mb-1">
                  2 · Capsules aromatiques
                </p>
                <p className="text-xs text-gray-400 mb-3">
                  1 000 FCFA / sachet · Choisissez le nombre de chaque saveur
                </p>

                <div className="space-y-2.5">
                  {FLAVORS.map(f => (
                    <div
                      key={f.id}
                      className={`flex items-center gap-3 p-3 rounded-2xl border-2 transition-all ${
                        flavorQty[f.id] > 0
                          ? 'border-primary bg-primary-light'
                          : 'border-gray-100 bg-gray-50'
                      }`}
                    >
                      <div className="flex-1 min-w-0">
                        <p className={`text-sm font-bold ${flavorQty[f.id] > 0 ? 'text-primary' : 'text-charcoal'}`}>
                          {f.label}
                        </p>
                        {flavorQty[f.id] > 0 && (
                          <p className="text-xs text-primary/70">
                            {(flavorQty[f.id] * PRICE_CAPSULE).toLocaleString('fr-FR')} FCFA
                          </p>
                        )}
                      </div>

                      {/* Stepper */}
                      <div className="flex items-center gap-2 flex-shrink-0">
                        <button type="button" onClick={() => setQty(f.id, -1)}
                          className={`w-8 h-8 rounded-full text-sm font-black flex items-center justify-center transition-colors ${
                            flavorQty[f.id] > 0
                              ? 'bg-primary text-white hover:bg-primary-dark'
                              : 'bg-gray-200 text-gray-400'
                          }`}>−</button>
                        <span className={`w-6 text-center text-sm font-black ${
                          flavorQty[f.id] > 0 ? 'text-primary' : 'text-gray-400'
                        }`}>{flavorQty[f.id]}</span>
                        <button type="button" onClick={() => setQty(f.id, +1)}
                          className="w-8 h-8 rounded-full bg-primary-light text-primary text-sm font-black flex items-center justify-center hover:bg-primary hover:text-white transition-colors">+</button>
                      </div>
                    </div>
                  ))}
                </div>

                {errors.selection && (
                  <p className="text-red-500 text-xs mt-2">{errors.selection}</p>
                )}
              </div>

              {/* ─── RÉCAPITULATIF INTERACTIF ─── */}
              <div className="bg-cream rounded-2xl p-4 space-y-2">
                <p className="text-xs font-black uppercase tracking-widest text-gray-500 mb-2">Récapitulatif</p>
                {wantBaton && (
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-600">Bâton INHALO</span>
                    <span className="font-bold">20 000 FCFA</span>
                  </div>
                )}
                {FLAVORS.filter(f => flavorQty[f.id] > 0).map(f => (
                  <div key={f.id} className="flex justify-between text-sm">
                    <span className="text-gray-600">{f.label} × {flavorQty[f.id]}</span>
                    <span className="font-bold">{(flavorQty[f.id] * 1000).toLocaleString('fr-FR')} FCFA</span>
                  </div>
                ))}
                {!wantBaton && totalCapsules === 0 && (
                  <p className="text-xs text-gray-400 italic text-center py-1">Aucun article sélectionné</p>
                )}
                <div className="flex justify-between border-t border-gray-200 pt-2 mt-1">
                  <span className="font-black text-charcoal">Total livraison</span>
                  <span className="font-black text-primary text-xl">{totalPrice.toLocaleString('fr-FR')} FCFA</span>
                </div>
              </div>

              {/* ─── SECTION 3 : Livraison ─── */}
              <div className="space-y-4">
                <p className="text-xs font-black uppercase tracking-widest text-gray-500">
                  3 · Informations de livraison
                </p>

                {/* Nom */}
                <div>
                  <label className="block text-xs font-bold text-gray-600 uppercase tracking-wider mb-1.5">Nom complet *</label>
                  <input type="text" placeholder="Ex : Koffi Adjovi" value={form.name}
                    onChange={e => setForm({ ...form, name: e.target.value })}
                    className={`w-full border ${errors.name ? 'border-red-400 bg-red-50' : 'border-gray-200'} rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-colors`}
                  />
                  {errors.name && <p className="text-red-500 text-xs mt-1">{errors.name}</p>}
                </div>

                {/* Téléphone */}
                <div>
                  <label className="block text-xs font-bold text-gray-600 uppercase tracking-wider mb-1.5">WhatsApp / Téléphone *</label>
                  <div className="flex gap-2">
                    <div className="bg-gray-100 rounded-xl px-3 flex items-center text-sm font-bold text-gray-600 flex-shrink-0">+229</div>
                    <input type="tel" placeholder="97 00 00 00" value={form.phone}
                      onChange={e => setForm({ ...form, phone: e.target.value })}
                      className={`flex-1 border ${errors.phone ? 'border-red-400 bg-red-50' : 'border-gray-200'} rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-colors`}
                    />
                  </div>
                  {errors.phone && <p className="text-red-500 text-xs mt-1">{errors.phone}</p>}
                </div>

                {/* Ville */}
                <div>
                  <label className="block text-xs font-bold text-gray-600 uppercase tracking-wider mb-1.5">Ville *</label>
                  <select value={form.city} onChange={e => setForm({ ...form, city: e.target.value })}
                    className={`w-full border ${errors.city ? 'border-red-400 bg-red-50' : 'border-gray-200'} rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-colors bg-white`}>
                    <option value="">Sélectionnez votre ville</option>
                    {CITIES.map(c => <option key={c} value={c}>{c}</option>)}
                  </select>
                  {errors.city && <p className="text-red-500 text-xs mt-1">{errors.city}</p>}
                </div>

                {/* Adresse */}
                <div>
                  <label className="block text-xs font-bold text-gray-600 uppercase tracking-wider mb-1.5">Adresse *</label>
                  <input type="text" placeholder="Ex : Akpakpa, derrière la pharmacie centrale" value={form.address}
                    onChange={e => setForm({ ...form, address: e.target.value })}
                    className={`w-full border ${errors.address ? 'border-red-400 bg-red-50' : 'border-gray-200'} rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-colors`}
                  />
                  {errors.address && <p className="text-red-500 text-xs mt-1">{errors.address}</p>}
                </div>

                {/* Note */}
                <div>
                  <label className="block text-xs font-bold text-gray-600 uppercase tracking-wider mb-1.5">Note livreur (optionnel)</label>
                  <textarea rows={2} placeholder="Point de repère, heure de disponibilité…" value={form.note}
                    onChange={e => setForm({ ...form, note: e.target.value })}
                    className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-colors resize-none"/>
                </div>
              </div>

              {/* Submit */}
              <button type="submit" disabled={isSubmitting || totalPrice === 0}
                className="btn-primary w-full py-4 text-base disabled:opacity-60 disabled:cursor-not-allowed">
                {isSubmitting ? (
                  <span className="flex items-center justify-center gap-2">
                    <svg className="animate-spin w-4 h-4" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"/>
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"/>
                    </svg>
                    Traitement…
                  </span>
                ) : `✅ Commander — ${totalPrice.toLocaleString('fr-FR')} FCFA`}
              </button>
              <p className="text-center text-xs text-gray-400">🔒 Informations sécurisées · Paiement à la livraison</p>
            </form>
          </>
        ) : (
          /* Succès */
          <div className="px-6 py-12 text-center">
            <div className="w-20 h-20 bg-primary rounded-full flex items-center justify-center mx-auto mb-6">
              <svg className="w-10 h-10 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7"/>
              </svg>
            </div>
            <h3 className="text-2xl font-black text-charcoal mb-2">Commande confirmée ! 🎉</h3>
            <p className="text-gray-500 mb-5">Merci <strong>{form.name}</strong> ! Nous vous contactons au +229 {form.phone}.</p>

            {/* Récap commande */}
            <div className="bg-primary-light rounded-2xl p-4 text-left space-y-2 mb-6 text-sm">
              {wantBaton && (
                <div className="flex justify-between"><span className="text-gray-500">🪵 Bâton INHALO</span><span className="font-bold">20 000 FCFA</span></div>
              )}
              {FLAVORS.filter(f => flavorQty[f.id] > 0).map(f => (
                <div key={f.id} className="flex justify-between">
                  <span className="text-gray-500">{f.label} × {flavorQty[f.id]}</span>
                  <span className="font-bold">{(flavorQty[f.id] * 1000).toLocaleString('fr-FR')} FCFA</span>
                </div>
              ))}
              <div className="flex justify-between border-t border-primary/20 pt-2 mt-1">
                <span className="font-black text-charcoal">Total</span>
                <span className="font-black text-primary text-lg">{totalPrice.toLocaleString('fr-FR')} FCFA</span>
              </div>
            </div>
            <button onClick={onClose} className="btn-primary w-full py-4">Fermer</button>
          </div>
        )}
      </div>
    </div>
  )
}
