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

const COUNSELING_POINTS = [
  "Educational background",
  "Career goals",
  "Study preferences",
  "Plans",
  "Budget and expectations",
];

const LANGUAGE_OFFERS = [
  "JLPT N5 Course",
  "JFT A2 Course",
  "Reading, Writing, Listening & Speaking Practice",
  "Daily Conversation Training",
  "Experienced Japanese Language Instructors",
];

const LANGUAGE_BENEFITS = [
  "Communicate confidently in Japan",
  "Adapt quickly to Japanese society",
  "Perform better in your studies",
  "Increase opportunities for part-time jobs",
];

const LANGUAGE_SCHOOL_GOALS = [
  "Improve your Japanese language skills",
  "Prepare for university admission",
  "Build a career in Japan",
  "Experience Japanese culture",
];

const UNIVERSITY_SERVICES = [
  "University selection",
  "Admission consultation",
  "Application support",
  "Eligibility assessment",
];

const ELIGIBILITY_POINTS = [
  "Minimum age: 18 years",
  "HSC or equivalent qualification",
  "Valid academic documents",
  "Other supporting documents as required",
  "Criminal records (If any)",
];

const VISA_PROCESSING_SERVICES = [
  "Admission Application",
  "Document Verification",
  "COE Application Guidance",
  "Visa Documentation",
  "Student Visa Processing",
  "Application Follow-up",
];

const PRE_DEPARTURE_GUIDANCE = [
  "Japanese culture and etiquette",
  "Student life",
  "Daily living in Japan",
  "Important documents to carry",
  "Travel preparation",
  "First steps after arriving in Japan",
];

const POST_ARRIVAL_SUPPORT = [
  "Welcome and initial guidance after arrival",
  "Assistance with settling into your new environment",
  "Support in understanding daily life in Japan",
  "Guidance on important procedures and documentation",
  "Help with adapting to Japanese culture and lifestyle",
  "Ongoing consultation whenever you need advice or support",
];

export default function StudentVisaPage() {
  return (
    <main className="flex-1 min-h-screen bg-white">
      <Navbar />

      {/* Hero */}
      <section className="relative min-h-[70vh] flex items-end overflow-hidden bg-[#1a1a2e]">
        <div className="absolute inset-0">
          <Image
            src="/visaa.webp"
            alt="Consultant handing Japanese passport and Japan Visa document to a client"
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
                  src="/education/happy-student-with-graduation-hat-diploma-grey.webp"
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
                  src="/ChatGPT Image Sep 19, 2026 at 02_56_36 PM.webp"
                  alt="Students studying in Japan with Mount Fuji and cherry blossoms"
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

      {/* Step 1: Counseling */}
      <section className="py-20 lg:py-28 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -24 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <span className="inline-block px-3 py-1 bg-[#E60023] text-white text-xs font-bold tracking-widest uppercase mb-5">
                Step 1
              </span>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-gray-900 mb-5 leading-tight">
                Personalized Student Counseling
              </h2>
              <p className="text-gray-600 text-lg leading-relaxed mb-8">
                Every student has different goals, qualifications, and career ambitions. Our
                counseling process begins by understanding your profile, including:
              </p>

              <ul className="space-y-3 mb-8">
                {COUNSELING_POINTS.map((point, i) => (
                  <motion.li
                    key={point}
                    initial={{ opacity: 0, x: -12 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.05 }}
                    className="flex items-center gap-3 text-gray-800 font-medium"
                  >
                    <span className="flex h-2 w-2 shrink-0 bg-[#E60023]" />
                    {point}
                  </motion.li>
                ))}
              </ul>

              <p className="text-gray-700 text-lg leading-relaxed border-l-4 border-[#E60023] pl-5">
                Based on your qualifications, we recommend the most suitable study pathway, whether
                it&apos;s a Japanese Language School or a Japanese University.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 24 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="relative aspect-[4/3] overflow-hidden"
            >
              <Image
                src="/ChatGPT Image Sep 21, 2026 at 11_33_52 AM.webp"
                alt="Personalized student counseling at Achieve Japan"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Step 2: Learn Japanese */}
      <section className="py-20 lg:py-28 bg-[#F5F5F7]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -24 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="relative order-2 lg:order-1"
            >
              <div className="relative aspect-[4/3] overflow-hidden">
                <Image
                  src="/education/close-up-pupils-doing-japanese-calligraphy-called-shodo.webp"
                  alt="Learning Japanese language at Achieve Japan"
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                />
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 24 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="order-1 lg:order-2"
            >
              <span className="inline-block px-3 py-1 bg-[#E60023] text-white text-xs font-bold tracking-widest uppercase mb-5">
                Step 2
              </span>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-gray-900 mb-5 leading-tight">
                Learn Japanese Language Before Going to Japan
              </h2>
              <p className="text-gray-600 text-lg leading-relaxed mb-8">
                To study and live in Japan, one of the most important steps for students is learning
                Japanese language. At Achieve Japan, we offer:
              </p>

              <ul className="space-y-3 mb-10">
                {LANGUAGE_OFFERS.map((item, i) => (
                  <motion.li
                    key={item}
                    initial={{ opacity: 0, x: 12 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.05 }}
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
                    <span className="text-gray-800 font-medium">{item}</span>
                  </motion.li>
                ))}
              </ul>
            </motion.div>
          </div>

          {/* Why Learning Japanese Matters */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.55 }}
            className="mt-16 lg:mt-20 max-w-5xl mx-auto"
          >
            <div className="bg-white border border-gray-100 p-8 sm:p-10 lg:p-12">
              <h3 className="text-2xl sm:text-3xl font-extrabold text-gray-900 mb-6">
                Why Learning Japanese Matters
              </h3>
              <p className="text-gray-600 text-lg mb-8">
                Strong Japanese language skills help you:
              </p>

              <div className="grid sm:grid-cols-2 gap-4 mb-8">
                {LANGUAGE_BENEFITS.map((benefit) => (
                  <div
                    key={benefit}
                    className="flex items-start gap-3 bg-[#F5F5F7] px-4 py-4"
                  >
                    <span className="mt-1 flex h-2 w-2 shrink-0 bg-[#E60023]" />
                    <span className="text-gray-800 font-medium">{benefit}</span>
                  </div>
                ))}
              </div>

              <p className="text-gray-700 text-lg leading-relaxed">
                Students entering Japan on a Student Visa can apply for permission to work part-time
                while studying. If you have Japanese language skills, it significantly improves your
                chances of finding suitable part-time employment.
              </p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Step 3: Choose Institution */}
      <section className="py-20 lg:py-28 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.55 }}
            className="max-w-3xl mb-14"
          >
            <span className="inline-block px-3 py-1 bg-[#E60023] text-white text-xs font-bold tracking-widest uppercase mb-5">
              Step 3
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-gray-900 mb-5 leading-tight">
              Choose the Right Institution
            </h2>
            <p className="text-gray-600 text-lg leading-relaxed">
              Choosing the right institution is essential for your academic and professional success.
              Japan Student Visa has two sectors; these are as follows—
            </p>
          </motion.div>

          <div className="grid lg:grid-cols-2 gap-8 lg:gap-10">
            {/* Language School */}
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.55 }}
              className="border border-gray-100 overflow-hidden"
            >
              <div className="relative aspect-[16/10]">
                <Image
                  src="/education/close-up-person-doing-japanese-calligraphy-called-shodo.webp"
                  alt="Japanese Language School pathway"
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#1a1a2e]/80 to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 p-6">
                  <p className="text-white/70 text-xs font-bold tracking-widest uppercase mb-1">
                    Sector 1
                  </p>
                  <h3 className="text-2xl font-extrabold text-white">Japanese Language School</h3>
                </div>
              </div>
              <div className="p-6 sm:p-8">
                <p className="text-gray-600 mb-6">
                  A Japanese Language School is ideal if you want to:
                </p>
                <ul className="space-y-3">
                  {LANGUAGE_SCHOOL_GOALS.map((goal) => (
                    <li key={goal} className="flex items-start gap-3 text-gray-800 font-medium">
                      <span className="mt-1.5 flex h-2 w-2 shrink-0 bg-[#E60023]" />
                      {goal}
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>

            {/* University */}
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.55, delay: 0.1 }}
              className="border border-gray-100 overflow-hidden"
            >
              <div className="relative aspect-[16/10]">
                <Image
                  src="/education/2024_Yasuda_Auditorium_-_Tokyo_University.webp"
                  alt="Direct Japanese University admission"
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#1a1a2e]/80 to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 p-6">
                  <p className="text-white/70 text-xs font-bold tracking-widest uppercase mb-1">
                    Sector 2
                  </p>
                  <h3 className="text-2xl font-extrabold text-white">Direct University Admission</h3>
                </div>
              </div>
              <div className="p-6 sm:p-8">
                <p className="text-gray-600 mb-6">
                  If you&apos;re ready for higher education, we also provide direct admission support
                  to Japanese universities. Our services include:
                </p>
                <ul className="space-y-3">
                  {UNIVERSITY_SERVICES.map((service) => (
                    <li key={service} className="flex items-start gap-3 text-gray-800 font-medium">
                      <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center bg-[#E60023]/10 text-[#E60023]">
                        <svg className="h-3.5 w-3.5" fill="currentColor" viewBox="0 0 20 20" aria-hidden>
                          <path
                            fillRule="evenodd"
                            d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                            clipRule="evenodd"
                          />
                        </svg>
                      </span>
                      {service}
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.55 }}
            className="mt-10 lg:mt-12 bg-[#F5F5F7] p-8 sm:p-10 border-l-4 border-[#E60023]"
          >
            <p className="text-gray-700 text-lg leading-relaxed">
              Some of our partner universities offer admission opportunities for eligible students
              without Japanese language certificates or IELTS requirements. Our counselors help you
              understand the admission criteria and choose the institution that best matches your
              academic background and future goals.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Step 4: Eligibility & Documents */}
      <section className="py-20 lg:py-28 bg-[#F5F5F7]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -24 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <span className="inline-block px-3 py-1 bg-[#E60023] text-white text-xs font-bold tracking-widest uppercase mb-5">
                Step 4
              </span>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-gray-900 mb-5 leading-tight">
                Eligibility Check & Document Preparation
              </h2>
              <p className="text-gray-600 text-lg leading-relaxed mb-8">
                Before starting your application, we carefully evaluate your profile.
              </p>

              <h3 className="text-xl font-bold text-gray-900 mb-4">Basic Eligibility</h3>
              <ul className="space-y-3 mb-8">
                {ELIGIBILITY_POINTS.map((point, i) => (
                  <motion.li
                    key={point}
                    initial={{ opacity: 0, x: -12 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.05 }}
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
                    <span className="text-gray-800 font-medium">{point}</span>
                  </motion.li>
                ))}
              </ul>

              <p className="text-gray-700 text-lg leading-relaxed border-l-4 border-[#E60023] pl-5">
                Our experienced team ensures that every document is correctly prepared before
                submission, reducing the chances of delays or errors.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 24 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="relative aspect-[4/3] overflow-hidden"
            >
              <Image
                src="/education/unrecognizable-businesswoman-working-office-writing-business-plans-her-notebook.webp"
                alt="Eligibility check and document preparation for Japan student visa"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Step 5: Visa Processing */}
      <section className="py-20 lg:py-28 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -24 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="relative order-2 lg:order-1 aspect-[4/3] overflow-hidden"
            >
              <Image
                src="/sssss.webp"
                alt="Student with Japan passport ready for university in Japan"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 24 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="order-1 lg:order-2"
            >
              <span className="inline-block px-3 py-1 bg-[#E60023] text-white text-xs font-bold tracking-widest uppercase mb-5">
                Step 5
              </span>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-gray-900 mb-5 leading-tight">
                Japan Student Visa Processing
              </h2>
              <p className="text-gray-600 text-lg leading-relaxed mb-8">
                The Japan Student Visa process requires careful documentation and accurate
                information. Achieve Japan provides complete assistance with:
              </p>

              <ul className="space-y-3 mb-8">
                {VISA_PROCESSING_SERVICES.map((service, i) => (
                  <motion.li
                    key={service}
                    initial={{ opacity: 0, x: 12 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.05 }}
                    className="flex items-start gap-3 bg-[#F5F5F7] px-4 py-3.5"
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

              <p className="text-gray-700 text-lg leading-relaxed border-l-4 border-[#E60023] pl-5">
                From your first consultation to your final visa submission, our team supports you
                every step of the way.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Step 6: Pre-Departure Guidance */}
      <section className="py-20 lg:py-28 bg-[#F5F5F7]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -24 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <span className="inline-block px-3 py-1 bg-[#E60023] text-white text-xs font-bold tracking-widest uppercase mb-5">
                Step 6
              </span>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-gray-900 mb-5 leading-tight">
                Pre-Departure Guidance
              </h2>
              <p className="text-gray-600 text-lg leading-relaxed mb-8">
                Our support doesn&apos;t end after your visa is approved. Before you travel, we help
                you prepare for life in Japan by guiding you on:
              </p>

              <ul className="space-y-3 mb-8">
                {PRE_DEPARTURE_GUIDANCE.map((item, i) => (
                  <motion.li
                    key={item}
                    initial={{ opacity: 0, x: -12 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.05 }}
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
                    <span className="text-gray-800 font-medium">{item}</span>
                  </motion.li>
                ))}
              </ul>

              <p className="text-gray-700 text-lg leading-relaxed border-l-4 border-[#E60023] pl-5">
                This preparation helps students feel more confident and settle into their new
                environment smoothly.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 24 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="relative aspect-[4/3] overflow-hidden"
            >
              <Image
                src="/japan/tourist-looking-fuji-mountain-cherry-blossom-spring-fujinomiya-japan.webp"
                alt="Pre-departure guidance for life in Japan"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Step 7: Post-Arrival Support */}
      <section className="py-20 lg:py-28 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -24 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="relative order-2 lg:order-1 aspect-[4/3] overflow-hidden"
            >
              <Image
                src="/japan/yokohama-skyline-city.webp"
                alt="Post-arrival support for students in Japan"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 24 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="order-1 lg:order-2"
            >
              <span className="inline-block px-3 py-1 bg-[#E60023] text-white text-xs font-bold tracking-widest uppercase mb-5">
                Step 7
              </span>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-gray-900 mb-5 leading-tight">
                Post-Arrival Support in Japan
              </h2>
              <p className="text-gray-600 text-lg leading-relaxed mb-4">
                Our commitment doesn&apos;t end when you receive your student visa or arrive in
                Japan. We continue to support you after your arrival to help you settle into your new
                environment with confidence.
              </p>
              <p className="text-gray-600 text-lg leading-relaxed mb-8">
                Students can receive local guidance and assistance whenever needed, as we also have
                our office in Tokyo.
              </p>

              <h3 className="text-xl font-bold text-gray-900 mb-4">
                Our Post-Arrival Support Includes
              </h3>
              <ul className="space-y-3 mb-8">
                {POST_ARRIVAL_SUPPORT.map((item, i) => (
                  <motion.li
                    key={item}
                    initial={{ opacity: 0, x: 12 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.05 }}
                    className="flex items-start gap-3 bg-[#F5F5F7] px-4 py-3.5"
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
                    <span className="text-gray-800 font-medium">{item}</span>
                  </motion.li>
                ))}
              </ul>

              <p className="text-gray-700 text-lg leading-relaxed border-l-4 border-[#E60023] pl-5">
                At Achieve Japan, we believe that supporting students beyond the visa process is just
                as important as helping them get there. From your first consultation in Bangladesh to
                your new life in Japan, we&apos;re with you every step of the way.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Why Choose Achieve Japan */}
      <section className="relative overflow-hidden bg-[#0f0f14]">
        <div className="grid lg:grid-cols-12 min-h-[min(90vh,720px)]">
          <motion.div
            initial={{ opacity: 0, x: -28 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-20 lg:col-span-5 flex flex-col justify-center px-6 sm:px-10 lg:px-12 xl:px-16 py-16 lg:py-20 bg-[#0f0f14]"
          >
            <div className="absolute inset-y-0 right-0 w-1/2 pointer-events-none bg-gradient-to-l from-[#c4783a]/18 to-transparent hidden lg:block" />
            <div className="absolute top-0 left-0 w-1 h-full bg-gradient-to-b from-[#E60023] via-[#E60023]/60 to-transparent" />
            {/* Soft bridge into photo */}
            <div className="hidden lg:block absolute inset-y-0 -right-20 w-20 bg-gradient-to-r from-[#0f0f14]/80 via-[#d4a05a]/40 to-transparent pointer-events-none z-10" />

            <div className="relative z-10 max-w-md">
              <p className="text-[11px] sm:text-xs font-semibold tracking-[0.35em] uppercase text-[#E60023] mb-6">
                Why Choose Us
              </p>

              <h2 className="text-[2rem] sm:text-4xl xl:text-[2.75rem] font-extrabold text-white leading-[1.15] tracking-tight mb-8">
                Why Choose{" "}
                <span className="relative inline-block">
                  Achieve Japan
                  <span className="absolute -bottom-1 left-0 right-0 h-px bg-[#E60023]/70" />
                </span>
                ?
              </h2>

              <div className="space-y-5 text-[15px] sm:text-base text-white/70 leading-relaxed">
                <p>
                  Achieve Japan is committed to making your dream of studying in Japan a reality. As
                  a trusted Japanese Language Institute and Visa Processing Center, we provide
                  everything you need{" "}
                  <span className="text-white font-semibold">under one roof</span>.
                </p>
                <p>
                  We focus on understanding your dreams and providing the right guidance for your
                  future — from Japanese language learning and JLPT N5 &amp; JFT A2 preparation to
                  institution selection, admission support, and student visa processing.
                </p>
              </div>

              <div className="mt-10 pt-8 border-t border-white/10 grid grid-cols-2 gap-6">
                <div>
                  <p className="text-2xl font-extrabold text-white tracking-tight">One platform</p>
                  <p className="mt-1 text-xs tracking-wide uppercase text-white/45">
                    Language + Visa
                  </p>
                </div>
                <div>
                  <p className="text-2xl font-extrabold text-white tracking-tight">Tokyo office</p>
                  <p className="mt-1 text-xs tracking-wide uppercase text-white/45">
                    Local support
                  </p>
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 1.04 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-10 lg:col-span-7 min-h-[320px] sm:min-h-[420px] lg:min-h-full"
          >
            <Image
              src="/achieveapan.webp"
              alt="Achieve Japan institute reception — Study, Work, Smile"
              fill
              sizes="(max-width: 1024px) 100vw, 58vw"
              className="object-cover object-[center_40%]"
              priority={false}
            />
            {/* Soft golden edge — matches reception light */}
            <div className="hidden lg:block absolute inset-y-0 left-0 w-28 pointer-events-none bg-gradient-to-r from-[#0f0f14]/70 via-[#c4783a]/35 to-transparent" />
            <div className="hidden lg:block absolute inset-y-[20%] left-0 w-20 h-[60%] pointer-events-none blur-2xl bg-[#e8a85a]/30" />
          </motion.div>
        </div>
      </section>

      {/* Start Your Journey CTA */}
      <section className="relative py-20 overflow-hidden">
        <div className="absolute inset-0">
          <Image
            src="/heroes/hero-university.webp"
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
            Start Your Journey to Japan Today
          </motion.h2>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="space-y-4 text-white/90 text-lg mb-10"
          >
            <p>Your dream of studying in Japan starts with the right guidance.</p>
            <p>
              Whether you&apos;re planning to enroll in a Japanese Language School, apply to a
              Japanese University, or need reliable Japan Student Visa Processing support, Achieve
              Japan is here to help.
            </p>
            <p>
              Start your journey with Achieve Japan today and take the first step toward studying,
              growing, and building your future in Japan.
            </p>
          </motion.div>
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
