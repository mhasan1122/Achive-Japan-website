"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";
import { WHATSAPP_URL } from "@/lib/contact";

const FACEBOOK_POST =
  "https://www.facebook.com/story.php?story_fbid=1072113072386309&id=100087628793424";
const CAREER_EMAIL = "careeraj17@gmail.com";
const PHONE_DISPLAY = "01901-850570";
const PHONE_TEL = "+8801901850570";
const WHATSAPP_DISPLAY = "01581-401878";

const fadeUp = {
  hidden: { opacity: 0, y: 28 },
  show: { opacity: 1, y: 0, transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] as const } },
};

const stagger = {
  hidden: {},
  show: { transition: { staggerChildren: 0.08 } },
};

const QUALIFICATIONS = [
  "JLPT N3 উত্তীর্ণ — ন্যূনতম N4 / JFT A2 Pass",
  "Japanese Language Teaching-এর পূর্ব অভিজ্ঞতা",
  "Aviation অথবা Construction Skill Test Pass",
  "সংশ্লিষ্ট Skill Test-এর জন্য শিক্ষার্থীদের Training দেওয়ার সক্ষমতা",
  "Professional, Responsible & Punctual",
  "সপ্তাহে ৬ দিন নিয়মিত ক্লাস নেওয়ার মানসিকতা",
];

const RESPONSIBILITIES = [
  "Japanese Language Class পরিচালনা",
  "Aviation / Construction Skill Test Training",
  "শিক্ষার্থীদের Progress Evaluation",
  "পরীক্ষার প্রস্তুতি ও প্রয়োজনীয় Guidance",
  "প্রতিষ্ঠানের Academic Policy অনুসরণ",
];

const WHY_US = [
  "Professional & Friendly Working Environment",
  "Experienced Academic Team-এর সঙ্গে কাজের সুযোগ",
  "Japanese Language & SSW Training Sector-এ Career Growth",
  "Long-term Career Opportunity",
];

export default function CareerContent() {
  return (
    <main className="flex-1 min-h-screen bg-white">
      <Navbar />

      {/* Hero */}
      <section className="relative overflow-hidden bg-[#1a1a2e] pt-32 pb-20 lg:pt-40 lg:pb-28">
        <div className="absolute inset-0 z-0">
          <Image
            src="/hiring/japanese-teacher-hiring.jpeg"
            alt=""
            fill
            className="object-cover object-top opacity-25"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#1a1a2e]/80 via-[#1a1a2e]/90 to-[#1a1a2e]" />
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
              className="mb-6 inline-block bg-primary px-5 py-2 text-sm font-black uppercase tracking-[0.2em] text-white"
            >
              We Are Hiring!
            </motion.span>
            <motion.h1
              variants={fadeUp}
              className="mb-6 font-['Oswald',sans-serif] text-4xl font-black uppercase leading-[1.05] tracking-tight text-white sm:text-5xl lg:text-6xl"
            >
              Japanese Language &amp; Skill Test Instructor
            </motion.h1>
            <motion.p
              variants={fadeUp}
              className="mb-4 text-xl font-semibold text-white/95 sm:text-2xl"
            >
              Achieve Japan-এ যোগ দিন আমাদের Academic Team-এ!
            </motion.p>
            <motion.p
              variants={fadeUp}
              className="mx-auto mb-10 max-w-2xl text-base leading-relaxed text-white/75 sm:text-lg"
            >
              আপনি কি Japanese Language শেখাতে আগ্রহী? আপনার কি Aviation অথবা Construction
              Skill Test-এর অভিজ্ঞতা আছে? তাহলে এই সুযোগটি আপনার জন্য!
            </motion.p>
            <motion.div
              variants={fadeUp}
              className="flex flex-wrap items-center justify-center gap-3"
            >
              <a
                href={`mailto:${CAREER_EMAIL}?subject=Application%20—%20Japanese%20Language%20%26%20Skill%20Test%20Instructor`}
                className="bg-primary px-7 py-3.5 text-sm font-bold uppercase tracking-wider text-white transition hover:bg-primary-dark"
              >
                Apply Now — Email CV
              </a>
              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="border border-white/30 bg-white/10 px-7 py-3.5 text-sm font-bold uppercase tracking-wider text-white transition hover:bg-white/20"
              >
                WhatsApp CV
              </a>
              <a
                href={FACEBOOK_POST}
                target="_blank"
                rel="noopener noreferrer"
                className="px-4 py-3.5 text-sm font-semibold text-white/70 underline-offset-4 transition hover:text-white hover:underline"
              >
                View on Facebook
              </a>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Poster + Position */}
      <section className="border-b border-gray-100 bg-white py-16 lg:py-20">
        <div className="mx-auto grid max-w-7xl items-start gap-12 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
          <motion.a
            href={FACEBOOK_POST}
            target="_blank"
            rel="noopener noreferrer"
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="group relative block overflow-hidden border border-gray-100 bg-gray-50"
          >
            <Image
              src="/hiring/japanese-teacher-hiring.jpeg"
              alt="Achieve Japan Japanese Language Teacher recruitment poster"
              width={1200}
              height={1500}
              className="h-auto w-full object-contain transition duration-500 group-hover:scale-[1.01]"
              priority
            />
          </motion.a>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="flex flex-col justify-center lg:pt-4"
          >
            <p className="mb-2 text-sm font-bold uppercase tracking-[0.2em] text-primary">
              Position
            </p>
            <h2 className="mb-6 font-['Oswald',sans-serif] text-3xl font-bold uppercase tracking-tight text-secondary sm:text-4xl">
              Japanese Language &amp; Skill Test Instructor
            </h2>
            <p className="mb-2 text-lg text-gray-700">
              <span className="font-semibold text-secondary">Salary:</span> Negotiable /
              Experience অনুযায়ী
            </p>
            <p className="mb-8 leading-relaxed text-gray-600">
              Achieve Japan is expanding its academic team and seeking a skilled, responsible,
              and experienced instructor for Japanese language and skill-test training.
            </p>
            <div className="space-y-3 border-l-4 border-primary bg-gray-50 py-4 pl-5 pr-4 text-sm text-gray-700">
              <p>
                <span className="font-semibold text-secondary">Location:</span> House 11 (2nd
                Floor), Block-B, Main Road, Banasree, Rampura, Dhaka
              </p>
              <p>
                <span className="font-semibold text-secondary">Email:</span>{" "}
                <a
                  href={`mailto:${CAREER_EMAIL}`}
                  className="text-primary hover:underline"
                >
                  {CAREER_EMAIL}
                </a>
              </p>
              <p>
                <span className="font-semibold text-secondary">Phone:</span>{" "}
                <a href={`tel:${PHONE_TEL}`} className="hover:text-primary">
                  {PHONE_DISPLAY}
                </a>
              </p>
              <p>
                <span className="font-semibold text-secondary">WhatsApp:</span>{" "}
                <a
                  href={WHATSAPP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-primary"
                >
                  {WHATSAPP_DISPLAY}
                </a>
              </p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Qualifications */}
      <section className="bg-[#f8f8fa] py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <motion.div
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: "-60px" }}
            variants={stagger}
          >
            <motion.h2
              variants={fadeUp}
              className="mb-3 font-['Oswald',sans-serif] text-3xl font-bold uppercase tracking-tight text-secondary sm:text-4xl"
            >
              আমরা কাকে খুঁজছি?
            </motion.h2>
            <motion.p variants={fadeUp} className="mb-10 max-w-2xl text-gray-600">
              Who we are looking for
            </motion.p>
            <ul className="grid gap-4 sm:grid-cols-2">
              {QUALIFICATIONS.map((item) => (
                <motion.li
                  key={item}
                  variants={fadeUp}
                  className="flex gap-3 border-b border-gray-200/80 bg-white px-5 py-4 text-gray-800"
                >
                  <span className="mt-0.5 shrink-0 font-bold text-primary" aria-hidden>
                    ✔
                  </span>
                  <span>{item}</span>
                </motion.li>
              ))}
            </ul>
          </motion.div>
        </div>
      </section>

      {/* Responsibilities + Why */}
      <section className="py-16 lg:py-20">
        <div className="mx-auto grid max-w-7xl gap-14 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
          <motion.div
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: "-60px" }}
            variants={stagger}
          >
            <motion.h2
              variants={fadeUp}
              className="mb-8 font-['Oswald',sans-serif] text-3xl font-bold uppercase tracking-tight text-secondary"
            >
              আপনার দায়িত্ব
            </motion.h2>
            <ul className="space-y-4">
              {RESPONSIBILITIES.map((item, i) => (
                <motion.li
                  key={item}
                  variants={fadeUp}
                  className="flex gap-4 text-gray-800"
                >
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center bg-primary text-sm font-bold text-white">
                    {i + 1}
                  </span>
                  <span className="pt-1">{item}</span>
                </motion.li>
              ))}
            </ul>
          </motion.div>

          <motion.div
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: "-60px" }}
            variants={stagger}
          >
            <motion.h2
              variants={fadeUp}
              className="mb-8 font-['Oswald',sans-serif] text-3xl font-bold uppercase tracking-tight text-secondary"
            >
              কেন Achieve Japan?
            </motion.h2>
            <ul className="space-y-4">
              {WHY_US.map((item) => (
                <motion.li
                  key={item}
                  variants={fadeUp}
                  className="border-l-4 border-primary bg-gray-50 px-5 py-4 text-gray-800"
                >
                  {item}
                </motion.li>
              ))}
            </ul>
          </motion.div>
        </div>
      </section>

      {/* Apply CTA */}
      <section className="bg-secondary py-16 lg:py-20">
        <div className="mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="mb-4 font-['Oswald',sans-serif] text-3xl font-bold uppercase tracking-tight text-white sm:text-4xl">
              Apply Now!
            </h2>
            <p className="mb-2 text-lg text-white/85">
              আপনার CV WhatsApp অথবা Email-এ পাঠান।
            </p>
            <p className="mb-8 text-white/60">
              If you have the skills, we have the opportunity. Apply today!
            </p>
            <div className="mb-10 flex flex-wrap items-center justify-center gap-3">
              <a
                href={`mailto:${CAREER_EMAIL}?subject=Application%20—%20Japanese%20Language%20%26%20Skill%20Test%20Instructor`}
                className="bg-primary px-8 py-4 text-sm font-bold uppercase tracking-wider text-white transition hover:bg-primary-dark"
              >
                {CAREER_EMAIL}
              </a>
              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="border border-white/25 bg-white/10 px-8 py-4 text-sm font-bold uppercase tracking-wider text-white transition hover:bg-white/20"
              >
                WhatsApp {WHATSAPP_DISPLAY}
              </a>
              <a
                href={`tel:${PHONE_TEL}`}
                className="border border-white/25 px-8 py-4 text-sm font-bold uppercase tracking-wider text-white transition hover:bg-white/10"
              >
                Call {PHONE_DISPLAY}
              </a>
            </div>
            <p className="text-sm leading-relaxed text-white/55">
              Achieve Japan · House 11 (2nd Floor), Block-B, Main Road, Banasree, Rampura,
              Dhaka
            </p>
            <p className="mt-4 text-base font-medium text-white/80">
              Learn Japanese. Build Your Future. Go Global.
            </p>
            <p className="mt-8">
              <Link
                href="/"
                className="text-sm font-semibold uppercase tracking-wider text-white/50 transition hover:text-white"
              >
                ← Back to Home
              </Link>
            </p>
          </motion.div>
        </div>
      </section>

      <Footer />
      <WhatsAppButton />
    </main>
  );
}
