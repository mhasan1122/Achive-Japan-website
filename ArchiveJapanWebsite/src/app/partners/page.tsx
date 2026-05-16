"use client";

import { motion, AnimatePresence } from "framer-motion";
import NextImage from "next/image";
import Link from "next/link";
import { useState, useEffect } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";
import CTABanner from "@/components/CTABanner";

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

const INSTITUTION_BENEFITS = [
  {
    target: "Language Schools",
    icon: "🏫",
    benefits: [
      "Careful student screening",
      "Honest admission communication",
      "Pre-departure orientation",
      "Foundation training in Japan",
      "Continuous counseling support",
      "Mindset development",
    ]
  },
  {
    target: "Universities",
    icon: "🎓",
    benefits: [
      "Better communication confidence",
      "Strong academic motivation",
      "Respect for academic rules",
      "Better cultural adjustment",
      "Realistic life expectations",
      "Positive learning attitude",
    ]
  },
  {
    target: "Recruiters",
    icon: "💼",
    benefits: [
      "Motivated candidate pool",
      "Workplace discipline training",
      "Faster cultural adjustment",
      "Professional interview support",
      "Organized documentation",
      "Post-arrival problem solving",
    ]
  }
];

const PROCESS_STEPS = [
  "Candidate counseling & evaluation",
  "Eligibility & document verification",
  "Medical fitness evaluation",
  "Japanese language education",
  "Interview & communication training",
  "Cultural orientation",
  "School or recruiter matching",
  "Visa processing support",
  "Pre-departure guidance",
  "Post-arrival follow-up support",
];

export default function PartnersPage() {
  const [activeTab, setActiveTab] = useState(0);

  return (
    <main className="flex-1 min-h-screen bg-white">
      <Navbar />

      {/* Hero Section */}
      <section className="relative pt-32 pb-24 lg:pt-48 lg:pb-36 overflow-hidden bg-[#1a1a2e]">
        <div className="absolute inset-0 z-0">
          <NextImage
            src="/kawaii/IMG_7619-HDR.jpg"
            alt="Achieve Japan Partners"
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
            Trusted Partner for Japanese Institutions
          </motion.span>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-5xl md:text-7xl lg:text-8xl font-black text-white tracking-tighter leading-[0.9] mb-8"
          >
            Bridge to <span className="text-primary">Excellence</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-xl md:text-2xl text-white/90 max-w-3xl mx-auto leading-relaxed font-medium"
          >
            Achieve Japan connects Japanese language schools, universities, and recruiters with well-prepared, disciplined, and motivated candidates from Bangladesh.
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
                Why Japanese Institutions <span className="text-primary italic">Trust Us</span>
              </h2>
              <div className="space-y-6 text-lg text-gray-600 leading-relaxed">
                <p>
                  As a sister concern of <strong>Kawaii Group</strong>, Achieve Japan leverages <strong>37 years of experience</strong> in the Japanese HR market. We understand that Japanese institutions require candidates who are disciplined, responsible, and serious about their goals.
                </p>
                <p>
                  Our goal is not only to send candidates abroad but also to prepare them for long-term success in education, work, and daily life in Japan. We follow Japanese laws and professional standards in all our operations.
                </p>
                <div className="flex items-center gap-6 pt-4">
                  <div className="p-4 bg-accent rounded-xl border border-primary/10">
                    <div className="text-3xl font-black text-primary">37+</div>
                    <div className="text-xs font-bold text-gray-500 uppercase tracking-widest">Years Experience</div>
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
                  src="/kawaii/IMG_0161.JPG"
                  alt="Professional Training"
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
            <h2 className="text-4xl font-black text-gray-900 mb-4">Our Core Focus Areas</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">We carefully evaluate every candidate before recommendation, focusing on the qualities that matter most to Japanese partners.</p>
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

      {/* Native Teachers Highlight */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="bg-secondary rounded-[3rem] p-12 lg:p-20 relative overflow-hidden text-white">
            <div className="absolute right-0 top-0 w-1/2 h-full bg-primary/5 -skew-x-12 translate-x-1/4 pointer-events-none" />
            <div className="relative z-10 grid lg:grid-cols-2 gap-16 items-center">
              <div>
                <h2 className="text-4xl lg:text-5xl font-black mb-8 leading-tight">
                  Authentic <span className="text-primary italic">Native Japanese</span> Training
                </h2>
                <p className="text-xl text-white/80 mb-8 leading-relaxed">
                  We have <strong>3 native Japanese teachers</strong> who teach students language communication, culture, discipline, and behavioral expectations.
                </p>
                <ul className="space-y-4">
                  {[
                    "Real Japanese communication styles",
                    "Classroom and workplace manners",
                    "Cultural values and discipline",
                    "Confidence building before arrival"
                  ].map((item, i) => (
                    <li key={i} className="flex items-center gap-4">
                      <div className="w-6 h-6 rounded-full bg-primary flex items-center justify-center text-xs text-white">✓</div>
                      <span className="font-medium">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="relative aspect-square">
                <NextImage
                  src="/teachers/Kurata Sensei.png"
                  alt="Native Teacher"
                  fill
                  className="object-cover rounded-full border-8 border-white/10"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Target Audience Tabs */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-black text-gray-900 mb-4">Support for Our Partners</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">Tailored solutions for different types of Japanese institutions.</p>
          </div>

          <div className="flex flex-wrap justify-center gap-4 mb-12">
            {INSTITUTION_BENEFITS.map((item, i) => (
              <button
                key={i}
                onClick={() => setActiveTab(i)}
                className={`px-8 py-3 rounded-full font-bold transition-all duration-300 ${
                  activeTab === i
                    ? "bg-primary text-white shadow-lg shadow-primary/20 scale-105"
                    : "bg-gray-100 text-gray-500 hover:bg-gray-200"
                }`}
              >
                {item.target}
              </button>
            ))}
          </div>

          <div className="relative min-h-[400px]">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeTab}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                className="grid lg:grid-cols-2 gap-12 items-center"
              >
                <div className="p-8 bg-accent rounded-3xl">
                  <div className="text-6xl mb-6">{INSTITUTION_BENEFITS[activeTab].icon}</div>
                  <h3 className="text-3xl font-black text-gray-900 mb-8">What {INSTITUTION_BENEFITS[activeTab].target} Can Expect</h3>
                  <div className="grid sm:grid-cols-2 gap-6">
                    {INSTITUTION_BENEFITS[activeTab].benefits.map((benefit, i) => (
                      <div key={i} className="flex items-start gap-3">
                        <div className="w-5 h-5 rounded-full bg-primary/20 flex items-center justify-center text-primary text-[10px] shrink-0 mt-1">✓</div>
                        <span className="text-gray-700 font-medium">{benefit}</span>
                      </div>
                    ))}
                  </div>
                </div>
                <div className="relative aspect-video rounded-3xl overflow-hidden shadow-2xl">
                  <NextImage
                    src={activeTab === 0 ? "/kawaii/IMG_0075.JPG" : activeTab === 1 ? "/kawaii/IMG_0124.JPG" : "/kawaii/APR01881.JPG"}
                    alt={INSTITUTION_BENEFITS[activeTab].target}
                    fill
                    className="object-cover"
                  />
                </div>
              </motion.div>
            </AnimatePresence>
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
              Our responsibility does not end at the airport. Our Tokyo office provides one-year support for students and workers to assist with adjustment, communication, or workplace issues.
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
            <h2 className="text-4xl font-black text-gray-900 mb-4">Our Work Process</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">A partnership built on transparency and quality preparation.</p>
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
