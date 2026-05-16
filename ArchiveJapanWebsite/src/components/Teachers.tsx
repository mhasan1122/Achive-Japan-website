"use client";

import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import { useState } from "react";
import { useLanguage } from "@/context/LanguageContext";

export default function Teachers() {
  const { t } = useLanguage();
  const [selectedTeacher, setSelectedTeacher] = useState<any>(null);

  const teachers = t("teachers.profiles") || [];

  return (
    <section className="py-24 bg-secondary overflow-hidden relative" id="teachers">
      {/* Decorative background elements */}
      <div className="absolute top-0 left-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl -ml-48 -mt-48 pointer-events-none" />
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl -mr-48 -mb-48 pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <motion.span
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-block px-4 py-1.5 bg-primary/20 text-primary-light text-sm font-bold tracking-widest uppercase mb-4"
          >
            {t("teachers.badge")}
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-5xl font-black text-white mb-6"
          >
            {t("teachers.headline")}{" "}
            <span className="text-primary">{t("teachers.headline_highlight")}</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-lg text-white/70 max-w-2xl mx-auto"
          >
            {t("teachers.description")}
          </motion.p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {Array.isArray(teachers) && teachers.map((teacher: any, idx: number) => (
            <motion.div
              key={teacher.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="group relative bg-white/5 border border-white/10 p-2 overflow-hidden hover:border-primary/40 transition-all duration-500 hover:bg-white/10"
            >
              <div className="relative aspect-[4/5] overflow-hidden grayscale group-hover:grayscale-0 transition-all duration-700">
                <Image
                  src={teacher.image}
                  alt={teacher.name}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-secondary/90 via-transparent to-transparent opacity-60 group-hover:opacity-40 transition-opacity" />
              </div>

              <div className="p-6">
                <h3 className="text-xl font-bold text-white mb-1">{teacher.name}</h3>
                <p className="text-primary font-bold text-sm uppercase tracking-wider mb-4">{teacher.role}</p>
                <button
                  onClick={() => setSelectedTeacher(teacher)}
                  className="inline-flex items-center gap-2 text-white font-black text-xs uppercase tracking-[0.2em] group/btn"
                >
                  {t("teachers.see_more")}
                  <span className="w-8 h-[1px] bg-white/30 group-hover/btn:w-12 group-hover/btn:bg-primary transition-all duration-300" />
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Detail Modal */}
      <AnimatePresence>
        {selectedTeacher && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center px-4 py-6">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedTeacher(null)}
              className="absolute inset-0 bg-gray-950/80 backdrop-blur-sm"
            />

            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className="relative w-full max-w-4xl bg-secondary border border-white/10 overflow-hidden shadow-2xl"
            >
              <button
                onClick={() => setSelectedTeacher(null)}
                className="absolute top-6 right-6 z-10 w-10 h-10 bg-white/10 backdrop-blur-md text-white hover:bg-primary transition-colors flex items-center justify-center"
              >
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>

              <div className="grid md:grid-cols-2">
                <div className="relative aspect-square md:aspect-auto h-full min-h-[400px]">
                  <Image
                    src={selectedTeacher.image}
                    alt={selectedTeacher.name}
                    fill
                    className="object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-r from-secondary/40 to-transparent md:hidden" />
                </div>
                <div className="p-8 md:p-12 flex flex-col justify-center bg-secondary">
                  <span className="text-primary font-black text-xs uppercase tracking-widest mb-4">
                    {t("teachers.badge")}
                  </span>
                  <h2 className="text-4xl font-black text-white mb-2">{selectedTeacher.name}</h2>
                  <p className="text-xl text-primary font-medium mb-8">{selectedTeacher.role}</p>

                  <div className="space-y-6 mb-10">
                    <div>
                      <h4 className="text-[10px] font-black uppercase tracking-widest text-white/40 mb-2">
                        {t("teachers.specialty")}
                      </h4>
                      <p className="text-white font-bold">{selectedTeacher.specialty}</p>
                    </div>
                    <div>
                      <h4 className="text-[10px] font-black uppercase tracking-widest text-white/40 mb-2">
                        {t("teachers.experience")}
                      </h4>
                      <p className="text-white font-bold">{selectedTeacher.experience}</p>
                    </div>
                    <div>
                      <h4 className="text-[10px] font-black uppercase tracking-widest text-white/40 mb-2">
                        Biography
                      </h4>
                      <p className="text-white/70 leading-relaxed">{selectedTeacher.bio}</p>
                    </div>
                  </div>

                  <button
                    onClick={() => setSelectedTeacher(null)}
                    className="w-full py-4 bg-primary text-white font-black text-sm uppercase tracking-widest hover:bg-primary-dark transition-colors"
                  >
                    {t("teachers.close")}
                  </button>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
