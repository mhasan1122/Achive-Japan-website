"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";
import { useLanguage } from "@/context/LanguageContext";
import NextImage from "next/image";

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: "easeOut" as const },
  },
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
    },
  },
};

export default function StudyInJapanPage() {
  const { t } = useLanguage();
  const content = t("study_guide");

  // Safety check: Ensure content is an object and not a fallback string
  const isContentValid = content && typeof content === "object";

  if (!isContentValid) return null;

  return (
    <main className="min-h-screen bg-[#FDFDFD] selection:bg-primary/10">
      <Navbar />

      {/* Hero Section */}
      <section className="relative pt-32 pb-20 overflow-hidden bg-secondary">
        <div className="absolute inset-0 z-0">
          <NextImage
            src="/education/Keio_University.webp"
            alt="Keio University Campus"
            fill
            className="object-cover opacity-50"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-b from-secondary/80 via-secondary/40 to-[#FDFDFD]" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-12">
          <motion.div
            initial="hidden"
            animate="visible"
            variants={staggerContainer}
            className="max-w-4xl"
          >
            <motion.div variants={fadeUp} className="mb-6">
              <Link
                href="/why-japan"
                className="inline-flex items-center gap-2 text-sm font-bold uppercase tracking-widest text-white/70 hover:text-white transition-all border-b border-white/20 hover:border-white pb-1"
              >
                ← {t("hero.pathway_detail_page.back_hub") || "Back"}
              </Link>
            </motion.div>

            <motion.h1
              variants={fadeUp}
              className="text-4xl sm:text-6xl lg:text-7xl font-black text-white leading-[1.1] tracking-tight mb-8"
            >
              {content.title}
            </motion.h1>

            <motion.div variants={fadeUp} className="space-y-6">
              <p className="text-xl sm:text-2xl text-white/90 leading-relaxed font-medium">
                {content.intro?.p1}
              </p>
              <p className="text-lg sm:text-xl text-white/70 leading-relaxed italic border-l-4 border-primary pl-6 py-2">
                {content.intro?.p2}
              </p>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Visa Types Section */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={staggerContainer}
            className="grid lg:grid-cols-2 gap-16 items-center"
          >
            <div>
              <motion.h2 variants={fadeUp} className="text-3xl sm:text-4xl font-black text-secondary mb-8 leading-tight">
                {content.visa_types?.title}
              </motion.h2>
              <motion.div variants={fadeUp} className="space-y-8">
                {[
                  { title: "Language School", desc: content.visa_types?.v1, icon: "⛩️" },
                  { title: "University", desc: content.visa_types?.v2, icon: "🎓" },
                ].map((item) => (
                  <div key={item.title} className="flex gap-6 p-6 rounded-2xl bg-gray-50 border border-gray-100 transition-shadow">
                    <span className="text-4xl">{item.icon}</span>
                    <div>
                      <h3 className="text-xl font-bold text-secondary mb-2">{item.title}</h3>
                      <p className="text-gray-600 leading-relaxed">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </motion.div>
              <motion.p variants={fadeUp} className="mt-8 text-primary font-bold bg-primary/5 p-4 border-l-4 border-primary">
                {content.visa_types?.flexible}
              </motion.p>
            </div>
            <motion.div variants={fadeUp} className="relative aspect-square rounded-3xl overflow-hidden border border-gray-100">
              <NextImage
                src="/education/Keio_University.webp"
                alt="Keio University - Japanese Higher Education"
                fill
                className="object-cover"
              />
            </motion.div>
          </motion.div>
        </div>
      </section>


      {/* Why Choose Section */}
      <section className="py-24 bg-gray-50 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-1/3 h-full bg-primary/5 skew-x-12 translate-x-1/2" />
        <div className="max-w-7xl mx-auto px-6 lg:px-12 relative z-10">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={staggerContainer}
            className="text-center max-w-3xl mx-auto mb-16"
          >
            <motion.h2 variants={fadeUp} className="text-4xl sm:text-5xl font-black text-secondary mb-6">
              {content.why_choose?.title}
            </motion.h2>
            <motion.p variants={fadeUp} className="text-xl text-gray-600 leading-relaxed">
              {content.why_choose?.subtitle}
            </motion.p>
          </motion.div>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={staggerContainer}
            className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8"
          >
            {content.why_choose?.reasons?.map((reason: string, i: number) => (
              <motion.div
                key={i}
                variants={fadeUp}
                className="p-8 bg-white border border-gray-100 rounded-3xl transition-all duration-300"
              >
                <div className="w-12 h-12 bg-primary/10 rounded-2xl flex items-center justify-center text-primary font-bold text-xl mb-6">
                  0{i + 1}
                </div>
                <p className="text-lg font-bold text-secondary leading-tight">
                  {reason}
                </p>
              </motion.div>
            ))}
          </motion.div>

          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            className="text-center mt-16 text-gray-500 font-medium italic"
          >
            {content.why_choose?.footer}
          </motion.p>
        </div>
      </section>

      {/* Starting Point Section (Language School) */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="grid lg:grid-cols-2 gap-20 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="relative aspect-[4/5] rounded-[3rem] overflow-hidden border border-gray-100"
            >
              <NextImage
                src="/japan/day-city-view.webp"
                alt="City avenue and study abroad destination"
                fill
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent flex items-end p-12">
                <p className="text-white text-2xl font-black leading-tight">
                  {content.starting_point?.footer}
                </p>
              </div>
            </motion.div>

            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={staggerContainer}
            >
              <motion.h2 variants={fadeUp} className="text-3xl sm:text-4xl font-black text-secondary mb-6">
                {content.starting_point?.title}
              </motion.h2>
              <motion.p variants={fadeUp} className="text-lg text-gray-600 mb-10 leading-relaxed">
                {content.starting_point?.subtitle}
              </motion.p>
              <motion.div variants={staggerContainer} className="grid gap-4">
                {content.starting_point?.points?.map((point: string, i: number) => (
                  <motion.div
                    key={i}
                    variants={fadeUp}
                    className="flex items-center gap-4 p-4 bg-gray-50 rounded-2xl hover:bg-primary/5 transition-colors group"
                  >
                    <span className="w-2 h-2 rounded-full bg-primary group-hover:scale-150 transition-transform" />
                    <span className="text-secondary font-semibold">{point}</span>
                  </motion.div>
                ))}
              </motion.div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Facilities Section */}
      <section className="py-24 bg-secondary text-white overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="flex flex-col lg:flex-row gap-16 items-center">
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={staggerContainer}
              className="flex-1"
            >
              <motion.h2 variants={fadeUp} className="text-4xl sm:text-5xl font-black mb-8">
                {content.facilities?.title}
              </motion.h2>
              <motion.p variants={fadeUp} className="text-xl text-white/70 mb-12">
                {content.facilities?.subtitle}
              </motion.p>
              <motion.div variants={staggerContainer} className="grid gap-6">
                {content.facilities?.list?.map((item: string, i: number) => (
                  <motion.div key={i} variants={fadeUp} className="flex gap-6 items-center">
                    <div className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center text-primary font-bold">
                      ✓
                    </div>
                    <span className="text-lg font-medium">{item}</span>
                  </motion.div>
                ))}
              </motion.div>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="flex-1 relative aspect-video lg:aspect-square bg-white/5 backdrop-blur-3xl border border-white/10 rounded-3xl p-8 flex items-center justify-center text-center"
            >
               <div className="space-y-6">
                  <span className="text-6xl">🏢</span>
                  <p className="text-2xl font-bold leading-relaxed">
                    {content.facilities?.footer}
                  </p>
               </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Eligibility Section */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={staggerContainer}
            className="max-w-4xl mx-auto"
          >
            <motion.div variants={fadeUp} className="text-center mb-16">
              <h2 className="text-4xl font-black text-secondary mb-6">{content.eligibility?.title}</h2>
              <p className="text-lg text-gray-600 leading-relaxed">{content.eligibility?.subtitle}</p>
            </motion.div>

            <motion.div variants={staggerContainer} className="space-y-6">
              {content.eligibility?.list?.map((item: string, i: number) => (
                <motion.div
                  key={i}
                  variants={fadeUp}
                  className="flex gap-6 sm:gap-8 items-center p-8 bg-gray-50 border border-gray-100 rounded-3xl hover:border-primary transition-colors"
                >
                  <span className="shrink-0 inline-flex min-w-[3.25rem] items-center justify-center rounded-xl bg-primary px-3 py-2 text-xl sm:text-2xl font-black text-white tabular-nums">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <p className="text-xl font-bold text-secondary leading-tight">{item}</p>
                </motion.div>
              ))}
            </motion.div>

            <motion.p variants={fadeUp} className="mt-16 text-gray-600 text-lg leading-relaxed text-center italic bg-gray-50 p-8 rounded-3xl border border-dashed border-gray-300">
              {content.eligibility?.footer}
            </motion.p>
          </motion.div>
        </div>
      </section>

      {/* Process Section */}
      <section className="py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={staggerContainer}
            className="text-center mb-20"
          >
            <h2 className="text-4xl font-black text-secondary mb-6">{content.process?.title}</h2>
            <p className="text-xl text-gray-600">{content.process?.subtitle}</p>
          </motion.div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-12">
            {content.process?.steps?.map((step: any, i: number) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="relative text-center"
              >
                {i < (content.process?.steps?.length || 0) - 1 && (
                  <div className="hidden lg:block absolute top-12 left-full w-full h-[2px] bg-primary/20 -translate-x-1/2" />
                )}
                <div className="w-24 h-24 bg-white border-4 border-primary/20 rounded-full flex items-center justify-center mx-auto mb-8 relative z-10">
                   <span className="text-2xl font-black text-primary">{i + 1}</span>
                </div>
                <h3 className="text-xl font-black text-secondary mb-3">{step.title}</h3>
                <p className="text-gray-500 leading-relaxed">{step.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA Section */}
      <section className="py-24 bg-primary text-white text-center relative overflow-hidden">
        <div 
          className="absolute inset-0 bg-cover bg-center opacity-10"
          style={{
            backgroundImage:
              "url('/education/Keio_University.webp')",
          }}
        />
        <div className="relative z-10 max-w-4xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="space-y-10"
          >
            <h2 className="text-5xl sm:text-6xl font-black leading-tight">
              {content.footer_cta?.title}
            </h2>
            <p className="text-2xl text-white/90 leading-relaxed font-medium">
              {content.footer_cta?.subtitle}
            </p>
            <div className="flex flex-col sm:flex-row gap-6 justify-center pt-6">
              <Link
                href="/#contact"
                className="px-12 py-6 bg-white text-primary font-black text-xl uppercase tracking-widest hover:scale-105 active:scale-95 transition-all"
              >
                {content.footer_cta?.button}
              </Link>
              <a
                href="https://wa.me/8801581401878"
                className="px-12 py-6 bg-secondary text-white font-black text-xl uppercase tracking-widest hover:scale-105 active:scale-95 transition-all flex items-center justify-center gap-3"
              >
                WhatsApp Us
              </a>
            </div>
            <p className="text-2xl font-black text-white pt-8">
              {content.footer_cta?.contact}
            </p>
          </motion.div>
        </div>
      </section>

      <Footer />
      <WhatsAppButton />
    </main>
  );
}
