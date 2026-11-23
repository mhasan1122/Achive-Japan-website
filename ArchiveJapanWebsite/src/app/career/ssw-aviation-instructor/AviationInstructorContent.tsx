"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";
import { WHATSAPP_URL } from "@/lib/contact";

const JOB_IMAGE =
  "/job/ssw-aviation-instructor-japan-recruitment-achieve-japan.webp";
const WHATSAPP_DISPLAY = "01581-401878";
const PHONE_DISPLAY = "01901-850570";
const PHONE_TEL = "+8801901850570";
const OFFICE_ADDRESS =
  "House 11 (2nd Floor), Block-B, Main Road, Banasree, Rampura, Dhaka";

const fadeUp = {
  hidden: { opacity: 0, y: 28 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] as const },
  },
};

const stagger = {
  hidden: {},
  show: { transition: { staggerChildren: 0.08 } },
};

const QUALIFICATIONS = [
  "Skill: SSW Aviation Skills Test Passed হতে হবে",
  "Language: JLPT N4 / N3 / N2 অথবা JFT-Basic উত্তীর্ণ (উচ্চতর লেভেল অগ্রাধিকার)",
  "সাবলীলভাবে কনসেপ্ট বোঝানোর উপস্থাপন দক্ষতা ও আন্তরিকতা",
  "অনলাইন/অফলাইন ক্লাসে নিয়মিত সময় দেওয়ার মানসিকতা",
];

const BENEFITS = [
  "আকর্ষণীয় বেতন/সম্মানী (আলোচনা সাপেক্ষে)",
  "প্রফেশনাল ও দীর্ঘমেয়াদী টিচিং পরিবেশ",
  "Limited seats — apply early",
];

export default function AviationInstructorContent() {
  return (
    <main className="flex min-h-screen flex-1 flex-col bg-white">
      <Navbar />

      <section className="relative overflow-hidden bg-[#1a1a2e] pt-32 pb-16 lg:pt-40 lg:pb-20">
        <div className="absolute inset-0 z-0">
          <Image
            src={JOB_IMAGE}
            alt=""
            fill
            className="object-cover object-center opacity-35"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#1a1a2e]/70 via-[#1a1a2e]/85 to-[#1a1a2e]" />
        </div>

        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <motion.div
            initial="hidden"
            animate="show"
            variants={stagger}
            className="mx-auto max-w-4xl text-center"
          >
            <motion.span
              variants={fadeUp}
              className="mb-6 inline-block bg-gray-500 px-5 py-2 text-sm font-black uppercase tracking-[0.2em] text-white"
            >
              Position Closed
            </motion.span>
            <motion.h1
              variants={fadeUp}
              className="mb-5 font-['Oswald',sans-serif] text-4xl font-black uppercase leading-[1.05] tracking-tight text-white sm:text-5xl lg:text-6xl"
            >
              SSW Aviation Instructor
            </motion.h1>
            <motion.p
              variants={fadeUp}
              className="mx-auto mb-8 max-w-2xl text-base leading-relaxed text-white/75 sm:text-lg"
            >
              এই পদে আবেদন গ্রহণ বন্ধ রয়েছে। অন্যান্য খোলা সুযোগ দেখতে Careers
              পেজে যান।
            </motion.p>
            <motion.div
              variants={fadeUp}
              className="flex flex-wrap items-center justify-center gap-3"
            >
              <Link
                href="/career"
                className="bg-primary px-7 py-3.5 text-sm font-bold uppercase tracking-wider text-white transition hover:bg-primary-dark"
              >
                All Careers
              </Link>
            </motion.div>
          </motion.div>
        </div>
      </section>

      <section className="border-b border-gray-100 bg-white py-14 lg:py-20">
        <div className="mx-auto grid max-w-7xl items-start gap-10 px-4 sm:px-6 lg:grid-cols-2 lg:gap-12 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="overflow-hidden border border-gray-100 bg-[#f8f8fa]"
          >
            <Image
              src={JOB_IMAGE}
              alt="Achieve Japan SSW Aviation Instructor recruitment"
              width={1200}
              height={675}
              className="h-auto w-full object-cover"
              priority
            />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.08 }}
          >
            <p className="mb-2 text-sm font-bold uppercase tracking-[0.2em] text-primary">
              Position
            </p>
            <h2 className="mb-4 font-['Oswald',sans-serif] text-3xl font-bold uppercase tracking-tight text-secondary sm:text-4xl">
              SSW Aviation Instructor
            </h2>
            <p className="mb-2 text-lg text-gray-700">
              <span className="font-semibold text-secondary">Salary:</span> Attractive /
              Negotiable
            </p>
            <p className="mb-8 leading-relaxed text-gray-600">
              Japanese Language &amp; Aviation Instructor for our SSW Aviation Course —
              online and offline classes.
            </p>
            <div className="space-y-3 border-l-4 border-primary bg-[#f8f8fa] py-4 pl-5 pr-4 text-sm text-gray-700">
              <p>
                <span className="font-semibold text-secondary">WhatsApp:</span>{" "}
                <a
                  href={WHATSAPP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-primary hover:underline"
                >
                  {WHATSAPP_DISPLAY}
                </a>
              </p>
              <p>
                <span className="font-semibold text-secondary">Direct Call:</span>{" "}
                <a href={`tel:${PHONE_TEL}`} className="hover:text-primary">
                  {PHONE_DISPLAY}
                </a>
              </p>
              <p>
                <span className="font-semibold text-secondary">Location:</span>{" "}
                {OFFICE_ADDRESS}
              </p>
            </div>
          </motion.div>
        </div>
      </section>

      <section className="bg-[#f8f8fa] py-14 lg:py-20">
        <div className="mx-auto grid max-w-7xl gap-12 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
          <div>
            <h2 className="mb-6 font-['Oswald',sans-serif] text-3xl font-bold uppercase tracking-tight text-secondary">
              Requirements
            </h2>
            <ul className="space-y-3">
              {QUALIFICATIONS.map((item) => (
                <li
                  key={item}
                  className="flex gap-3 border-b border-gray-200/80 bg-white px-5 py-4 text-gray-800"
                >
                  <span className="mt-0.5 shrink-0 font-bold text-primary">✔</span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h2 className="mb-6 font-['Oswald',sans-serif] text-3xl font-bold uppercase tracking-tight text-secondary">
              Benefits
            </h2>
            <ul className="space-y-3">
              {BENEFITS.map((item) => (
                <li
                  key={item}
                  className="border-l-4 border-primary bg-white px-5 py-4 text-gray-800"
                >
                  {item}
                </li>
              ))}
            </ul>
            <p className="mt-6 text-sm font-semibold text-primary">
              আসন সংখ্যা সীমিত! দেরি না করে আজই এপ্লাই করুন।
            </p>
          </div>
        </div>
      </section>

      <section className="bg-white py-14 lg:py-20">
        <div className="mx-auto max-w-3xl px-4 text-center sm:px-6 lg:px-8">
          <div className="border border-amber-200 bg-amber-50 px-6 py-8">
            <p className="font-['Oswald',sans-serif] text-2xl font-bold uppercase tracking-tight text-[#1a1a2e]">
              Applications Closed
            </p>
            <p className="mt-3 text-sm leading-relaxed text-amber-950">
              এই পদে বর্তমানে আবেদন নেওয়া হচ্ছে না। নতুন সুযোগের জন্য Careers পেজ
              চেক করুন।
            </p>
            <Link
              href="/career"
              className="mt-6 inline-block bg-primary px-7 py-3.5 text-sm font-bold uppercase tracking-wider text-white transition hover:bg-primary-dark"
            >
              Back to Careers
            </Link>
          </div>
        </div>
      </section>

      <Footer />
      <WhatsAppButton />
    </main>
  );
}
