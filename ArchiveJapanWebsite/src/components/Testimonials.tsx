"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useState, useEffect } from "react";
import { useLanguage } from "@/context/LanguageContext";

export default function Testimonials() {
  const { t } = useLanguage();
  const [current, setCurrent] = useState(0);
  const [direction, setDirection] = useState(0);

  const testimonials = (["t1", "t2", "t3", "t4", "t5"] as const).map((id) => ({
    id,
    name: t(`testimonials.${id}.name`),
    role: t(`testimonials.${id}.role`),
    location: t(`testimonials.${id}.location`),
    avatar:
      id === "t1"
        ? "RI"
        : id === "t2"
          ? "FA"
          : id === "t3"
            ? "MH"
            : id === "t4"
              ? "TR"
              : "AK",
    text: t(`testimonials.${id}.text`),
    rating: 5,
  }));

  useEffect(() => {
    const timer = setInterval(() => {
      setDirection(1);
      setCurrent((prev) => (prev + 1) % testimonials.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  const slideVariants = {
    enter: (direction: number) => ({
      x: direction > 0 ? 300 : -300,
      opacity: 0,
    }),
    center: {
      x: 0,
      opacity: 1,
    },
    exit: (direction: number) => ({
      x: direction < 0 ? 300 : -300,
      opacity: 0,
    }),
  };

  return (
    <section
      id="testimonials"
      className="relative py-24 bg-black overflow-hidden"
    >
      {/* Background Image with Minimal Overlay for Maximum Visibility */}
      <div className="absolute inset-0 z-0">
        <img
          src="/kawaii/20231025_152352%20copy.jpg"
          alt="Success Stories Background"
          className="w-full h-full object-cover opacity-100"
          loading="lazy"
        />
        {/* Very light overlay to ensure text contrast */}
        <div className="absolute inset-0 bg-black/30 backdrop-blur-[1px]" />
        
        {/* Subtle vignette for depth */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-transparent to-black/80" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <div className="flex items-center justify-center gap-3 mb-4">
            <span className="relative flex h-3 w-3">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-3 w-3 bg-red-600"></span>
            </span>
            <span className="inline-block px-4 py-1.5 rounded-full bg-primary/40 text-white text-sm font-bold tracking-wide uppercase backdrop-blur-md border border-white/30 shadow-lg">
              {t("testimonials.badge")}
            </span>
          </div>
          <h2 className="mt-2 text-4xl sm:text-6xl font-extrabold text-white tracking-tight drop-shadow-[0_4px_12px_rgba(0,0,0,0.8)]">
            {t("testimonials.headline")}
          </h2>
          <p className="mt-4 text-lg text-white max-w-2xl mx-auto font-bold drop-shadow-lg">
            {t("testimonials.description")}
          </p>
        </motion.div>

        {/* Testimonial Slider */}
        <div className="relative max-w-4xl mx-auto">
          <div className="min-h-[340px] flex items-center">
            <AnimatePresence initial={false} custom={direction} mode="wait">
              <motion.div
                key={current}
                custom={direction}
                variants={slideVariants}
                initial="enter"
                animate="center"
                exit="exit"
                transition={{ duration: 0.5, ease: "easeInOut" }}
                className="w-full"
              >
                <div className="p-8 sm:p-12 rounded-[2rem] bg-black/50 backdrop-blur-xl border border-white/10 shadow-2xl relative overflow-hidden group">
                  {/* Decorative elements */}
                  <div className="absolute -top-24 -right-24 w-48 h-48 bg-primary/20 rounded-full blur-3xl group-hover:bg-primary/30 transition-colors duration-700" />
                  
                  {/* Quote icon */}
                  <svg
                    className="w-12 h-12 text-primary/60 mb-8"
                    fill="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10H14.017zM0 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10H0z" />
                  </svg>

                  {/* Text */}
                  <p className="text-xl sm:text-2xl text-white leading-relaxed mb-10 font-bold italic drop-shadow-md">
                    &ldquo;{testimonials[current].text}&rdquo;
                  </p>

                  {/* Author */}
                  <div className="flex flex-col sm:flex-row sm:items-center gap-6">
                    <div className="flex items-center gap-4">
                      <div className="w-16 h-16 rounded-full bg-gradient-to-br from-primary via-primary-dark to-black flex items-center justify-center text-white font-bold text-xl shadow-xl shadow-primary/20 border border-white/10">
                        {testimonials[current].avatar}
                      </div>
                      <div>
                        <div className="font-bold text-white text-lg">
                          {testimonials[current].name}
                        </div>
                        <div className="text-sm text-gray-400 font-medium">
                          {testimonials[current].role}
                        </div>
                        <div className="text-xs text-primary-light mt-1 flex items-center gap-1">
                          <span className="text-base">📍</span> {testimonials[current].location}
                        </div>
                      </div>
                    </div>
                    
                    <div className="sm:ml-auto flex flex-col items-end gap-2">
                      <div className="flex gap-1">
                        {Array.from({ length: testimonials[current].rating }).map(
                          (_, i) => (
                            <svg
                              key={i}
                              className="w-6 h-6 text-yellow-400 drop-shadow-[0_0_8px_rgba(250,204,21,0.4)]"
                              fill="currentColor"
                              viewBox="0 0 20 20"
                            >
                              <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                            </svg>
                          )
                        )}
                      </div>
                      <div className="text-[10px] uppercase tracking-widest text-gray-500 font-bold">
                        Verified Student Story
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Nav buttons */}
          <button
            onClick={() => {
              setDirection(-1);
              setCurrent(
                (prev) => (prev - 1 + testimonials.length) % testimonials.length
              );
            }}
            className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-4 lg:-translate-x-20 w-14 h-14 rounded-full bg-white/5 backdrop-blur-md border border-white/10 flex items-center justify-center text-white/60 hover:text-white hover:bg-white/10 hover:border-white/20 transition-all shadow-xl group"
            aria-label="Previous testimonial"
          >
            <svg className="w-6 h-6 group-hover:-translate-x-0.5 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M15 19l-7-7 7-7" />
            </svg>
          </button>
          <button
            onClick={() => {
              setDirection(1);
              setCurrent((prev) => (prev + 1) % testimonials.length);
            }}
            className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-4 lg:translate-x-20 w-14 h-14 rounded-full bg-white/5 backdrop-blur-md border border-white/10 flex items-center justify-center text-white/60 hover:text-white hover:bg-white/10 hover:border-white/20 transition-all shadow-xl group"
            aria-label="Next testimonial"
          >
            <svg className="w-6 h-6 group-hover:translate-x-0.5 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M9 5l7 7-7 7" />
            </svg>
          </button>
        </div>
      </div>
    </section>
  );
}
