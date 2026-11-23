"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";
import { WHATSAPP_URL, DHAKA_PHONE_DISPLAY } from "@/lib/contact";

const HERO_IMAGES = [
  "/gallary/gallery-5.webp",
  "/kawaii/IMG_0124.webp",
  "/kawaii/IMG_0075.webp",
];

const CLASS_PHOTOS = [
  {
    src: "/gallary/gallery-5.webp",
    alt: "Achieve Japan teacher with students in Dhaka classroom",
    caption: "ক্লাসরুমে শিক্ষক ও শিক্ষার্থী",
  },
  {
    src: "/gallary/gallery-1.webp",
    alt: "Achieve Japan student batch celebration",
    caption: "ব্যাচ সেলিব্রেশন",
  },
  {
    src: "/gallary/gallery-3.webp",
    alt: "Achieve Japan orientation session for Japan pathway",
    caption: "ওরিয়েন্টেশন সেশন",
  },
  {
    src: "/kawaii/IMG_0161.webp",
    alt: "Japanese language classroom practice at Achieve Japan",
    caption: "ভাষা অনুশীলন",
  },
  {
    src: "/kawaii/PXL_20240731_074231223.MP~2.webp",
    alt: "Achieve Japan campus learning environment",
    caption: "ক্যাম্পাস পরিবেশ",
  },
  {
    src: "/education/close-up-pupils-doing-japanese-calligraphy-called-shodo.webp",
    alt: "Students practicing Japanese writing",
    caption: "জাপানি লেখার অনুশীলন",
  },
];

const TEACHERS = [
  {
    name: "Kurata Sensei",
    role: "Senior Native Japanese Instructor",
    specialty: "JFT · SSW · Practical Communication",
    note: "প্রতিদিন JFT ও SSW ক্লাস পরিচালনা করেন। IRODORI সম্পন্ন করে অধিকাংশ শিক্ষার্থী প্রথম চেষ্টায় JFT পাস করতে সহায়তা পেয়েছেন।",
    image: "/teachers/Kurata Sensei.webp",
  },
  {
    name: "Saikat Sarkar",
    role: "Japanese Language Instructor",
    specialty: "JFT Score 246",
    note: "JFT-এ উচ্চ স্কোরধারী শিক্ষক। বাংলা–ইংরেজি–জাপানি সেতুবন্ধন করে শিক্ষার্থীদের যোগাযোগ দক্ষতা গড়ে তোলেন।",
    image: "/teachers/saikot sarkar.webp",
  },
  {
    name: "Mizanur Rahman Rubel",
    role: "Japanese Language Instructor · Career Mentor",
    specialty: "JFT Score 218 · JLPT N5 · SSW Agriculture",
    note: "JF Standard অনুযায়ী JFT A2 ও JLPT প্রস্তুতি, ভিসা গাইডেন্স এবং ব্যক্তিগত কাউন্সেলিং প্রদান করেন।",
    image: "/teachers/mizan.webp",
  },
];

const STORIES = [
  {
    name: "Mohammad Hasan",
    role: "Student Visa — Language School",
    location: "Osaka, Japan",
    text: "Achieve Japan-এর শিক্ষকদের মান অসাধারণ। মজার ও কার্যকর পদ্ধতিতে শিখিয়ে প্রথম চেষ্টাতেই JFT A2 পাস করিয়েছিলেন — এরপর স্টুডেন্ট ভিসাও সহজে হয়েছে।",
  },
  {
    name: "Rafiqul Islam",
    role: "SSW Worker — Agriculture",
    location: "Hokkaido, Japan",
    text: "শূন্য থেকে শুরু করে ৬ মাসে JLPT N4 পাস করে এখন জাপানে কাজ করছি। শিক্ষক ও স্টাফরা প্রতিটি ধাপে পাশে ছিলেন।",
  },
  {
    name: "Farhana Akter",
    role: "SSW Worker — Food Service",
    location: "Tokyo, Japan",
    text: "ভাষা প্রশিক্ষণ থেকে ভিসা পর্যন্ত সবকিছু হ্যান্ডেল করেছে Achieve Japan। আজ টোকিওতে কাজ করে পরিবারকে সাপোর্ট করতে পারছি।",
  },
];

const EXAM_PARTS = [
  {
    n: "০১",
    title: "Script and Vocabulary",
    bn: "অক্ষর ও শব্দভান্ডার",
    desc: "হিরাগানা, কাতাকানা, প্রয়োজনীয় কানজি, শব্দের অর্থ এবং দৈনন্দিন পরিস্থিতিতে শব্দ ব্যবহার।",
  },
  {
    n: "০২",
    title: "Conversation and Expression",
    bn: "কথোপকথন ও প্রকাশভঙ্গি",
    desc: "দৈনন্দিন কথোপকথন, উপযুক্ত বাক্য, ব্যাকরণ এবং পরিস্থিতি অনুযায়ী ভাষা ব্যবহার।",
  },
  {
    n: "০৩",
    title: "Listening Comprehension",
    bn: "শ্রবণ দক্ষতা",
    desc: "নির্দেশনা, কথোপকথন ও দৈনন্দিন পরিস্থিতি শুনে সঠিক অর্থ বোঝা।",
  },
  {
    n: "০৪",
    title: "Reading Comprehension",
    bn: "পাঠ দক্ষতা",
    desc: "ছোট বাক্য, নোটিশ, নির্দেশনা এবং দৈনন্দিন লিখিত তথ্য পড়ে বোঝা।",
  },
];

const SCORE_ROWS = [
  { score: "১০–১৪৪", level: "A1-এর নিচে", width: "28%", tone: "muted" as const },
  { score: "১৪৫–১৭৪", level: "A1", width: "48%", tone: "mid" as const },
  { score: "১৭৫–১৯৯", level: "A2.1", width: "68%", tone: "mid" as const },
  { score: "২০০–২৫০", level: "A2.2 (A2)", width: "100%", tone: "target" as const },
];

const PREP_STEPS = [
  "অক্ষর শিখুন — হিরাগানা ও কাতাকানা",
  "শব্দভান্ডার তৈরি করুন — খাবার, সময়, যাতায়াত, কেনাকাটা, কাজ",
  "মৌলিক ব্যাকরণ — বাক্য গঠন, প্রশ্ন, অনুরোধ",
  "শোনার অভ্যাস — ছোট কথোপকথন থেকে মূল তথ্য ধরা",
  "নিয়মিত মক টেস্ট — ভুল বিশ্লেষণ করে শেখা",
  "সময় ধরে অনুশীলন — পরীক্ষার পরিবেশের মতো",
];

const BOOKS = [
  {
    title: "IRODORI: Japanese for Life in Japan",
    desc: "দৈনন্দিন জীবনের জাপানি, কথোপকথন ও শোনার দক্ষতা।",
  },
  {
    title: "Minna no Nihongo",
    desc: "মৌলিক ব্যাকরণ, বাক্য গঠন ও শব্দভান্ডার।",
  },
  {
    title: "Japan Foundation অফিসিয়াল উপকরণ",
    desc: "পরীক্ষার ধরন বুঝতে ও অনুশীলন করতে।",
  },
  {
    title: "অফিসিয়াল নমুনা প্রশ্ন",
    desc: "প্রশ্নের ধরন, নির্দেশনা ও দুর্বল দিক শনাক্ত করতে।",
  },
];

const SSW_STEPS = [
  "কাজের ক্ষেত্র নির্বাচন",
  "দক্ষতা পরীক্ষার শর্ত যাচাই",
  "চাকরি খোঁজা ও নিয়োগ",
  "চাকরির চুক্তি ও কাগজপত্র",
  "COE ও ভিসা প্রক্রিয়া",
  "সর্বশেষ সরকারি শর্ত যাচাই",
];

const FAQS = [
  {
    q: "JFT-Basic কি SSW ভিসার জন্য গ্রহণযোগ্য?",
    a: "JFT-Basic অনেক SSW (i) আবেদনকারীর জন্য জাপানি ভাষার দক্ষতার প্রমাণ হিসেবে গ্রহণযোগ্য। তবে কোন কাজের ক্ষেত্রে কোন ভাষাগত যোগ্যতা প্রয়োজন, তা সংশ্লিষ্ট খাতের অফিসিয়াল শর্ত দেখে নিশ্চিত হতে হবে।",
  },
  {
    q: "JFT-Basic পরীক্ষা কোথায় বুকিং করব?",
    a: "পরীক্ষার বুকিং, তারিখ ও কেন্দ্রের প্রাপ্যতা দেখতে Prometric-এর অফিসিয়াল ওয়েবসাইটে যান। বুকিংয়ের সময় JFT-Basic-এর জন্য প্রদর্শিত নির্দেশনা অনুসরণ করুন।",
  },
  {
    q: "JFT-Basic প্রস্তুতির জন্য কোন বই সবচেয়ে ভালো?",
    a: "IRODORI দৈনন্দিন পরিস্থিতিতে ভাষা ব্যবহারের অনুশীলনের জন্য উপযোগী। Minna no Nihongo মৌলিক ব্যাকরণে সহায়ক। পাশাপাশি Japan Foundation-এর অফিসিয়াল প্রস্তুতিমূলক উপকরণ ব্যবহার করুন।",
  },
  {
    q: "JFT-Basic পাস করলেই কি জাপানে যেতে পারব?",
    a: "না। JFT-Basic পাস করা ভাষাগত যোগ্যতার একটি অংশ মাত্র। কাজের ক্ষেত্রভিত্তিক দক্ষতা পরীক্ষা, চাকরির চুক্তি, COE, ভিসা এবং অন্যান্য প্রযোজ্য শর্ত পূরণ করতে হয়।",
  },
  {
    q: "JFT-Basic প্রস্তুতি শুরু করার আগে কী জানা প্রয়োজন?",
    a: "প্রথমে হিরাগানা, কাতাকানা, মৌলিক শব্দভান্ডার ও ব্যাকরণ শিখুন। এরপর শোনা, পড়া এবং দৈনন্দিন কথোপকথনের অনুশীলন করুন। নিয়মিত অফিসিয়াল অনুশীলনী সমাধান করে নিজের অগ্রগতি যাচাই করুন।",
  },
  {
    q: "JFT vs JLPT N4 — কোনটা বেছে নেব?",
    a: "SSW (i)-এর জন্য প্রায়ই JFT-Basic (A2) গ্রহণযোগ্য। JLPT N4 অন্যান্য পথ ও পড়াশোনার জন্যও ব্যবহৃত হয়। নিজের টার্গেট ভিসা/খাতের অফিসিয়াল শর্ত দেখে সিদ্ধান্ত নিন — Achieve Japan দুটো পথেই গাইড করে।",
  },
];

const fadeUp = {
  hidden: { opacity: 0, y: 28 },
  visible: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.55, delay: i * 0.08, ease: "easeOut" as const },
  }),
};

function Hero() {
  const [idx, setIdx] = useState(0);

  useEffect(() => {
    const t = setInterval(() => setIdx((p) => (p + 1) % HERO_IMAGES.length), 5000);
    return () => clearInterval(t);
  }, []);

  return (
    <section className="relative min-h-[88vh] flex items-end overflow-hidden bg-[#1a1a2e]">
      <div className="absolute inset-0 z-0">
        <AnimatePresence mode="sync" initial={false}>
          <motion.div
            key={idx}
            initial={{ opacity: 0, scale: 1.06 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{
              opacity: { duration: 1.2, ease: "easeInOut" },
              scale: { duration: 5, ease: "linear" },
            }}
            className="absolute inset-0"
          >
            <Image
              src={HERO_IMAGES[idx]}
              alt="Achieve Japan JFT classroom in Dhaka"
              fill
              priority={idx === 0}
              className="object-cover"
              sizes="100vw"
            />
          </motion.div>
        </AnimatePresence>
        <div className="absolute inset-0 bg-gradient-to-t from-[#1a1a2e] via-[#1a1a2e]/55 to-[#1a1a2e]/25" />
      </div>

      <div className="relative z-10 w-full max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pb-16 pt-36">
        <motion.p
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          custom={0}
          className="text-white text-2xl sm:text-3xl md:text-4xl font-extrabold tracking-tight mb-4"
        >
          Achieve Japan
        </motion.p>
        <motion.h1
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          custom={1}
          className="text-3xl sm:text-4xl md:text-5xl lg:text-[3.25rem] font-extrabold text-white leading-[1.15] max-w-4xl mb-5"
        >
          JFT Course in Bangladesh: JFT-Basic প্রস্তুতি ও জাপানে কাজের গাইড
        </motion.h1>
        <motion.p
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          custom={2}
          className="text-base sm:text-lg text-white/85 max-w-2xl leading-relaxed mb-9"
        >
          ঢাকায় স্ট্রাকচার্ড JFT-Basic প্রস্তুতি, ক্লাসরুম অনুশীলন ও SSW পথের পরবর্তী ধাপ — এক জায়গায়।
        </motion.p>
        <motion.div
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          custom={3}
          className="flex flex-col sm:flex-row gap-3"
        >
          <a
            href="/#contact"
            className="inline-flex items-center justify-center px-7 py-3.5 bg-[#E60023] text-white text-sm font-bold hover:bg-[#c4001e] transition-colors"
          >
            ভর্তি আগ্রহ জানান
          </a>
          <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center px-7 py-3.5 border border-white/40 text-white text-sm font-bold hover:bg-white/10 transition-colors"
          >
            WhatsApp: {DHAKA_PHONE_DISPLAY}
          </a>
        </motion.div>
      </div>
    </section>
  );
}

function SectionHead({
  eyebrow,
  title,
  lead,
}: {
  eyebrow: string;
  title: string;
  lead?: string;
}) {
  return (
    <div className="max-w-3xl mb-10">
      <span className="inline-block text-[11px] font-bold tracking-[0.2em] uppercase text-[#E60023] mb-3">
        {eyebrow}
      </span>
      <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-[#1a1a2e] leading-tight">
        {title}
      </h2>
      {lead ? (
        <p className="mt-4 text-gray-600 leading-relaxed text-base sm:text-lg">{lead}</p>
      ) : null}
    </div>
  );
}

export default function JftCourseContent() {
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  return (
    <main className="flex-1 bg-white">
      <Navbar />
      <Hero />

      {/* Intro */}
      <section className="py-20 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <SectionHead
                eyebrow="JFT-Basic Preparation"
                title="বাংলাদেশে JFT কোর্স — SSW-এর ভাষাগত পথ"
              />
              <div className="space-y-4 text-gray-600 leading-relaxed">
                <p>
                  জাপানে Specified Skilled Worker (SSW) হিসেবে কাজ করতে চান? তাহলে জাপানি
                  ভাষার দক্ষতা প্রমাণের জন্য{" "}
                  <strong className="text-[#1a1a2e]">JFT-Basic পরীক্ষা</strong> আপনার
                  জন্য গুরুত্বপূর্ণ একটি পথ হতে পারে। বাংলাদেশে যারা প্রস্তুতি নিতে চান,
                  তাদের জন্য সঠিক পড়াশোনা, নিয়মিত অনুশীলন এবং পরীক্ষার নিয়ম সম্পর্কে
                  পরিষ্কার ধারণা থাকা জরুরি।
                </p>
                <p>
                  <strong className="text-[#1a1a2e]">Achieve Japan</strong>-এ জাপানি
                  ভাষা শেখা ও JFT-Basic প্রস্তুতির মাধ্যমে শিক্ষার্থীরা পরীক্ষার কাঠামো
                  বুঝতে, প্রয়োজনীয় ভাষাদক্ষতা গড়ে তুলতে এবং জাপানে কাজের প্রস্তুতি
                  নিতে সহায়তা পেতে পারেন।
                </p>
                <p>
                  এই গাইডে পরীক্ষার কাঠামো, স্কোরিং, ফি যাচাই, প্রস্তুতির বই ও পদ্ধতি
                  এবং পাস করার পর SSW-এর পরবর্তী ধাপ সম্পর্কে জানুন।
                </p>
              </div>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="relative aspect-[4/3] overflow-hidden"
            >
              <Image
                src="/gallary/gallery-3.webp"
                alt="Achieve Japan orientation for JFT and SSW candidates"
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
            </motion.div>
          </div>
        </div>
      </section>

      {/* What is JFT */}
      <section className="py-20 bg-[#F7F7F9]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHead
            eyebrow="Overview"
            title="JFT-Basic কী?"
            lead="JFT-Basic-এর পূর্ণরূপ Japan Foundation Test for Basic Japanese — দৈনন্দিন জীবন ও যোগাযোগে জাপানি ভাষা ব্যবহারের সক্ষমতা মূল্যায়ন করে।"
          />
          <p className="max-w-3xl text-gray-600 leading-relaxed mb-8">
            জাপানে SSW (i) কর্মসূচির আওতায় কাজ করতে ইচ্ছুক অনেক বিদেশি কর্মীর জন্য
            JFT-Basic একটি স্বীকৃত ভাষাগত যোগ্যতার প্রমাণ। তবে শুধু পাস করলেই চাকরি
            বা ভিসা নিশ্চিত হয় না — কাজের ক্ষেত্র, দক্ষতা পরীক্ষা, নিয়োগকর্তা এবং
            অভিবাসনসংক্রান্ত অন্যান্য শর্তও পূরণ করতে হয়।
          </p>
          <div className="flex flex-wrap gap-3 text-sm">
            <Link
              href="/ssw-program"
              className="px-4 py-2 bg-[#1a1a2e] text-white font-semibold hover:bg-[#E60023] transition-colors"
            >
              SSW Program দেখুন
            </Link>
            <Link
              href="/jlpt-preparation"
              className="px-4 py-2 border border-[#1a1a2e]/20 text-[#1a1a2e] font-semibold hover:border-[#E60023] hover:text-[#E60023] transition-colors"
            >
              JLPT Preparation
            </Link>
          </div>
        </div>
      </section>

      {/* Exam structure */}
      <section className="py-20 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHead
            eyebrow="Exam Structure"
            title="JFT-Basic পরীক্ষার কাঠামো"
            lead="কম্পিউটারভিত্তিক পরীক্ষা — সাধারণত চারটি প্রধান অংশের মাধ্যমে ব্যবহারিক দক্ষতা যাচাই করা হয়।"
          />
          <div className="grid sm:grid-cols-2 gap-px bg-gray-200 border border-gray-200">
            {EXAM_PARTS.map((part, i) => (
              <motion.div
                key={part.n}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.06 }}
                className="bg-white p-7 sm:p-8"
              >
                <span className="text-[#E60023] font-black text-sm tracking-widest">
                  {part.n}
                </span>
                <h3 className="mt-2 text-lg font-bold text-[#1a1a2e]">{part.title}</h3>
                <p className="text-sm font-medium text-gray-500 mt-0.5">{part.bn}</p>
                <p className="mt-3 text-gray-600 text-sm leading-relaxed">{part.desc}</p>
              </motion.div>
            ))}
          </div>
          <p className="mt-6 text-sm text-gray-500 leading-relaxed max-w-3xl">
            গুরুত্বপূর্ণ: বর্তমান কাঠামো, প্রশ্নসংখ্যা ও সময়ের সর্বশেষ তথ্যের জন্য{" "}
            <a
              href="https://www.jpf.go.jp/jft-basic/e/about/index.html"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#E60023] font-semibold underline underline-offset-2"
            >
              Japan Foundation অফিসিয়াল সাইট
            </a>{" "}
            দেখুন।
          </p>
        </div>
      </section>

      {/* Scoring */}
      <section className="relative py-20 overflow-hidden bg-[#1a1a2e] text-white">
        <div className="pointer-events-none absolute -top-24 right-0 h-72 w-72 rounded-full bg-[#E60023]/20 blur-3xl" />
        <div className="pointer-events-none absolute bottom-0 left-0 h-64 w-64 rounded-full bg-white/5 blur-3xl" />
        <div
          className="pointer-events-none absolute inset-0 opacity-[0.04]"
          style={{
            backgroundImage:
              "linear-gradient(rgba(255,255,255,.5) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.5) 1px, transparent 1px)",
            backgroundSize: "48px 48px",
          }}
        />

        <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-[1fr_1.15fr] gap-12 lg:gap-16 items-start">
            <div>
              <span className="inline-block text-[11px] font-bold tracking-[0.2em] uppercase text-[#E60023] mb-3">
                Scoring
              </span>
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold mb-4 leading-tight">
                JFT-Basic স্কোরিং পদ্ধতি
              </h2>
              <p className="text-white/70 leading-relaxed mb-8">
                স্কোর সাধারণত ১০ থেকে ২৫০-এর মধ্যে। SSW (i)-এর জন্য সাধারণত A2 স্তরের
                প্রমাণ প্রয়োজন হতে পারে — JFT-Basic-এ ২০০ বা তার বেশি স্কোর A2.2 (A2)
                স্তরের সঙ্গে সম্পর্কিত।
              </p>

              <div className="border border-[#E60023]/40 bg-gradient-to-br from-[#E60023]/25 to-transparent p-5 sm:p-6 mb-8">
                <p className="text-[11px] font-bold tracking-[0.18em] uppercase text-[#E60023] mb-2">
                  SSW Target
                </p>
                <p className="text-3xl sm:text-4xl font-black tracking-tight">
                  ২০০<span className="text-white/40 text-2xl font-bold">+</span>
                </p>
                <p className="mt-2 text-sm text-white/75 leading-relaxed">
                  A2.2 (A2) স্তর — আবেদনের আগে নিজের SSW পেশা ও কর্তৃপক্ষের সর্বশেষ
                  শর্ত যাচাই করুন।
                </p>
              </div>

              <div className="flex flex-wrap gap-3">
                <a
                  href="https://www.jpf.go.jp/jft-basic/e/about/index.html"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 border border-white/20 bg-white/5 px-4 py-2.5 text-sm font-semibold text-white/85 hover:border-[#E60023] hover:text-white transition-colors"
                >
                  Japan Foundation JFT-Basic
                  <span aria-hidden>↗</span>
                </a>
                <a
                  href="https://www.jpf.go.jp/jft-basic/e/faq/index.html"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 border border-white/20 bg-white/5 px-4 py-2.5 text-sm font-semibold text-white/85 hover:border-[#E60023] hover:text-white transition-colors"
                >
                  অফিসিয়াল FAQ
                  <span aria-hidden>↗</span>
                </a>
              </div>
            </div>

            <div className="border border-white/10 bg-white/[0.03] p-5 sm:p-7 backdrop-blur-sm">
              <div className="mb-6 flex items-end justify-between gap-4">
                <div>
                  <p className="text-[11px] font-bold tracking-[0.18em] uppercase text-white/40">
                    Score bands
                  </p>
                  <p className="mt-1 text-sm text-white/60">১০ → ২৫০ স্কেল</p>
                </div>
                <div className="hidden sm:flex items-center gap-4 text-[10px] uppercase tracking-wider text-white/40">
                  <span className="flex items-center gap-1.5">
                    <span className="h-2 w-2 bg-white/25" /> অন্যান্য
                  </span>
                  <span className="flex items-center gap-1.5">
                    <span className="h-2 w-2 bg-[#E60023]" /> টার্গেট
                  </span>
                </div>
              </div>

              <div className="space-y-4">
                {SCORE_ROWS.map((row, i) => {
                  const isTarget = row.tone === "target";
                  return (
                    <motion.div
                      key={row.score}
                      initial={{ opacity: 0, x: 20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: i * 0.08 }}
                      className={`relative p-4 sm:p-5 transition-colors ${
                        isTarget
                          ? "border border-[#E60023]/50 bg-[#E60023]/10"
                          : "border border-white/10 bg-white/[0.02] hover:border-white/20"
                      }`}
                    >
                      {isTarget ? (
                        <span className="absolute -top-2.5 right-4 bg-[#E60023] px-2.5 py-0.5 text-[10px] font-black uppercase tracking-wider text-white">
                          SSW Goal
                        </span>
                      ) : null}
                      <div className="flex flex-wrap items-baseline justify-between gap-2 mb-3">
                        <span
                          className={`text-xl sm:text-2xl font-black tracking-tight ${
                            isTarget ? "text-[#E60023]" : "text-white"
                          }`}
                        >
                          {row.score}
                        </span>
                        <span
                          className={`text-sm font-bold ${
                            isTarget ? "text-white" : "text-white/70"
                          }`}
                        >
                          {row.level}
                        </span>
                      </div>
                      <div className="h-2 overflow-hidden bg-white/10">
                        <motion.div
                          initial={{ width: 0 }}
                          whileInView={{ width: row.width }}
                          viewport={{ once: true }}
                          transition={{ duration: 0.8, delay: 0.15 + i * 0.08, ease: "easeOut" }}
                          className={`h-full ${
                            isTarget
                              ? "bg-gradient-to-r from-[#E60023] to-[#ff4d6d]"
                              : row.tone === "mid"
                                ? "bg-white/45"
                                : "bg-white/25"
                          }`}
                        />
                      </div>
                    </motion.div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Fees */}
      <section className="py-20 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHead
            eyebrow="Exam Fee"
            title="বাংলাদেশে JFT-Basic পরীক্ষার ফি কত?"
            lead="ফি দেশ, পরীক্ষাকেন্দ্র এবং বুকিংয়ের সময় প্রযোজ্য নিয়ম অনুযায়ী পরিবর্তিত হতে পারে। নির্দিষ্ট টাকা ধরে না নিয়ে অফিসিয়াল বুকিং পোর্টালে দেখানো বর্তমান মূল্য যাচাই করুন।"
          />
          <ul className="grid sm:grid-cols-2 gap-4 max-w-3xl mb-8">
            {[
              "পরীক্ষার মূল ফি",
              "প্রযোজ্য কর বা অতিরিক্ত চার্জ",
              "পেমেন্ট পদ্ধতি অনুযায়ী ব্যাংক বা কার্ডের চার্জ",
              "মুদ্রা রূপান্তরজনিত অতিরিক্ত খরচ (যদি প্রযোজ্য হয়)",
            ].map((item) => (
              <li
                key={item}
                className="flex gap-3 text-gray-700 text-sm sm:text-base leading-relaxed"
              >
                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#E60023]" />
                {item}
              </li>
            ))}
          </ul>
          <div className="flex flex-wrap gap-x-6 gap-y-2 text-sm font-semibold">
            <a
              href="https://www.jpf.go.jp/jft-basic/e/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#E60023] underline underline-offset-2"
            >
              Japan Foundation JFT-Basic
            </a>
            <a
              href="https://www.prometric-jp.com/en/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#E60023] underline underline-offset-2"
            >
              Prometric বুকিং
            </a>
          </div>
        </div>
      </section>

      {/* Prep + books */}
      <section className="py-20 bg-[#F7F7F9]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-14">
            <div>
              <SectionHead
                eyebrow="How to Start"
                title="JFT-Basic প্রস্তুতি কোথা থেকে শুরু করবেন?"
              />
              <ol className="space-y-4">
                {PREP_STEPS.map((step, i) => (
                  <li key={step} className="flex gap-4 items-start">
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center bg-[#E60023] text-white text-xs font-black">
                      {i + 1}
                    </span>
                    <span className="text-gray-700 pt-1 leading-relaxed">{step}</span>
                  </li>
                ))}
              </ol>
            </div>
            <div>
              <SectionHead eyebrow="Materials" title="JFT-Basic-এর জন্য কোন বই পড়বেন?" />
              <div className="space-y-5">
                {BOOKS.map((book) => (
                  <div key={book.title} className="border-l-2 border-[#E60023] pl-5">
                    <h3 className="font-bold text-[#1a1a2e]">{book.title}</h3>
                    <p className="mt-1 text-sm text-gray-600 leading-relaxed">
                      {book.desc}
                    </p>
                  </div>
                ))}
              </div>
              <p className="mt-8 text-sm text-gray-500 leading-relaxed">
                শুধু বই শেষ করাই যথেষ্ট নয় — শেখা শব্দ বাস্তবে প্রয়োগ, অডিও শোনা এবং
                নিয়মিত প্রশ্ন সমাধানও জরুরি।
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Timeline + SSW next */}
      <section className="py-20 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-14">
            <div>
              <SectionHead
                eyebrow="Study Plan"
                title="পাস করতে কত দিন অনুশীলন প্রয়োজন?"
                lead="সময় নির্ভর করে বর্তমান দক্ষতা, প্রতিদিন পড়ার সময় এবং ধারাবাহিকতার ওপর। সবার জন্য একই সময়সীমা নির্ধারণ করা যায় না।"
              />
              <p className="text-gray-600 leading-relaxed">
                শুরুতে দক্ষতা যাচাই করে বাস্তবসম্মত রুটিন তৈরি করুন। প্রতিদিন
                শব্দভান্ডার, ব্যাকরণ, শোনা ও পড়ার অনুশীলন করুন। সপ্তাহে অন্তত একবার
                অগ্রগতি যাচাই করুন। পরীক্ষার তারিখ নির্ধারণের আগে অফিসিয়াল প্রস্তুতিমূলক
                প্রশ্ন সমাধান করে নিজেকে মূল্যায়ন করুন।
              </p>
            </div>
            <div>
              <SectionHead
                eyebrow="After JFT"
                title="পাস করার পর SSW-এর পরবর্তী ধাপ"
              />
              <ol className="space-y-3">
                {SSW_STEPS.map((step, i) => (
                  <li
                    key={step}
                    className="flex gap-3 text-gray-700 leading-relaxed border-b border-gray-100 pb-3"
                  >
                    <span className="text-[#E60023] font-black text-sm shrink-0">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    {step}
                  </li>
                ))}
              </ol>
              <p className="mt-5 text-sm text-gray-500 leading-relaxed">
                শুধু ভাষা পরীক্ষায় পাস করলেই চাকরি, COE বা ভিসা নিশ্চিত হয় না।
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Classroom proof */}
      <section className="py-20 bg-[#F7F7F9]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHead
            eyebrow="Our Campus"
            title="Achieve Japan-এর ক্লাসের ছবি"
            lead="ঢাকার বনশ্রী ক্যাম্পাসে বাস্তব ক্লাসরুম, ওরিয়েন্টেশন ও শিক্ষার্থীদের মুহূর্ত — অনুমতি ও প্রতিষ্ঠানের গ্যালারি থেকে।"
          />
          <div className="grid grid-cols-2 md:grid-cols-3 gap-3 sm:gap-4">
            {CLASS_PHOTOS.map((photo, i) => (
              <motion.figure
                key={photo.src}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.05 }}
                className="relative aspect-[4/3] overflow-hidden group"
              >
                <Image
                  src={photo.src}
                  alt={photo.alt}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                  sizes="(max-width: 768px) 50vw, 33vw"
                />
                <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/70 to-transparent px-3 py-3 text-xs text-white font-medium">
                  {photo.caption}
                </figcaption>
              </motion.figure>
            ))}
          </div>
          <p className="mt-6 text-sm text-gray-500">
            আরও ছবি দেখতে{" "}
            <Link href="/gallery" className="text-[#E60023] font-semibold underline underline-offset-2">
              গ্যালারি
            </Link>{" "}
            ভিজিট করুন।
          </p>
        </div>
      </section>

      {/* Teachers proof */}
      <section className="py-20 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHead
            eyebrow="Instructors"
            title="শিক্ষকের পরিচয়"
            lead="নেটিভ ও সার্টিফাইড স্থানীয় শিক্ষক — যাদের নিজস্ব JFT স্কোর ও ক্লাসরুম অভিজ্ঞতা শিক্ষার্থীদের পাশে থাকে।"
          />
          <div className="space-y-10">
            {TEACHERS.map((t, i) => (
              <motion.div
                key={t.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className={`grid md:grid-cols-[200px_1fr] gap-6 md:gap-10 items-start ${
                  i < TEACHERS.length - 1 ? "pb-10 border-b border-gray-100" : ""
                }`}
              >
                <div className="relative aspect-[3/4] w-full max-w-[200px] overflow-hidden bg-gray-100">
                  <Image
                    src={t.image}
                    alt={`${t.name} — Achieve Japan Japanese instructor`}
                    fill
                    className="object-cover object-top"
                    sizes="200px"
                  />
                </div>
                <div>
                  <h3 className="text-xl font-extrabold text-[#1a1a2e]">{t.name}</h3>
                  <p className="text-sm text-gray-500 mt-1">{t.role}</p>
                  <p className="mt-3 inline-block text-xs font-bold tracking-wide uppercase text-[#E60023]">
                    {t.specialty}
                  </p>
                  <p className="mt-4 text-gray-600 leading-relaxed">{t.note}</p>
                </div>
              </motion.div>
            ))}
          </div>
          <p className="mt-8">
            <Link
              href="/about#teachers"
              className="text-sm font-bold text-[#E60023] underline underline-offset-2"
            >
              সম্পূর্ণ শিক্ষক প্রোফাইল দেখুন →
            </Link>
          </p>
        </div>
      </section>

      {/* Student stories */}
      <section className="py-20 bg-[#F7F7F9]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHead
            eyebrow="Student Voices"
            title="শিক্ষার্থীদের বাস্তব অভিজ্ঞতা"
            lead="প্রকাশের অনুমতিসহ আমাদের সাফল্যের গল্প থেকে — JFT/ভাষা প্রস্তুতি ও জাপান যাত্রার বাস্তব অভিজ্ঞতা।"
          />
          <div className="grid md:grid-cols-3 gap-8">
            {STORIES.map((s, i) => (
              <motion.blockquote
                key={s.name}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
                className="border-t-2 border-[#E60023] pt-6"
              >
                <p className="text-gray-700 leading-relaxed text-sm sm:text-base">
                  “{s.text}”
                </p>
                <footer className="mt-5">
                  <cite className="not-italic font-bold text-[#1a1a2e]">{s.name}</cite>
                  <p className="text-xs text-gray-500 mt-1">
                    {s.role} · {s.location}
                  </p>
                </footer>
              </motion.blockquote>
            ))}
          </div>
        </div>
      </section>

      {/* Achieve Japan CTA block */}
      <section className="py-20 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-10 items-center">
            <div className="relative aspect-[5/4] overflow-hidden">
              <Image
                src="/gallary/gallery-1.webp"
                alt="Achieve Japan students at Banasree campus"
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
            </div>
            <div>
              <SectionHead
                eyebrow="Enroll"
                title="Achieve Japan-এ JFT-Basic প্রস্তুতি"
                lead="সঠিক পাঠপরিকল্পনা, নিয়মিত অনুশীলন এবং দুর্বলতা চিহ্নিত করে শেখা — ক্লাসের সময়সূচি, মেয়াদ, শিক্ষক, ফি ও উপকরণ জানতে যোগাযোগ করুন।"
              />
              <address className="not-italic space-y-2 text-gray-700 text-sm sm:text-base leading-relaxed">
                <p className="font-extrabold text-[#1a1a2e] text-lg">Achieve Japan</p>
                <p>
                  House #11, 2nd Floor, Block B, Main Road, Banasree, Rampura, Dhaka
                </p>
                <p>
                  WhatsApp:{" "}
                  <a href={WHATSAPP_URL} className="text-[#E60023] font-semibold">
                    {DHAKA_PHONE_DISPLAY}
                  </a>
                </p>
                <p>
                  <a
                    href="https://achievejapanssw.com/"
                    className="text-[#E60023] font-semibold underline underline-offset-2"
                  >
                    achievejapanssw.com
                  </a>
                </p>
              </address>
              <div className="mt-8 flex flex-col sm:flex-row gap-3">
                <a
                  href="/#contact"
                  className="inline-flex items-center justify-center px-7 py-3.5 bg-[#E60023] text-white text-sm font-bold hover:bg-[#c4001e] transition-colors"
                >
                  কন্টাক্ট ফর্ম
                </a>
                <a
                  href={WHATSAPP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center px-7 py-3.5 bg-[#1a1a2e] text-white text-sm font-bold hover:bg-black transition-colors"
                >
                  WhatsApp এ মেসেজ
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-20 bg-[#F7F7F9]" id="faq">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHead eyebrow="FAQ" title="সচরাচর জিজ্ঞাসিত প্রশ্ন" />
          <div className="divide-y divide-gray-200 border-y border-gray-200">
            {FAQS.map((faq, i) => {
              const open = openFaq === i;
              return (
                <div key={faq.q}>
                  <button
                    type="button"
                    onClick={() => setOpenFaq(open ? null : i)}
                    className="w-full flex items-start justify-between gap-4 py-5 text-left"
                    aria-expanded={open}
                  >
                    <span className="font-bold text-[#1a1a2e] text-sm sm:text-base leading-snug">
                      {i + 1}. {faq.q}
                    </span>
                    <span
                      className={`shrink-0 text-[#E60023] text-xl leading-none transition-transform ${
                        open ? "rotate-45" : ""
                      }`}
                    >
                      +
                    </span>
                  </button>
                  <AnimatePresence initial={false}>
                    {open ? (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.25 }}
                        className="overflow-hidden"
                      >
                        <p className="pb-5 text-gray-600 text-sm sm:text-base leading-relaxed pr-8">
                          {faq.a}
                        </p>
                      </motion.div>
                    ) : null}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Closing */}
      <section className="py-20 bg-white">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-2xl sm:text-3xl font-extrabold text-[#1a1a2e] mb-5">
            উপসংহার
          </h2>
          <p className="text-gray-600 leading-relaxed mb-4">
            JFT-Basic প্রস্তুতিতে সঠিক উপকরণ, নিয়মিত অনুশীলন এবং অফিসিয়াল তথ্য যাচাই
            গুরুত্বপূর্ণ। SSW পরিকল্পনা থাকলে ভাষা পরীক্ষার পাশাপাশি খাতভিত্তিক দক্ষতা
            পরীক্ষা ও অন্যান্য শর্তও আগে থেকে জেনে নিন।
          </p>
          <p className="text-gray-600 leading-relaxed mb-10">
            বিস্তারিত জানতে Achieve Japan-এর সঙ্গে যোগাযোগ করুন এবং নিজের দক্ষতা
            অনুযায়ী বাস্তবসম্মত পড়ার পরিকল্পনা তৈরি করুন।
          </p>
          <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center px-8 py-4 bg-[#E60023] text-white text-sm font-bold hover:bg-[#c4001e] transition-colors"
          >
            এখনই পরামর্শ নিন
          </a>
        </div>
      </section>

      <Footer />
      <WhatsAppButton />
    </main>
  );
}
