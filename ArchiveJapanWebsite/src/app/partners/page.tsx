"use client";

import { motion } from "framer-motion";
import NextImage from "next/image";
import { useState } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";
import CTABanner from "@/components/CTABanner";
import DhakaOverviewVideo from "@/components/DhakaOverviewVideo";

const fadeUp = {
  hidden: { opacity: 0, y: 32 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] as const } },
};

const stagger = {
  hidden: {},
  show: { transition: { staggerChildren: 0.1 } },
};

const FOCUS_AREAS = [
  { title: "Attitude & Discipline", icon: "🤝", desc: "Instilling professional manners and respect for rules." },
  { title: "Communication Skills", icon: "🗣️", desc: "Practical Japanese language training for daily and workplace use." },
  { title: "Commitment & Responsibility", icon: "💎", desc: "Selecting candidates with a long-term mindset." },
  { title: "Cultural Adaptability", icon: "🎌", desc: "Preparing students for the Japanese lifestyle and values." },
  { title: "Clear Career Goals", icon: "🎯", desc: "Matching candidates with the right educational and work paths." },
  { title: "Medical & Mental Readiness", icon: "🏥", desc: "Ensuring candidates are physically and mentally fit for life in Japan." },
];

const RECRUITER_BENEFITS = [
  "Motivated and pre-screened candidate pool",
  "Workplace discipline and manners training",
  "Faster cultural adjustment after arrival",
  "Professional interview and communication coaching",
  "Organized documentation and visa support",
  "Post-arrival problem solving through our Tokyo office",
  "Honest candidate evaluation before recommendation",
  "Long-term commitment-focused selection",
];

const PROCESS_STEPS = [
  "Candidate counseling & evaluation",
  "Eligibility & document verification",
  "Medical fitness evaluation",
  "Japanese language education",
  "Interview & communication training",
  "Cultural orientation",
  "Recruiter matching & placement",
  "Visa processing support",
  "Pre-departure guidance",
  "Post-arrival follow-up support",
];

export default function RecruitersPage() {
  const [activeImage, setActiveImage] = useState(0);
  const recruiterImages = ["/kawaii/APR01881.webp", "/kawaii/IMG_0075.webp", "/kawaii/IMG_0124.webp"];

  return (
    <main className="flex-1 min-h-screen bg-white">
      <Navbar />

      {/* Hero Section */}
      <section className="relative pt-32 pb-24 lg:pt-48 lg:pb-36 overflow-hidden bg-[#1a1a2e]">
        <div className="absolute inset-0 z-0">
          <NextImage
            src="/kawaii/IMG_7619-HDR.webp"
            alt="Achieve Japan For Recruiters"
            fill
            className="object-cover opacity-40"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-[#1a1a2e]/80 to-[#1a1a2e]" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-12 text-center">
          <motion.span
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-block px-6 py-2 rounded-full bg-primary text-white text-sm font-black tracking-[0.2em] uppercase mb-8"
          >
            For Recruiters
          </motion.span>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-5xl md:text-7xl lg:text-8xl font-black text-white tracking-tighter leading-[0.9] mb-8"
          >
            Quality <span className="text-primary">Candidates</span> from Bangladesh
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-xl md:text-2xl text-white/90 max-w-3xl mx-auto leading-relaxed font-medium"
          >
            Achieve Japan connects Japanese recruiters with well-prepared, disciplined, and motivated candidates from Bangladesh — trained for long-term success in Japan.
          </motion.p>
        </div>
      </section>

      {/* Mission & Experience */}
      <section className="py-24 bg-white relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="text-4xl font-extrabold text-gray-900 mb-8 leading-tight">
                Why Recruiters <span className="text-primary italic">Trust Us</span>
              </h2>
              <div className="space-y-6 text-lg text-gray-600 leading-relaxed">
                <p>
                  As a sister concern of <strong>Kawaii Group</strong>, Achieve Japan leverages <strong>37 years of experience</strong> in the Japanese HR market. We understand that recruiters need candidates who are disciplined, responsible, and serious about their goals.
                </p>
                <p>
                  Our goal is not only to send candidates abroad but also to prepare them for long-term success in education, work, and daily life in Japan. We follow Japanese laws and professional standards in all our operations.
                </p>
                <p>
                  We carefully evaluate every candidate before recommendation, focusing on attitude, communication, commitment, cultural adaptability, and medical readiness — the qualities that matter most to Japanese employers.
                </p>
                <div className="flex flex-wrap items-center gap-6 pt-4">
                  <div className="p-4 bg-accent rounded-xl border border-primary/10">
                    <div className="text-3xl font-black text-primary">37+</div>
                    <div className="text-xs font-bold text-gray-500 uppercase tracking-widest">Years Experience</div>
                  </div>
                  <div className="p-4 bg-accent rounded-xl border border-primary/10">
                    <div className="text-3xl font-black text-primary">2,600+</div>
                    <div className="text-xs font-bold text-gray-500 uppercase tracking-widest">Candidates Sent</div>
                  </div>
                  <div className="p-4 bg-accent rounded-xl border border-primary/10">
                    <div className="text-3xl font-black text-primary">Tokyo</div>
                    <div className="text-xs font-bold text-gray-500 uppercase tracking-widest">Local Office Support</div>
                  </div>
                </div>
              </div>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="relative"
            >
              <div className="relative rounded-3xl overflow-hidden shadow-2xl aspect-[4/3] group">
                <NextImage
                  src="/kawaii/IMG_0161.webp"
                  alt="Professional Training for Recruiters"
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-primary/20 mix-blend-multiply" />
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Focus Areas Grid */}
      <section className="py-24 bg-accent">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-black text-gray-900 mb-4">How We Prepare Candidates for You</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">We carefully evaluate and train every candidate before recommendation, focusing on the qualities that matter most to Japanese recruiters.</p>
          </div>
          <motion.div
            variants={stagger}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            className="grid md:grid-cols-2 lg:grid-cols-3 gap-8"
          >
            {FOCUS_AREAS.map((area, i) => (
              <motion.div
                key={i}
                variants={fadeUp}
                whileHover={{ y: -10 }}
                className="p-8 bg-white rounded-2xl shadow-xl border border-gray-100 hover:border-primary/20 transition-all duration-300"
              >
                <div className="text-4xl mb-6">{area.icon}</div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">{area.title}</h3>
                <p className="text-gray-600 leading-relaxed">{area.desc}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      <DhakaOverviewVideo />

      {/* Recruiter Benefits */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-black text-gray-900 mb-4">What Recruiters Can Expect</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">Tailored support designed for Japanese recruitment agencies and employers seeking reliable Bangladeshi talent.</p>
          </div>

          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="p-8 bg-accent rounded-3xl">
              <div className="text-6xl mb-6">💼</div>
              <h3 className="text-3xl font-black text-gray-900 mb-8">Partnership Benefits for Recruiters</h3>
              <div className="grid sm:grid-cols-2 gap-6">
                {RECRUITER_BENEFITS.map((benefit, i) => (
                  <div key={i} className="flex items-start gap-3">
                    <div className="w-5 h-5 rounded-full bg-primary/20 flex items-center justify-center text-primary text-[10px] shrink-0 mt-1">✓</div>
                    <span className="text-gray-700 font-medium">{benefit}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="relative">
              <div className="relative aspect-video rounded-3xl overflow-hidden shadow-2xl">
                <NextImage
                  src={recruiterImages[activeImage]}
                  alt="Recruiter partnership with Achieve Japan"
                  fill
                  className="object-cover"
                />
              </div>
              <div className="flex justify-center gap-2 mt-4">
                {recruiterImages.map((_, i) => (
                  <button
                    key={i}
                    type="button"
                    onClick={() => setActiveImage(i)}
                    className={`w-2.5 h-2.5 rounded-full transition-all ${
                      activeImage === i ? "bg-primary w-8" : "bg-gray-300 hover:bg-gray-400"
                    }`}
                    aria-label={`Show image ${i + 1}`}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Post Arrival Support */}
      <section className="py-24 bg-primary text-white overflow-hidden relative">
        <div className="absolute left-0 top-0 w-full h-full opacity-10 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] pointer-events-none" />
        <div className="max-w-7xl mx-auto px-6 lg:px-12 relative z-10 text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl lg:text-5xl font-black mb-8">One-Year Support After Arrival</h2>
            <p className="text-xl text-white/90 max-w-3xl mx-auto leading-relaxed mb-12">
              Our responsibility does not end at the airport. Our Tokyo office provides one-year support for students and workers to assist with adjustment, communication, or workplace issues — giving recruiters confidence in long-term placement success.
            </p>
            <div className="inline-flex items-center gap-4 p-6 bg-white/10 backdrop-blur-md rounded-2xl border border-white/20">
              <span className="text-4xl">🗼</span>
              <div className="text-left">
                <div className="font-black text-xl">Tokyo Office</div>
                <div className="text-sm text-white/70">Dedicated local staff for immediate assistance</div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Work Process */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-black text-gray-900 mb-4">Our Recruitment Process</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">A partnership built on transparency, quality preparation, and recruiter matching at every stage.</p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-5 gap-4">
            {PROCESS_STEPS.map((step, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.05 }}
                className="p-6 bg-accent rounded-xl text-center flex flex-col items-center gap-4 group hover:bg-primary hover:text-white transition-all duration-300"
              >
                <div className="w-10 h-10 rounded-full bg-primary text-white flex items-center justify-center font-black group-hover:bg-white group-hover:text-primary transition-colors">
                  {i + 1}
                </div>
                <span className="font-bold text-sm leading-tight">{step}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <CTABanner />
      <Footer />
      <WhatsAppButton />
    </main>
  );
}
