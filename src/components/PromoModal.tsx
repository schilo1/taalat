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
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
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
        className="relative w-full max-w-md max-h-[95vh] overflow-y-auto bg-warm-black border border-gold/40 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={() => setOpen(false)}
          aria-label="Fermer"
          className="absolute top-3 right-3 z-10 p-2 rounded-full bg-black/60 text-white hover:bg-primary-red transition-colors"
        >
          <X size={18} />
        </button>

        <a
          href={PROMO.lien}
          target="_blank"
          rel="noopener noreferrer"
          onClick={() => setOpen(false)}
        >
          <img
            src={PROMO.image}
            alt="SCHIZ TECH – conception de site internet"
            className="w-full h-auto max-h-[45vh] object-contain bg-black"
          />
        </a>

        <div className="p-6 md:p-8 text-center">
          <p className="font-montserrat text-xs tracking-[0.3em] uppercase text-gold mb-3">
            {PROMO.surtitre}
          </p>
          <h2
            id="promo-titre"
            className="font-playfair text-2xl md:text-3xl text-cream mb-3"
          >
            {PROMO.titre}
          </h2>
          <p className="font-cormorant text-lg text-cream/80 mb-6">
            {PROMO.texte}
          </p>
          <a
            href={PROMO.lien}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => setOpen(false)}
            className="inline-block w-full px-8 py-4 bg-[#25D366] text-white font-montserrat text-xs tracking-widest uppercase hover:bg-[#1da851] transition-colors"
          >
            {PROMO.bouton}
          </a>
        </div>
      </div>
    </div>
  );
}
