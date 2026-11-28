"use client";

import { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { useTranslation } from "@/lib/useTranslation";

/**
 * Présentation du fondateur.
 * Photo utilisée : /public/images/team/karim-bouziane.jpg
 * Cadre vertical (3/4) car la photo est un plan en pied.
 * Pour un cadrage portrait, remplacer par une photo buste et repasser en aspect-square.
 */
export function Founder() {
  const { t } = useTranslation();
  const [photoError, setPhotoError] = useState(false);

  const tags = [t("founder.tag1"), t("founder.tag2"), t("founder.tag3")];

  return (
    <section className="py-24 lg:py-32 relative overflow-hidden">
      <div
        className="absolute inset-0 pointer-events-none"
        style={{ background: "radial-gradient(ellipse at 20% 50%, rgba(124,92,255,0.07) 0%, transparent 55%)" }}
      />

      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-[280px_1fr] gap-10 lg:gap-14 items-center">
          {/* Photo */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.5 }}
            className="mx-auto lg:mx-0 w-full max-w-[280px]"
          >
            <div className="relative aspect-[3/4] rounded-2xl p-[1px] bg-gradient-to-br from-violet/60 via-magenta/40 to-cyan-soft/40">
              <div className="w-full h-full rounded-2xl overflow-hidden bg-void flex items-center justify-center">
                {photoError ? (
                  <span className="font-display text-5xl font-bold text-gradient">KB</span>
                ) : (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src="/images/team/karim-bouziane.jpg"
                    alt={t("founder.name")}
                    onError={() => setPhotoError(true)}
                    className="w-full h-full object-cover object-top"
                  />
                )}
              </div>
            </div>
          </motion.div>

          {/* Texte */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            <p className="text-xs uppercase tracking-[0.2em] text-violet mb-3">
              {t("founder.eyebrow")}
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-star-white tracking-tight mb-1">
              {t("founder.name")}
            </h2>
            <p className="text-sm text-cyan-soft font-medium mb-5">{t("founder.role")}</p>

            <p className="text-sm sm:text-base text-mist leading-relaxed mb-4">
              {t("founder.bio1")}
            </p>
            <p className="text-sm sm:text-base text-mist leading-relaxed mb-6">
              {t("founder.bio2")}
            </p>

            <div className="flex flex-wrap gap-2 mb-7">
              {tags.map((tag) => (
                <span
                  key={tag}
                  className="text-[11px] px-2.5 py-1 rounded-full border border-violet/25 bg-violet/10 text-violet"
                >
                  {tag}
                </span>
              ))}
            </div>

            <Link
              href="/contact"
              className="inline-flex items-center gap-2 text-sm font-medium text-star-white hover:text-violet transition-colors group"
            >
              {t("founder.cta")}
              <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
            </Link>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
