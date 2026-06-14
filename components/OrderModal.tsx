'use client'
import { useState, useEffect } from 'react'

/* ─── Types ─────────────────────────────────────────────────────────────────── */

export interface ProductConfig {
  name: string
  emoji?: string 
  unitPrice: number
  /** Afficher le sélecteur de saveur ? */
  showFlavors: boolean
  /** Libellé du champ saveur */
  flavorLabel?: string
  /** Saveur obligatoire ? */
  flavorRequired?: boolean
  flavors?: string[]
  /** Note d'info affichée sous la saveur */
  flavorNote?: string
}

/* ─── Presets produits ───────────────────────────────────────────────────────── */

export const PRODUCT_BATON: ProductConfig = {
  name: 'Le Bâton INHALO',
  unitPrice: 21000,
  showFlavors: false,
}

export const PRODUCT_SAVEURS: ProductConfig = {
  name: 'Pack de Saveurs — 4 capsules',
  emoji: '🌿',
  unitPrice: 4000,
  showFlavors: true,
  flavorLabel: 'Saveur préférée *',
  flavorRequired: true,
  flavors: ['Menthe Fraîche', 'Pastèque', 'Citron', 'Fraise'],
  flavorNote: 'Votre pack inclut les 4 saveurs. Ce choix nous indique laquelle préparer en premier.',
}

export const PRODUCT_PACK: ProductConfig = {
  name: 'Pack Starter Complet',
  emoji: '📦',
  unitPrice: 25000,
  showFlavors: true,
  flavorLabel: 'Saveur de départ souhaitée',
  flavorRequired: false,
  flavors: ['Menthe Fraîche', 'Pastèque', 'Citron', 'Fraise',],
  flavorNote: 'Votre pack contient les 4 saveurs. Indiquez celle que vous souhaitez essayer en premier.',
}

/* ─── Constants ─────────────────────────────────────────────────────────────── */

const CITIES = [
  'Cotonou', 'Porto-Novo', 'Abomey-Calavi', 'Parakou', 'Bohicon',
  'Natitingou', 'Lokossa', 'Ouidah', 'Abomey', 'Kandi',
  'Djougou', 'Tchaourou', 'Autre ville',
]

const FORMSPREE_ENDPOINT = 'https://formspree.io/f/xykvqqzz'

/* ─── Props ──────────────────────────────────────────────────────────────────── */

interface OrderModalProps {
  isOpen: boolean
  onClose: () => void
  product?: ProductConfig
}

/* ─── Component ──────────────────────────────────────────────────────────────── */

export default function OrderModal({ isOpen, onClose, product = PRODUCT_PACK }: OrderModalProps) {
  const [step, setStep] = useState<'form' | 'success'>('form')
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [form, setForm] = useState({
    name: '', phone: '', city: '', address: '',
    flavor: '', quantity: '1', note: '',
  })
  const [errors, setErrors] = useState<Record<string, string>>({})

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden'
      setStep('form')
      setErrors({})
      setForm({ name: '', phone: '', city: '', address: '', flavor: '', quantity: '1', note: '' })
    } else {
      document.body.style.overflow = ''
    }
    return () => { document.body.style.overflow = '' }
  }, [isOpen])

  const validate = () => {
    const e: Record<string, string> = {}
    if (!form.name.trim()) e.name = 'Votre nom est requis'
    if (!form.phone.trim() || form.phone.replace(/\D/g, '').length < 8)
      e.phone = 'Numéro de téléphone invalide (8 chiffres minimum)'
    if (!form.city) e.city = 'Veuillez sélectionner votre ville'
    if (!form.address.trim()) e.address = "L'adresse de livraison est requise"
    if (product.showFlavors && product.flavorRequired && !form.flavor)
      e.flavor = 'Veuillez choisir une saveur'
    return e
  }

  const totalPrice = parseInt(form.quantity) * product.unitPrice

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    const errs = validate()
    if (Object.keys(errs).length > 0) { setErrors(errs); return }
    setIsSubmitting(true)
    try {
      await fetch(FORMSPREE_ENDPOINT, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          _subject: `Nouvelle commande INHALO — ${product.name} — ${form.name}`,
          produit: product.name,
          nom: form.name,
          telephone: `+229 ${form.phone}`,
          ville: form.city,
          adresse: form.address,
          saveur: form.flavor || 'Non applicable',
          quantite: form.quantity,
          note: form.note || 'Aucune',
          total: `${totalPrice.toLocaleString('fr-FR')} FCFA`,
          message: `🛒 NOUVELLE COMMANDE INHALO\n\n📦 Produit : ${product.name}\n👤 Nom : ${form.name}\n📞 Téléphone : +229 ${form.phone}\n🏙️ Ville : ${form.city}\n📍 Adresse : ${form.address}\n🌿 Saveur : ${form.flavor || 'N/A'}\n📦 Quantité : ${form.quantity}\n💰 Total : ${totalPrice.toLocaleString('fr-FR')} FCFA\n📝 Note : ${form.note || 'Aucune'}`,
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
                <h2 className="text-xl font-black text-charcoal">Commander</h2>
                <p className="text-xs text-gray-400 mt-0.5">Livraison rapide · Paiement à la réception</p>
              </div>
              <button onClick={onClose} className="w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center text-gray-500 hover:bg-gray-200 transition-colors">
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12"/>
                </svg>
              </button>
            </div>

            <form onSubmit={handleSubmit} className="px-6 py-5 space-y-4">

              {/* Récapitulatif produit */}
              <div className="bg-primary-light rounded-2xl p-4 flex items-center gap-3">
                <div className="w-12 h-12 bg-primary rounded-xl flex items-center justify-center text-2xl flex-shrink-0">
                  {product.emoji}
                </div>
                <div className="flex-1">
                  <p className="font-bold text-charcoal text-sm">{product.name}</p>
                  <p className="text-xs text-primary font-semibold">{product.unitPrice.toLocaleString('fr-FR')} FCFA / unité</p>
                </div>
              </div>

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
                <label className="block text-xs font-bold text-gray-600 uppercase tracking-wider mb-1.5">Numéro WhatsApp / Téléphone *</label>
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
                <label className="block text-xs font-bold text-gray-600 uppercase tracking-wider mb-1.5">Ville de livraison *</label>
                <select value={form.city} onChange={e => setForm({ ...form, city: e.target.value })}
                  className={`w-full border ${errors.city ? 'border-red-400 bg-red-50' : 'border-gray-200'} rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-colors bg-white`}>
                  <option value="">Sélectionnez votre ville</option>
                  {CITIES.map(c => <option key={c} value={c}>{c}</option>)}
                </select>
                {errors.city && <p className="text-red-500 text-xs mt-1">{errors.city}</p>}
              </div>

              {/* Adresse */}
              <div>
                <label className="block text-xs font-bold text-gray-600 uppercase tracking-wider mb-1.5">Adresse de livraison *</label>
                <input type="text" placeholder="Ex : Quartier Akpakpa, derrière la pharmacie" value={form.address}
                  onChange={e => setForm({ ...form, address: e.target.value })}
                  className={`w-full border ${errors.address ? 'border-red-400 bg-red-50' : 'border-gray-200'} rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-colors`}
                />
                {errors.address && <p className="text-red-500 text-xs mt-1">{errors.address}</p>}
              </div>

              {/* Saveur — uniquement si le produit l'exige */}
              {product.showFlavors && product.flavors && (
                <div>
                  <label className="block text-xs font-bold text-gray-600 uppercase tracking-wider mb-1.5">
                    {product.flavorLabel ?? 'Saveur'}
                    {!product.flavorRequired && <span className="text-gray-400 normal-case tracking-normal font-normal ml-1">(optionnel)</span>}
                  </label>
                  <div className="grid grid-cols-2 gap-2">
                    {product.flavors.map(f => (
                      <button key={f} type="button" onClick={() => setForm({ ...form, flavor: f })}
                        className={`py-2.5 px-3 rounded-xl text-xs font-medium border-2 transition-all text-left ${
                          form.flavor === f
                            ? 'border-primary bg-primary-light text-primary'
                            : 'border-gray-200 text-gray-600 hover:border-primary/40'
                        }`}>
                        {f}
                      </button>
                    ))}
                  </div>
                  {product.flavorNote && (
                    <p className="text-xs text-gray-400 mt-2 italic">{product.flavorNote}</p>
                  )}
                  {errors.flavor && <p className="text-red-500 text-xs mt-1">{errors.flavor}</p>}
                </div>
              )}

              {/* Quantité */}
              <div>
                <label className="block text-xs font-bold text-gray-600 uppercase tracking-wider mb-1.5">Quantité</label>
                <div className="flex items-center gap-3">
                  <button type="button"
                    onClick={() => setForm({ ...form, quantity: String(Math.max(1, parseInt(form.quantity) - 1)) })}
                    className="w-10 h-10 rounded-xl bg-gray-100 flex items-center justify-center font-bold text-gray-600 hover:bg-gray-200 transition-colors">−</button>
                  <span className="text-xl font-black text-charcoal w-8 text-center">{form.quantity}</span>
                  <button type="button"
                    onClick={() => setForm({ ...form, quantity: String(Math.min(10, parseInt(form.quantity) + 1)) })}
                    className="w-10 h-10 rounded-xl bg-primary-light flex items-center justify-center font-bold text-primary hover:bg-primary hover:text-white transition-colors">+</button>
                  <span className="ml-2 text-sm text-gray-400">× {product.unitPrice.toLocaleString('fr-FR')} FCFA</span>
                </div>
              </div>

              {/* Note livreur */}
              <div>
                <label className="block text-xs font-bold text-gray-600 uppercase tracking-wider mb-1.5">Note pour le livreur ou concernant les saveurs(optionnel)</label>
                <textarea rows={2} placeholder="Point de repère, heure de disponibilité..." value={form.note}
                  onChange={e => setForm({ ...form, note: e.target.value })}
                  className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-colors resize-none"/>
              </div>

              {/* Total */}
              <div className="bg-cream rounded-2xl p-4 flex items-center justify-between">
                <div>
                  <p className="text-xs text-gray-400 uppercase tracking-wider">Total à payer à la livraison</p>
                  <p className="text-2xl font-black text-charcoal">{totalPrice.toLocaleString('fr-FR')} FCFA</p>
                </div>
              </div>

              {/* Submit */}
              <button type="submit" disabled={isSubmitting}
                className="btn-primary w-full py-4 text-base disabled:opacity-70 disabled:cursor-not-allowed">
                {isSubmitting ? (
                  <span className="flex items-center justify-center gap-2">
                    <svg className="animate-spin w-4 h-4" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"/>
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"/>
                    </svg>
                    Traitement en cours…
                  </span>
                ) : '✅ Confirmer ma commande'}
              </button>
              <p className="text-center text-xs text-gray-400">🔒 Vos informations sont sécurisées et ne seront jamais partagées.</p>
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
            <p className="text-gray-500 mb-2">Merci <strong>{form.name}</strong> !</p>
            <p className="text-sm text-gray-500 mb-6">
              Notre équipe vous contactera sous peu au <strong>+229 {form.phone}</strong> pour confirmer la livraison à <strong>{form.city}</strong>.
            </p>
            <div className="bg-primary-light rounded-2xl p-4 text-left space-y-2 mb-6 text-sm">
              <div className="flex justify-between"><span className="text-gray-500">Produit</span><span className="font-bold">{product.name}</span></div>
              {form.flavor && <div className="flex justify-between"><span className="text-gray-500">Saveur</span><span className="font-bold">{form.flavor}</span></div>}
              <div className="flex justify-between"><span className="text-gray-500">Quantité</span><span className="font-bold">{form.quantity}</span></div>
              <div className="flex justify-between border-t border-primary/20 pt-2 mt-2">
                <span className="font-bold text-charcoal">Total</span>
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
