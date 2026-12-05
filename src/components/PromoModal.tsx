"use client";

import { useEffect, useState } from "react";
import { X } from "lucide-react";

// ─── Contenu du spot publicitaire : modifiez ici ───────────────────────────
const WHATSAPP_NUMERO = "2250702719478"; // +225 07 02 719 478
const WHATSAPP_MESSAGE =
  "Bonjour SCHIZ TECH, j'ai vu votre annonce sur le site Chez Talaat. Je souhaite avoir un site internet, pouvez-vous me renseigner sur vos offres ?";

const PROMO = {
  enabled: true,
  // Changez cette clé à chaque nouvelle pub pour qu'elle réapparaisse aux clients
  id: "promo-schiztech-2026-12",
  image: "/images/ads.jpeg",
  surtitre: "Votre site internet",
  titre: "Et si votre business avait aussi son site ?",
  texte:
    "Comme Chez Talaat, faites-vous trouver sur Google et attirez plus de clients. Écrivez-nous sur WhatsApp : devis gratuit et réponse rapide.",
  bouton: "Discuter sur WhatsApp",
  lien: `https://wa.me/${WHATSAPP_NUMERO}?text=${encodeURIComponent(WHATSAPP_MESSAGE)}`,
  delaiMs: 1500, // délai avant l'apparition
  dureeMs: 5000, // fermeture automatique après 5 secondes
};
// ───────────────────────────────────────────────────────────────────────────

export default function PromoModal() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!PROMO.enabled) return;
    const key = `promo-vue-${PROMO.id}`;
    try {
      if (sessionStorage.getItem(key)) return;
    } catch {}
    const t = setTimeout(() => {
      setOpen(true);
      try {
        sessionStorage.setItem(key, "1");
      } catch {}
    }, PROMO.delaiMs);
    return () => clearTimeout(t);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("keydown", onKey);
    const auto = setTimeout(() => setOpen(false), PROMO.dureeMs);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      clearTimeout(auto);
      document.body.style.overflow = prev;
    };
  }, [open]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm animate-[fadeInUp_.4s_ease-out]"
      onClick={() => setOpen(false)}
      role="dialog"
      aria-modal="true"
      aria-labelledby="promo-titre"
    >
      <div
        className="relative w-full max-w-xs bg-warm-black border border-gold/40 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={() => setOpen(false)}
          aria-label="Fermer la publicité"
          className="absolute -top-4 -right-4 z-10 flex items-center justify-center w-10 h-10 rounded-full bg-white text-black border-2 border-primary-red shadow-lg hover:bg-primary-red hover:text-white hover:scale-110 transition-all"
        >
          <X size={22} strokeWidth={3} />
        </button>

        {/* Barre de temps restant avant la fermeture automatique */}
        <div className="h-1 w-full bg-white/10">
          <div
            className="h-full bg-gold origin-left"
            style={{ animation: `promoTimer ${PROMO.dureeMs}ms linear forwards` }}
          />
        </div>
        <style>{`@keyframes promoTimer { from { transform: scaleX(1); } to { transform: scaleX(0); } }`}</style>

        <a
          href={PROMO.lien}
          target="_blank"
          rel="noopener noreferrer"
          onClick={() => setOpen(false)}
        >
          <img
            src={PROMO.image}
            alt="SCHIZ TECH – conception de site internet"
            className="w-full h-auto max-h-[30vh] object-contain bg-black"
          />
        </a>

        <div className="p-4 text-center">
          <p className="font-montserrat text-[10px] tracking-[0.3em] uppercase text-gold mb-1">
            {PROMO.surtitre}
          </p>
          <h2
            id="promo-titre"
            className="font-playfair text-lg text-cream mb-2"
          >
            {PROMO.titre}
          </h2>
          <p className="font-cormorant text-sm text-cream/80 mb-4">
            {PROMO.texte}
          </p>
          <a
            href={PROMO.lien}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => setOpen(false)}
            className="inline-block w-full px-4 py-3 bg-[#25D366] text-white font-montserrat text-xs tracking-widest uppercase hover:bg-[#1da851] transition-colors"
          >
            {PROMO.bouton}
          </a>
        </div>
      </div>
    </div>
  );
}
