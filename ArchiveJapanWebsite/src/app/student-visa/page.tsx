"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";

const fadeUp = {
  hidden: { opacity: 0, y: 28 },
  visible: (i: number = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.55, delay: i * 0.08, ease: "easeOut" as const },
  }),
};

const SERVICES = [
  "Japanese Language School Admission",
  "Japanese University Admission",
  "Student Visa Consultation",
  "Japan Student Visa Processing",
  "JLPT N5 & JFT A2 Japanese Language Courses",
  "Document Preparation & Verification",
  "COE (Certificate of Eligibility) Guidance",
  "Student Visa Process",
  "Pre-Departure Support",
  "Post-Arrival Support",
];

export default function StudentVisaPage() {
  return (
    <main className="flex-1 min-h-screen bg-white">
      <Navbar />

      {/* Hero */}
      <section className="relative min-h-[70vh] flex items-end overflow-hidden bg-[#1a1a2e]">
        <div className="absolute inset-0">
          <Image
            src="/visa/2150455559.jpg"
            alt="Japan student visa documents and travel preparation"
            fill
            priority
            sizes="100vw"
            className="object-cover object-center"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#1a1a2e] via-[#1a1a2e]/70 to-[#1a1a2e]/35" />
        </div>

        <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-16 pt-36">
          <motion.span
            custom={0}
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            className="inline-block px-4 py-1.5 bg-[#E60023] text-white text-xs font-bold tracking-[0.2em] uppercase mb-6"
          >
            Student Visa
          </motion.span>

          <motion.h1
            custom={1}
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            className="max-w-4xl text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-extrabold text-white leading-[1.15] tracking-tight mb-5"
          >
            Why Achieve Japan is the Right Choice for Your Student Visa Journey
          </motion.h1>

          <motion.p
            custom={2}
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            className="max-w-3xl text-lg sm:text-xl text-white/85 leading-relaxed"
          >
            Study in Japan from Bangladesh with Complete Student Visa Support
          </motion.p>
        </div>
      </section>

      {/* Intro */}
      <section className="py-20 lg:py-28 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -24 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="space-y-6 text-gray-600 text-lg leading-relaxed"
            >
              <h2 className="text-3xl sm:text-4xl font-extrabold text-gray-900 leading-tight">
                Your complete path from Bangladesh to Japan
              </h2>
              <p>
                Japan offers excellent opportunities for international students who want to pursue
                higher education, develop professional skills, and create a successful future.
                However, choosing the right institution, preparing the required documents, and
                completing the Japan Student Visa process can be overwhelming without professional
                guidance.
              </p>
              <p>
                Achieve Japan is a Japanese Language Institute and Visa Processing Center that
                provides a complete one-stop solution for students who want to study in Japan. We
                support you throughout your entire journey, from Japanese language learning to
                university admission and student visa processing.
              </p>
              <p>
                Whether your goal is to study at a Japanese Language School or gain direct admission
                to a Japanese University, our experienced counselors provide personalized guidance
                based on your academic qualifications, career goals, and plans.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 24 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="relative"
            >
              <div className="relative aspect-[4/5] overflow-hidden">
                <Image
                  src="/education/happy-student-with-graduation-hat-diploma-grey.jpg"
                  alt="Student ready for study in Japan"
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                />
              </div>
              <div className="absolute -bottom-6 -left-4 sm:-left-8 max-w-xs bg-white p-6 shadow-xl border border-gray-100">
                <p className="text-[#E60023] text-sm font-bold uppercase tracking-widest mb-2">
                  One-stop support
                </p>
                <p className="text-gray-800 font-semibold leading-snug">
                  Language learning, admission, COE guidance, and full student visa processing.
                </p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="py-20 lg:py-28 bg-[#F5F5F7]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-start">
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.55 }}
              className="relative order-2 lg:order-1"
            >
              <div className="relative aspect-[5/4] overflow-hidden">
                <Image
                  src="/education/Keio_University.webp"
                  alt="Japanese university campus for international students"
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                />
              </div>
              <div className="mt-6 relative aspect-[16/9] overflow-hidden">
                <Image
                  src="/visa/791.jpg"
                  alt="Japan student visa application support"
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                />
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.55, delay: 0.1 }}
              className="order-1 lg:order-2"
            >
              <span className="inline-block px-3 py-1 bg-[#E60023]/10 text-[#E60023] text-xs font-bold tracking-widest uppercase mb-5">
                What we offer
              </span>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-gray-900 mb-4 leading-tight">
                Our Student Visa Services
              </h2>
              <p className="text-gray-600 text-lg leading-relaxed mb-8">
                We provide complete assistance with every step of your Japan student visa journey.
              </p>

              <ul className="space-y-3">
                {SERVICES.map((service, i) => (
                  <motion.li
                    key={service}
                    initial={{ opacity: 0, x: 16 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.04 }}
                    className="flex items-start gap-3 bg-white px-4 py-3.5 border border-gray-100"
                  >
                    <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center bg-[#E60023]/10 text-[#E60023]">
                      <svg className="h-3.5 w-3.5" fill="currentColor" viewBox="0 0 20 20" aria-hidden>
                        <path
                          fillRule="evenodd"
                          d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                          clipRule="evenodd"
                        />
                      </svg>
                    </span>
                    <span className="text-gray-800 font-medium">{service}</span>
                  </motion.li>
                ))}
              </ul>
            </motion.div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="relative py-20 overflow-hidden">
        <div className="absolute inset-0">
          <Image
            src="/heroes/hero-university.png"
            alt="Study in Japan with Achieve Japan"
            fill
            sizes="100vw"
            className="object-cover"
          />
          <div className="absolute inset-0 bg-[#E60023]/90" />
        </div>
        <div className="relative z-10 max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-white">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl sm:text-4xl md:text-5xl font-extrabold mb-5"
          >
            Ready to start your student visa journey?
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-white/85 text-lg mb-10"
          >
            Talk to our counselors about language school admission, university pathways, and Japan
            student visa processing from Bangladesh.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.15 }}
            className="flex flex-col sm:flex-row gap-4 justify-center"
          >
            <Link
              href="/#contact"
              className="inline-block px-8 py-4 bg-white text-[#E60023] font-bold uppercase tracking-widest hover:bg-gray-100 transition-colors"
            >
              Get Free Consultation
            </Link>
            <Link
              href="/study-in-japan"
              className="inline-block px-8 py-4 border-2 border-white text-white font-bold uppercase tracking-widest hover:bg-white/10 transition-colors"
            >
              Why Study in Japan
            </Link>
          </motion.div>
        </div>
      </section>

      <Footer />
      <WhatsAppButton />
    </main>
  );
}
