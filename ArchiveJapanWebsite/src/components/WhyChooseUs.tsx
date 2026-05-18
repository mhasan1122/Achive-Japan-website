"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { useLanguage } from "@/context/LanguageContext";

const fadeUp = {
  hidden: { opacity: 0, y: 28 },
  visible: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.55, delay: i * 0.1, ease: "easeOut" as const },
  }),
};

const REASON_ICONS = ["👨‍🏫", "💼", "✅", "🤝", "🏫", "💰"];

export default function WhyChooseUs() {
  const { t } = useLanguage();

  const reasons = [1, 2, 3, 4, 5, 6].map((n) => ({
    icon: REASON_ICONS[n - 1],
    title: t(`why_choose_us.reasons.r${n}_title`),
    desc: t(`why_choose_us.reasons.r${n}_desc`),
  }));

  const facilityItems = t("why_choose_us.facility_items") as string[];

  return (
    <section id="about" className="relative bg-[#F5F5F7] overflow-hidden">
      <motion.div
        className="py-24 relative"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
      >
        <motion.div
          className="absolute top-0 right-0 w-96 h-96 bg-[#E60023]/5 rounded-full blur-3xl -mr-48 -mt-48 pointer-events-none"
          initial={{ opacity: 0, scale: 0.8 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1.2 }}
        />
        <motion.div
          className="absolute bottom-0 left-0 w-72 h-72 bg-[#E60023]/4 rounded-full blur-3xl -ml-36 pointer-events-none"
          initial={{ opacity: 0, scale: 0.8 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1.2, delay: 0.2 }}
        />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            className="grid lg:grid-cols-2 gap-16 items-start"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-80px" }}
            variants={{
              hidden: {},
              visible: { transition: { staggerChildren: 0.12 } },
            }}
          >
            <motion.div variants={fadeUp}>
              <span className="inline-block px-3 py-1 bg-[#E60023]/10 text-[#E60023] text-xs font-bold tracking-widest uppercase mb-5">
                {t("why_choose_us.badge")}
              </span>

              <h2
                className="text-3xl sm:text-4xl font-extrabold text-gray-900 leading-tight mb-8"
                style={{ fontFamily: "Inter, system-ui, sans-serif" }}
              >
                {t("why_choose_us.headline_1")}{" "}
                <span className="text-[#E60023]">{t("why_choose_us.headline_highlight")}</span>
              </h2>

              <div className="space-y-4 mb-8">
                <p
                  className="text-gray-600 text-base leading-relaxed"
                  style={{ fontFamily: "Inter, system-ui, sans-serif" }}
                >
                  {t("why_choose_us.description_1")}
                </p>
                <p
                  className="text-gray-600 text-base leading-relaxed"
                  style={{ fontFamily: "Inter, system-ui, sans-serif" }}
                >
                  {t("why_choose_us.description_2")}
                </p>
              </div>

              <motion.div className="bg-white border border-gray-100 p-6 mb-8" variants={fadeUp}>
                <p className="text-xs font-black uppercase tracking-widest text-[#E60023] mb-4">
                  {t("why_choose_us.facilities_title")}
                </p>
                <ul className="space-y-2">
                  {Array.isArray(facilityItems) &&
                    facilityItems.map((item, i) => (
                      <li key={i} className="flex items-start gap-2.5 text-gray-700 text-sm">
                        <span className="shrink-0 mt-1 w-4 h-4 bg-[#E60023] flex items-center justify-center">
                          <svg
                            className="w-2.5 h-2.5 text-white"
                            fill="none"
                            viewBox="0 0 24 24"
                            stroke="currentColor"
                          >
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              strokeWidth={3}
                              d="M5 13l4 4L19 7"
                            />
                          </svg>
                        </span>
                        {item}
                      </li>
                    ))}
                </ul>
              </motion.div>

              <motion.div
                className="flex flex-wrap gap-4"
                variants={fadeUp}
              >
                <motion.a
                  href="#contact"
                  className="group inline-flex items-center gap-2 px-8 py-4 bg-[#E60023] text-white font-bold text-sm uppercase tracking-wider hover:bg-[#B8001C] transition-all duration-300 hover:-translate-y-0.5"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.97 }}
                >
                  {t("why_choose_us.cta_get_started")}
                  <svg
                    className="w-4 h-4 group-hover:translate-x-1 transition-transform"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M17 8l4 4m0 0l-4 4m4-4H3"
                    />
                  </svg>
                </motion.a>

                <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.97 }}>
                  <Link
                    href="/why-choose-achieve-japan"
                    className="inline-flex items-center gap-2 px-8 py-4 bg-white border-2 border-gray-200 text-gray-800 font-bold text-sm uppercase tracking-wider hover:border-[#E60023]/40 hover:text-[#E60023] transition-all duration-300 hover:-translate-y-0.5"
                  >
                    {t("why_choose_us.see_more")}
                    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M17 8l4 4m0 0l-4 4m4-4H3"
                      />
                    </svg>
                  </Link>
                </motion.div>
              </motion.div>
            </motion.div>

            <motion.div className="grid sm:grid-cols-2 gap-4" variants={fadeUp}>
              {reasons.map((pillar, i) => (
                <motion.div
                  key={i}
                  variants={fadeUp}
                  custom={i * 0.1}
                  whileHover={{ y: -6 }}
                  className="group bg-white p-6 border border-gray-100 hover:border-[#E60023]/25 transition-all duration-300"
                >
                  <motion.div
                    className="w-12 h-12 bg-[#E60023]/8 flex items-center justify-center text-2xl mb-4 group-hover:bg-[#E60023]/15 transition-colors duration-300"
                    whileHover={{ scale: 1.1, rotate: 5 }}
                  >
                    {pillar.icon}
                  </motion.div>
                  <h3
                    className="font-bold text-gray-900 text-sm mb-2 group-hover:text-[#E60023] transition-colors"
                    style={{ fontFamily: "Inter, system-ui, sans-serif" }}
                  >
                    {pillar.title}
                  </h3>
                  <p
                    className="text-gray-500 text-xs leading-relaxed"
                    style={{ fontFamily: "Inter, system-ui, sans-serif" }}
                  >
                    {pillar.desc}
                  </p>
                </motion.div>
              ))}

              <motion.div
                variants={fadeUp}
                className="sm:col-span-2 bg-[#1a1a2e] p-6 border border-white/5 relative overflow-hidden"
              >
                <div className="absolute top-0 right-0 w-32 h-32 bg-[#E60023]/15 rounded-full blur-2xl pointer-events-none" />
                <div className="relative z-10 flex flex-col sm:flex-row sm:items-center gap-5">
                  <div className="shrink-0 w-12 h-12 bg-[#E60023] flex items-center justify-center">
                    <span className="text-white text-xl">🎌</span>
                  </div>
                  <motion.div className="flex-1" variants={fadeUp}>
                    <motion.div
                      className="text-[#FF4D6A] text-[10px] font-black uppercase tracking-widest mb-1"
                      variants={fadeUp}
                    >
                      {t("why_choose_us.promise_badge")}
                    </motion.div>
                    <p
                      className="text-white/85 text-sm leading-relaxed"
                      style={{ fontFamily: "Inter, system-ui, sans-serif" }}
                    >
                      {t("why_choose_us.promise_text")}
                    </p>
                  </motion.div>
                  <Link
                    href="/why-choose-achieve-japan"
                    className="shrink-0 inline-flex items-center gap-1.5 px-5 py-2.5 bg-[#E60023] text-white text-xs font-bold uppercase tracking-wider hover:bg-[#B8001C] transition-colors duration-300 whitespace-nowrap"
                  >
                    {t("why_choose_us.learn_more")}
                    <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M17 8l4 4m0 0l-4 4m4-4H3"
                      />
                    </svg>
                  </Link>
                </div>
              </motion.div>
            </motion.div>
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
}
