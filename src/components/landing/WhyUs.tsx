"use client";

import { motion } from "framer-motion";
import { SectionHeader } from "@/components/shared/SectionHeader";
import { useTranslation } from "@/lib/useTranslation";

export function WhyUs() {
  const { t } = useTranslation();

  const items = [
    { icon: "🤖", title: t("moduleZero.item1t"), desc: t("moduleZero.item1d") },
    { icon: "🧩", title: t("moduleZero.item2t"), desc: t("moduleZero.item2d") },
    { icon: "⚙️", title: t("moduleZero.item3t"), desc: t("moduleZero.item3d") },
    { icon: "🚀", title: t("moduleZero.item4t"), desc: t("moduleZero.item4d") },
  ];

  return (
    <section className="py-12 sm:py-24 lg:py-32">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow={t("whyUs.eyebrow")}
          title={t("whyUs.titre")}
          subtitle={t("whyUs.desc")}
        />

        <div className="grid sm:grid-cols-2 gap-4">
          {items.map((item, i) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.45, delay: i * 0.08 }}
              className="flex items-start gap-3 p-5 rounded-2xl border border-white/[0.07] bg-surface/60"
            >
              <span className="text-xl mt-0.5 shrink-0">{item.icon}</span>
              <div>
                <p className="text-sm font-medium text-star-white">{item.title}</p>
                <p className="text-xs text-mist leading-relaxed mt-1">{item.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>

        <p className="text-center text-xs text-mist/70 mt-6">
          {t("whyUs.obtiens")}
        </p>
      </div>
    </section>
  );
}
