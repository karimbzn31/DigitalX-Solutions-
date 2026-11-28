"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { X } from "lucide-react";
import { useTranslation } from "@/lib/useTranslation";
import { FOUNDER_PHOTO, WHATSAPP_NUMBER, whatsappHref } from "@/lib/site-config";

const DISMISS_KEY = "dx-founder-bubble-hidden";

/**
 * Bulle flottante du fondateur, en bas à droite.
 * Fermable : le choix est mémorisé pour la session du navigateur.
 */
export function FounderBubble() {
  const { t } = useTranslation();
  const [open, setOpen] = useState(false);
  const [hidden, setHidden] = useState(true);
  const [photoError, setPhotoError] = useState(false);

  useEffect(() => {
    setHidden(localStorage.getItem(DISMISS_KEY) === "1");
  }, []);

  function dismiss() {
    localStorage.setItem(DISMISS_KEY, "1");
    setHidden(true);
    setOpen(false);
  }

  if (hidden) return null;

  return (
    <div className="fixed bottom-6 right-4 z-50 flex flex-col items-end gap-3">
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 10, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.96 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            className="w-[270px] rounded-2xl border border-white/10 bg-surface/95 backdrop-blur-md shadow-2xl overflow-hidden"
          >
            <div className="flex items-start gap-3 p-4 pb-3">
              <div className="w-10 h-10 rounded-full overflow-hidden bg-void shrink-0 ring-1 ring-white/10">
                {photoError ? (
                  <span className="w-full h-full flex items-center justify-center text-xs font-bold text-gradient">KB</span>
                ) : (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={FOUNDER_PHOTO}
                    alt=""
                    onError={() => setPhotoError(true)}
                    className="w-full h-full object-cover object-top"
                  />
                )}
              </div>
              <div className="min-w-0 flex-1">
                <p className="text-sm font-medium text-star-white leading-tight">Karim Bouziane</p>
                <p className="text-[11px] text-mist">AI Systems Engineer</p>
              </div>
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Fermer"
                className="text-mist hover:text-star-white transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <p className="px-4 text-xs text-mist leading-relaxed">
              {t("bubble.texte")}
            </p>

            <div className="p-4 pt-3 flex flex-col gap-2">
              <a
                href={whatsappHref()}
                target={WHATSAPP_NUMBER ? "_blank" : undefined}
                rel={WHATSAPP_NUMBER ? "noopener noreferrer" : undefined}
                className="w-full text-center text-xs font-medium px-3 py-2 rounded-lg bg-gradient-to-r from-violet to-magenta text-star-white hover:opacity-90 transition-opacity"
              >
                {WHATSAPP_NUMBER ? t("bubble.whatsapp") : t("bubble.contact")}
              </a>
              <button
                type="button"
                onClick={dismiss}
                className="text-[10px] text-mist/60 hover:text-mist transition-colors"
              >
                {t("bubble.masquer")}
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <motion.button
        type="button"
        onClick={() => setOpen((v) => !v)}
        whileTap={{ scale: 0.94 }}
        aria-label={t("bubble.aria")}
        className="relative w-14 h-14 rounded-full p-[2px] bg-gradient-to-br from-violet via-magenta to-cyan-soft shadow-lg"
      >
        <span className="block w-full h-full rounded-full overflow-hidden bg-void">
          {photoError ? (
            <span className="w-full h-full flex items-center justify-center text-sm font-bold text-gradient">KB</span>
          ) : (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={FOUNDER_PHOTO}
              alt=""
              onError={() => setPhotoError(true)}
              className="w-full h-full object-cover object-top"
            />
          )}
        </span>
        {!open && (
          <span className="absolute -bottom-0.5 -right-0.5 w-3.5 h-3.5 rounded-full bg-emerald-500 border-2 border-void" />
        )}
        {!open && (
          <span className="absolute inset-0 rounded-full ring-2 ring-violet/30 animate-ping" />
        )}
      </motion.button>
    </div>
  );
}
