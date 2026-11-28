"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { ArrowRight, Bot, Check, Code2, Network, Workflow } from "lucide-react";
import { useTranslation } from "@/lib/useTranslation";
import { WHATSAPP_NUMBER, whatsappHref } from "@/lib/site-config";

/**
 * Présentation du fondateur.
 * Photo : /public/images/team/karim-bouziane-portrait.jpg (plan en pied, 9:16)
 * Cadre 3/4 + object-top : on garde la tête et le buste, on coupe les pieds.
 */
export function Founder() {
  const { t } = useTranslation();
  const [photoError, setPhotoError] = useState(false);

  const tags = [t("founder.tag1"), t("founder.tag2"), t("founder.tag3"), t("founder.tag4")];

  const learn = [
    { icon: Bot, title: t("founder.learn1t"), desc: t("founder.learn1d") },
    { icon: Network, title: t("founder.learn2t"), desc: t("founder.learn2d") },
    { icon: Code2, title: t("founder.learn3t"), desc: t("founder.learn3d") },
    { icon: Workflow, title: t("founder.learn4t"), desc: t("founder.learn4d") },
  ];

  const after = [
    t("founder.after1"),
    t("founder.after2"),
    t("founder.after3"),
    t("founder.after4"),
  ];

  return (
    <section className="py-24 lg:py-32 relative overflow-hidden">
      <div
        className="absolute inset-0 pointer-events-none"
        style={{ background: "radial-gradient(ellipse at 20% 40%, rgba(124,92,255,0.07) 0%, transparent 55%)" }}
      />

      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-[260px_1fr] gap-10 lg:gap-12 items-start">
          {/* Photo */}
          <motion.div
            initial={{ opacity: 0, scale: 0.97 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.5 }}
            className="mx-auto lg:mx-0 w-full max-w-[260px] lg:sticky lg:top-28"
          >
            <div className="relative aspect-[3/4] rounded-2xl p-[1px] bg-gradient-to-br from-violet/60 via-magenta/40 to-cyan-soft/40">
              <div className="w-full h-full rounded-2xl overflow-hidden bg-void flex items-center justify-center">
                {photoError ? (
                  <span className="font-display text-5xl font-bold text-gradient">KB</span>
                ) : (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src="/images/team/karim-bouziane-portrait.jpg"
                    alt={t("founder.name")}
                    onError={() => setPhotoError(true)}
                    className="w-full h-full object-cover object-top"
                  />
                )}
              </div>
            </div>
          </motion.div>

          {/* Contenu */}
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

            <p className="text-sm sm:text-base text-mist leading-relaxed mb-3">
              {t("founder.bio1")}
            </p>
            <p className="text-sm sm:text-base text-mist leading-relaxed mb-5">
              {t("founder.bio2")}
            </p>

            <div className="flex flex-wrap gap-2 mb-8">
              {tags.map((tag) => (
                <span
                  key={tag}
                  className="text-[11px] px-2.5 py-1 rounded-full border border-violet/25 bg-violet/10 text-violet"
                >
                  {tag}
                </span>
              ))}
            </div>

            {/* Ce que vous apprenez */}
            <div className="h-px bg-gradient-to-r from-white/[0.10] to-transparent mb-6" />
            <p className="text-xs uppercase tracking-[0.18em] text-mist/70 mb-4">
              {t("founder.learnTitle")}
            </p>
            <div className="grid sm:grid-cols-2 gap-3 mb-8">
              {learn.map((item) => (
                <div key={item.title} className="flex items-start gap-3">
                  <span className="mt-0.5 shrink-0 w-7 h-7 rounded-lg border border-white/10 bg-white/[0.03] flex items-center justify-center">
                    <item.icon className="w-3.5 h-3.5 text-cyan-soft" />
                  </span>
                  <div>
                    <p className="text-sm font-medium text-star-white">{item.title}</p>
                    <p className="text-xs text-mist leading-relaxed mt-0.5">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* À la fin du parcours */}
            <div className="rounded-2xl border border-white/[0.07] bg-surface/60 p-5 mb-7">
              <p className="text-xs uppercase tracking-[0.18em] text-mist/70 mb-3">
                {t("founder.afterTitle")}
              </p>
              <ul className="space-y-2">
                {after.map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-sm text-star-white/90">
                    <Check className="w-4 h-4 text-violet shrink-0 mt-0.5" />
                    <span className="leading-relaxed">{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <a
              href={whatsappHref()}
              target={WHATSAPP_NUMBER ? "_blank" : undefined}
              rel={WHATSAPP_NUMBER ? "noopener noreferrer" : undefined}
              className="inline-flex items-center gap-2 text-sm font-medium text-star-white hover:text-violet transition-colors group"
            >
              {t("founder.cta")}
              <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
