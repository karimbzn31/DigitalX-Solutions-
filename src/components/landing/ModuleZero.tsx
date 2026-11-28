"use client";
import { motion } from "framer-motion";
import { NebulaBadge } from "@/components/shared/NebulaBadge";
import { useTranslation } from "@/lib/useTranslation";

const WORD_KEYS = ["moduleZero.w1", "moduleZero.w2", "moduleZero.w3"] as const;

const wordVariants = {
  hidden: { y: 40, opacity: 0 },
  visible: (i: number) => ({
    y: 0,
    opacity: 1,
    transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] as const, delay: i * 0.12 },
  }),
};

export function ModuleZero() {
  const { t } = useTranslation();
  const words = WORD_KEYS.map((k) => t(k));
  return (
    <section className="relative py-16 sm:py-24 lg:py-32 overflow-hidden">
      <div
        className="absolute inset-0 pointer-events-none"
        style={{ background: "radial-gradient(ellipse at 50% 0%, rgba(124,92,255,0.06) 0%, transparent 60%)" }}
      />

      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.5 }}
          className="text-center"
        >
          <NebulaBadge variant="violet" className="mb-5 mx-auto w-fit">✨ DigitalX Solutions Academy</NebulaBadge>
          <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight leading-[0.95] text-center max-w-4xl mx-auto mb-6">
            {words.map((word, i) => (
              <motion.span
                key={word}
                custom={i}
                initial="hidden"
                animate="visible"
                variants={wordVariants}
                className="block text-star-white"
              >
                {i === 2 ? (
                  <span className="text-gradient">{word}</span>
                ) : (
                  word
                )}
              </motion.span>
            ))}
          </h1>
          <p className="text-base sm:text-lg text-mist text-center max-w-2xl mx-auto leading-relaxed">
            {t("moduleZero.subtitle")}
          </p>
        </motion.div>
      </div>
    </section>
  );
}
