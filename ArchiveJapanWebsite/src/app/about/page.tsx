"use client";

import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import CTABanner from "@/components/CTABanner";
import WhatsAppButton from "@/components/WhatsAppButton";
import Teachers from "@/components/Teachers";
import { motion, AnimatePresence, type Variants } from "framer-motion";
import { useLanguage } from "@/context/LanguageContext";
import { useState, useEffect } from "react";
import Image from "next/image";

// Section Components
function AboutHero() {
  const { t } = useLanguage();
  return (
    <section className="relative pt-32 pb-20 overflow-hidden bg-secondary">
      <div className="absolute inset-0 z-0">
        <Image
          src="/kawaii/IMG_7619-HDR.webp"
          alt="Achieve Japan - 37 Years of Excellence"
          fill
          sizes="100vw"
          className="object-cover object-center"
          priority
        />
        <div className="absolute inset-0 bg-black/30" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center pt-20">
        <motion.span
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="inline-block px-6 py-2 rounded-full bg-primary text-white text-sm font-black tracking-[0.2em] uppercase mb-8"
        >
          {t("about_page.hero.badge")}
        </motion.span>
        <motion.h1
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8 }}
          className="text-6xl md:text-8xl lg:text-9xl font-black text-white tracking-tighter leading-[0.9] mb-10"
        >
          {t("about_page.hero.title")}
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="text-2xl md:text-3xl text-white/90 max-w-4xl mx-auto leading-relaxed font-medium"
        >
          {t("about_page.hero.subtitle")}
        </motion.p>
      </div>
    </section>
  );
}

function CompanyIntro() {
  const { t } = useLanguage();
  const introImages = [
    "/kawaii/PXL_20240731_074231223.MP~2.webp",
    "/kawaii/IMG_0161.webp"
  ];
  const [imgIndex, setImgIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setImgIndex((prev) => (prev + 1) % introImages.length);
    }, 5000);
    return () => clearInterval(timer);
  }, [introImages.length]);

  return (
    <section className="py-24 bg-white relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="relative"
          >
            <div className="relative rounded-none overflow-hidden shadow-2xl aspect-[4/3]">
              <AnimatePresence>
                <motion.div
                  key={imgIndex}
                  initial={{ opacity: 0, scale: 1.05 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 1, ease: "easeInOut" }}
                  className="absolute inset-0"
                >
                  <Image
                    src={introImages[imgIndex]}
                    alt="Achieve Japan Campus"
                    fill
                    className="object-cover"
                  />
                  <div className="absolute inset-0 bg-primary/10 mix-blend-multiply" />
                </motion.div>
              </AnimatePresence>
            </div>
            {/* Experience Badge */}
            <div className="absolute -bottom-10 -right-10 bg-white p-8 rounded-none shadow-2xl border border-gray-100 hidden md:block z-20">
              <div className="text-5xl font-black text-primary mb-1">37</div>
              <div className="text-gray-500 font-bold uppercase tracking-widest text-sm">Years of Trust</div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl font-extrabold text-gray-900 mb-8 leading-tight">
              {t("about_page.intro.title")}
            </h2>
            <p className="text-lg text-gray-600 leading-relaxed mb-8">
              {t("about_page.intro.text")}
            </p>
            <p className="text-lg text-gray-600 leading-relaxed mb-8">
              Achieve Japan is one of the most renowned Japanese language institutes and SSW training centers in Bangladesh. We have guided thousands of Bangladeshi students and candidates toward their goals for <strong>37 years</strong> through practical education, career counseling, and real-world preparation.
            </p>
            <div className="grid grid-cols-3 gap-4 mb-8">
              <div className="p-4 bg-accent text-center">
                <div className="text-2xl font-black text-primary">37+</div>
                <div className="text-xs text-gray-500 uppercase tracking-widest">Years</div>
              </div>
              <div className="p-4 bg-accent text-center">
                <div className="text-2xl font-black text-primary">2,600+</div>
                <div className="text-xs text-gray-500 uppercase tracking-widest">Sent to Japan</div>
              </div>
              <div className="p-4 bg-accent text-center">
                <div className="text-2xl font-black text-primary">98%</div>
                <div className="text-xs text-gray-500 uppercase tracking-widest">Visa Success</div>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-8">
              <div className="p-6 bg-accent rounded-none">
                <div className="text-3xl font-bold text-primary mb-2">Honesty</div>
                <p className="text-sm text-gray-500">Working with full discipline and transparency.</p>
              </div>
              <div className="p-6 bg-accent rounded-none">
                <div className="text-3xl font-bold text-primary mb-2">Guidance</div>
                <p className="text-sm text-gray-500">Personalized support at every single step.</p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function ServicesGrid() {
  const { t } = useLanguage();
  const services = [
    { title: "Career Counseling", icon: "🤝" },
    { title: "Japanese Language Prep", icon: "🇯🇵" },
    { title: "CV and Documentation Support", icon: "📄" },
    { title: "VISA Processing Assistance", icon: "🛂" },
  ];

  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
      },
    },
  };

  const itemVariants: Variants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        ease: "easeOut",
      },
    },
  };

  return (
    <section className="py-24 bg-accent relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-0 right-0 w-64 h-64 bg-primary/5 rounded-full blur-3xl -mr-32 -mt-32" />
      <div className="absolute bottom-0 left-0 w-64 h-64 bg-primary/5 rounded-full blur-3xl -ml-32 -mb-32" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl sm:text-4xl font-extrabold text-gray-900 mb-6 tracking-tight"
          >
            {t("about_page.services.title")}
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-base sm:text-lg text-gray-600 max-w-3xl mx-auto leading-relaxed px-2"
          >
            {t("about_page.services.text")}
          </motion.p>
        </div>

        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8"
        >
          {services.map((service, idx) => (
            <motion.div
              key={idx}
              variants={itemVariants}
              whileHover={{ 
                y: -12, 
                scale: 1.02,
                transition: { duration: 0.3, ease: "easeOut" }
              }}
              className="bg-white p-6 sm:p-8 rounded-none shadow-xl hover:shadow-[0_20px_40px_rgba(230,0,35,0.1)] transition-shadow duration-300 border border-gray-100 group cursor-default flex flex-col items-center text-center"
            >
              <div className="flex w-full items-center justify-center gap-3 mb-5">
                <span
                  className="h-px flex-1 max-w-[3.5rem] bg-primary/25 group-hover:bg-primary/60 transition-colors duration-300"
                  aria-hidden
                />
                <motion.div 
                  className="text-4xl sm:text-5xl shrink-0 leading-none"
                  whileHover={{ rotate: [0, -10, 10, -10, 0] }}
                  transition={{ duration: 0.5 }}
                >
                  {service.icon}
                </motion.div>
                <span
                  className="h-px flex-1 max-w-[3.5rem] bg-primary/25 group-hover:bg-primary/60 transition-colors duration-300"
                  aria-hidden
                />
              </div>
              <h3 className="text-base sm:text-lg font-bold text-gray-900 group-hover:text-primary transition-colors duration-300 leading-snug min-h-[2.75rem] flex items-center justify-center">
                {service.title}
              </h3>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

function SSWSpecialization() {
  const { t } = useLanguage();
  const sectors = [
    t("about_page.ssw.caregiver") || "Caregiver", 
    t("about_page.ssw.construction") || "Construction", 
    t("about_page.ssw.agriculture") || "Agricultural Firms", 
    t("about_page.ssw.interview") || "Interview Prep"
  ];
  
  const [currentIndex, setCurrentIndex] = useState(0);
  const images = [
    "/ssw-gallery/ssw-hero.webp",
    "/ssw-gallery/ssw-caregiver.webp",
    "/ssw-gallery/ssw-construction.webp",
    "/ssw-gallery/ssw-agriculture.webp",
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % images.length);
    }, 5000);
    return () => clearInterval(timer);
  }, [images.length]);

  const slideVariants = {
    initial: { x: "100%", opacity: 0 },
    animate: { x: 0, opacity: 1 },
    exit: { x: "-100%", opacity: 0 },
  };
  
  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-secondary rounded-none p-12 lg:p-20 relative overflow-hidden">
          {/* Decorative elements */}
          <div className="absolute right-0 top-0 w-1/3 h-full bg-primary/10 -skew-x-12 translate-x-1/2" />
          
          <div className="relative z-10 grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-4xl font-extrabold text-white mb-8">{t("about_page.ssw.title")}</h2>
              <p className="text-lg text-gray-300 mb-12 leading-relaxed">
                {t("about_page.ssw.text")}
              </p>
              <div className="space-y-4">
                {sectors.map((sector, idx) => (
                  <motion.div 
                    key={idx} 
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: idx * 0.1 }}
                    className="flex items-center gap-4 text-white font-medium"
                  >
                    <div className="w-6 h-6 rounded-full bg-primary flex items-center justify-center text-xs">✓</div>
                    {sector}
                  </motion.div>
                ))}
              </div>
            </div>
            <div className="relative">
              <div className="rounded-none overflow-hidden shadow-2xl bg-white/5 backdrop-blur-sm p-4 border border-white/10 aspect-[3/2]">
                <div className="relative w-full h-full rounded-none overflow-hidden group">
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={currentIndex}
                      variants={slideVariants}
                      initial="initial"
                      animate="animate"
                      exit="exit"
                      transition={{ 
                        x: { type: "spring", stiffness: 300, damping: 30 },
                        opacity: { duration: 0.5 }
                      }}
                      className="absolute inset-0"
                    >
                      <Image
                        src={images[currentIndex]}
                        alt={`SSW Training ${currentIndex + 1}`}
                        fill
                        className="rounded-none object-cover transition-transform duration-700 group-hover:scale-110"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-secondary/60 to-transparent" />
                    </motion.div>
                  </AnimatePresence>

                  {/* Indicators */}
                  <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex gap-2 z-20">
                    {images.map((_, idx) => (
                      <button
                        key={idx}
                        onClick={() => setCurrentIndex(idx)}
                        className={`w-2 h-2 rounded-full transition-all duration-300 ${
                          idx === currentIndex ? "bg-primary w-8" : "bg-white/40 hover:bg-white/60"
                        }`}
                      />
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function TrainingSection() {
  const { t } = useLanguage();
  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl font-extrabold text-gray-900 mb-8">{t("about_page.training.title")}</h2>
            <p className="text-lg text-gray-600 leading-relaxed mb-8">{t("about_page.training.text")}</p>
            <div className="grid grid-cols-2 gap-4">
              {["N5", "N4 / JFT A2", "N3", "SSW Skills"].map((level) => (
                <div key={level} className="p-4 bg-accent border border-gray-100 text-center">
                  <div className="font-bold text-primary text-lg">{level}</div>
                </div>
              ))}
            </div>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="relative aspect-[4/3] rounded-none overflow-hidden shadow-2xl"
          >
            <Image src="/education/man-practicing-japanese-handwriting-with-brush.webp" alt="Japanese language training" fill className="object-cover" />
          </motion.div>
        </div>
      </div>
    </section>
  );
}

const LOCATION_POINTS = [
  "Located in Banasree, Rampura — one of Dhaka's prime, well-connected areas",
  "Near Narai River — a calm, refreshing atmosphere that supports learning",
  "Close to DIT Project Road and Pragati Sarani with links to Gulshan, Badda, Motijheel & Tejgaon",
  "Easy access to BRAC University, East West University & Aftabnagar",
  "Nearby scenic relaxation spots: Hatirjheel & Aftabnagar",
];

const FACILITIES = [
  { icon: "📚", title: "Complete Japanese Language Courses", desc: "JLPT N5, N4, N3, N2, and JFT A2 programs are available under one roof." },
  { icon: "🎌", title: "Experienced Native Japanese Teachers", desc: "Learn directly from native instructors with real teaching experience." },
  { icon: "📅", title: "Structured Learning System", desc: "Classes are held 6 days a week to ensure consistent, uninterrupted progress." },
  { icon: "📖", title: "Updated Study Materials", desc: "We follow Minna no Nihongo and IRODORI — globally recognised books." },
  { icon: "🖥️", title: "Modern & Digital Classrooms", desc: "450 sq ft air-conditioned rooms with projectors, sound systems, and 3D monitors." },
];

function LocationSection() {
  return (
    <section className="py-24 bg-accent">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <span className="inline-block px-3 py-1 bg-primary/10 text-primary text-xs font-bold tracking-widest uppercase mb-5">Our Location</span>
            <h2 className="text-4xl font-extrabold text-gray-900 leading-tight mb-6">
              A Convenient & <span className="text-primary">Inspiring</span> Environment
            </h2>
            <p className="text-gray-600 text-lg leading-relaxed mb-8">
              Our institute is located in <strong className="text-gray-900">Banasree, Rampura</strong> — one of Dhaka&apos;s prime and well-connected areas. The nearby Narai River adds a touch of natural beauty, creating a calm atmosphere that supports your learning journey.
            </p>
            <ul className="space-y-4">
              {LOCATION_POINTS.map((pt, i) => (
                <li key={i} className="flex items-start gap-3">
                  <div className="shrink-0 mt-1 w-5 h-5 bg-primary flex items-center justify-center text-white text-[10px]">✓</div>
                  <span className="text-gray-600 leading-relaxed">{pt}</span>
                </li>
              ))}
            </ul>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="grid grid-cols-2 gap-4"
          >
            {["/location/IMG_7625-HDR.webp", "/location/01_Maruf.2e16d0ba.fill-400x400_m6aR9oC.jpg", "/location/5def7855f3981746599691.webp", "/location/about BRACU1.webp"].map((src, i) => (
              <div key={src} className={`relative aspect-square overflow-hidden shadow-lg ${i === 1 ? "mt-8" : i === 2 ? "-mt-8" : ""}`}>
                <Image src={src} alt="Achieve Japan campus location" fill className="object-cover" />
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function FacilitiesSection() {
  return (
    <section className="py-24 bg-secondary relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-14">
          <span className="inline-block px-3 py-1 bg-primary/20 text-primary-light text-xs font-bold tracking-widest uppercase mb-4">Facilities & Services</span>
          <h2 className="text-4xl font-extrabold text-white">Everything You Need — <span className="text-primary">Under One Roof</span></h2>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {FACILITIES.map((f, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08 }}
              className="bg-white/5 border border-white/10 p-7 hover:border-primary/40 transition-all duration-300"
            >
              <div className="text-4xl mb-5">{f.icon}</div>
              <h3 className="font-bold text-white text-xl mb-3">{f.title}</h3>
              <p className="text-white/60 leading-relaxed">{f.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function PhilosophySection() {
  const { t } = useLanguage();
  return (
    <section className="py-24 bg-accent relative overflow-hidden">
      {/* Sakura Petals Effect could be added here if needed */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="max-w-4xl mx-auto"
        >
          <h2 className="text-5xl font-black text-gray-900 mb-10 leading-tight">
            {t("about_page.philosophy.title")} <span className="text-primary italic">Never Alone.</span>
          </h2>
          <div className="space-y-8 text-xl text-gray-600 leading-relaxed">
            <p>{t("about_page.philosophy.text")}</p>
            <p className="font-medium text-gray-900">{t("about_page.philosophy.support")}</p>
          </div>
          <div className="mt-16 inline-block p-8 bg-white rounded-none shadow-2xl border border-primary/10">
            <p className="text-2xl font-bold text-primary leading-tight">
              {t("about_page.philosophy.cta")}
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

export default function AboutPage() {
  return (
    <main className="flex-1">
      <Navbar />
      <AboutHero />
      <CompanyIntro />
      <ServicesGrid />
      <TrainingSection />
      <SSWSpecialization />
      <LocationSection />
      <FacilitiesSection />
      <PhilosophySection />
      <Teachers />
      <CTABanner />
      <Footer />
      <WhatsAppButton />
    </main>
  );
}
