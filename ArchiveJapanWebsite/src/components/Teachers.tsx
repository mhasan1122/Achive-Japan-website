"use client";

import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import { useEffect, useState } from "react";
import { useLanguage } from "@/context/LanguageContext";

const modalSpring = { type: "spring" as const, damping: 28, stiffness: 320 };
const backdropFade = { duration: 0.25, ease: [0.22, 1, 0.36, 1] as const };
const buttonSpring = { type: "spring" as const, stiffness: 400, damping: 22 };

function encodePublicImagePath(path: string): string {
  return path
    .split("/")
    .map((part) => (part ? encodeURIComponent(part) : ""))
    .join("/");
}

type TeacherSection = { title: string; body: string };

type TeacherProfile = {
  id: string;
  name: string;
  role: string;
  specialty: string;
  experience: string;
  bio: string;
  image: string;
  sections?: TeacherSection[];
};

export default function Teachers() {
  const { t } = useLanguage();
  const [selectedTeacher, setSelectedTeacher] = useState<TeacherProfile | null>(null);

  const teachers = (t("teachers.profiles") as TeacherProfile[]) || [];

  useEffect(() => {
    if (!selectedTeacher) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prev;
    };
  }, [selectedTeacher]);

  return (
    <section className="py-24 bg-secondary overflow-hidden relative" id="teachers">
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

              <div className="flex flex-wrap justify-center gap-8">
          {Array.isArray(teachers) &&
            teachers.map((teacher, idx) => (
              <motion.div
                key={teacher.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="group relative w-full max-w-sm bg-white/5 border border-white/10 p-2 overflow-hidden hover:border-primary/40 transition-all duration-500 hover:bg-white/10"
              >
                <div className="relative aspect-[4/5] overflow-hidden">
                  <Image
                    src={encodePublicImagePath(teacher.image)}
                    alt={teacher.name}
                    fill
                    className="object-cover object-top group-hover:scale-105 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-secondary/90 via-transparent to-transparent opacity-60 group-hover:opacity-40 transition-opacity duration-500" />
                </div>

                <div className="p-6">
                  <h3 className="text-xl font-bold text-white mb-1">{teacher.name}</h3>
                  <p className="text-primary font-bold text-sm uppercase tracking-wider mb-4">{teacher.role}</p>
                  <motion.button
                    type="button"
                    onClick={() => setSelectedTeacher(teacher)}
                    whileHover={{ scale: 1.03, y: -2 }}
                    whileTap={{ scale: 0.97 }}
                    transition={buttonSpring}
                    className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 bg-primary text-white font-black text-xs uppercase tracking-[0.2em] cursor-pointer shadow-lg shadow-primary/25 hover:bg-primary-dark hover:shadow-primary/40 active:shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-secondary transition-[background-color,box-shadow] duration-300"
                  >
                    {t("teachers.see_more")}
                  </motion.button>
                </div>
              </motion.div>
            ))}
        </div>
      </div>

      <AnimatePresence mode="wait">
        {selectedTeacher && (
          <motion.div
            key="teacher-modal"
            className="fixed inset-0 z-[100] flex items-center justify-center px-4 py-6"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={backdropFade}
          >
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={backdropFade}
              onClick={() => setSelectedTeacher(null)}
              className="absolute inset-0 bg-gray-950/80 backdrop-blur-sm cursor-pointer"
              aria-hidden
            />

            <motion.div
              role="dialog"
              aria-modal="true"
              aria-labelledby="teacher-modal-title"
              initial={{ opacity: 0, scale: 0.94, y: 24 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.94, y: 24 }}
              transition={modalSpring}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-4xl max-h-[90vh] bg-secondary border border-white/10 overflow-hidden shadow-2xl flex flex-col"
            >
              <motion.button
                type="button"
                onClick={() => setSelectedTeacher(null)}
                whileHover={{ scale: 1.08 }}
                whileTap={{ scale: 0.92 }}
                transition={buttonSpring}
                className="absolute top-6 right-6 z-10 w-10 h-10 bg-white/10 backdrop-blur-md text-white hover:bg-primary cursor-pointer transition-colors duration-300 flex items-center justify-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                aria-label={t("teachers.close")}
              >
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </motion.button>

              <div className="grid md:grid-cols-2 min-h-0 flex-1 overflow-hidden">
                <div className="relative h-[280px] md:h-auto md:min-h-[400px] shrink-0">
                  <Image
                    src={encodePublicImagePath(selectedTeacher.image)}
                    alt={selectedTeacher.name}
                    fill
                    className="object-cover object-top"
                  />
                  <div className="absolute inset-0 bg-gradient-to-r from-secondary/40 to-transparent md:hidden" />
                </div>

                <div className="p-8 md:p-10 flex flex-col bg-secondary overflow-y-auto max-h-[90vh] md:max-h-[min(90vh,720px)]">
                  <span className="text-primary font-black text-xs uppercase tracking-widest mb-4">
                    {t("teachers.badge")}
                  </span>
                  <h2 id="teacher-modal-title" className="text-3xl md:text-4xl font-black text-white mb-2">
                    {selectedTeacher.name}
                  </h2>
                  <p className="text-lg text-primary font-medium mb-6">{selectedTeacher.role}</p>

                  <div className="space-y-5 mb-8">
                    <div>
                      <h4 className="text-[10px] font-black uppercase tracking-widest text-white/40 mb-2">
                        {t("teachers.specialty")}
                      </h4>
                      <p className="text-white font-bold text-sm leading-relaxed">{selectedTeacher.specialty}</p>
                    </div>
                    <div>
                      <h4 className="text-[10px] font-black uppercase tracking-widest text-white/40 mb-2">
                        {t("teachers.experience")}
                      </h4>
                      <p className="text-white font-bold text-sm leading-relaxed">{selectedTeacher.experience}</p>
                    </div>
                    <div>
                      <h4 className="text-[10px] font-black uppercase tracking-widest text-white/40 mb-3">
                        {t("teachers.biography")}
                      </h4>
                      {selectedTeacher.sections && selectedTeacher.sections.length > 0 ? (
                        <div className="space-y-5">
                          {selectedTeacher.sections.map((section, i) => (
                            <div key={i}>
                              <h5 className="text-white font-bold text-sm mb-1.5">{section.title}</h5>
                              <p className="text-white/70 text-sm leading-relaxed">{section.body}</p>
                            </div>
                          ))}
                        </div>
                      ) : (
                        <p className="text-white/70 text-sm leading-relaxed">{selectedTeacher.bio}</p>
                      )}
                    </div>
                  </div>

                  <motion.button
                    type="button"
                    onClick={() => setSelectedTeacher(null)}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    transition={buttonSpring}
                    className="w-full py-4 bg-primary text-white font-black text-sm uppercase tracking-widest hover:bg-primary-dark cursor-pointer shadow-lg shadow-primary/20 shrink-0 mt-auto focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-secondary transition-[background-color,box-shadow] duration-300"
                  >
                    {t("teachers.close")}
                  </motion.button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
