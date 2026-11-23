"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";

const NIHO_APP_SITE = "https://ni-ho.com";
const NIHO_POSTER = "/event/niho_poster_full_exact_qr.webp";
const NIHO_VIDEO = "/video_niho/niho-web-app-registration.mp4";

const NIHO_APP_FEATURES = [
  {
    title: "ডিজিটাল লার্নিং ও গাইডেন্স",
    desc: "জাপানি ভাষা শিক্ষা এবং পরীক্ষার প্রস্তুতি সহজ করা।",
  },
  {
    title: "সঠিক তথ্যের নিশ্চয়তা",
    desc: "SSW ভিসা এবং উচ্চশিক্ষার সঠিক নিয়মাবলী ও তথ্য প্রদান।",
  },
  {
    title: "জব প্লেসমেন্ট সহায়তা",
    desc: "শিক্ষা, ভাষা দক্ষতা এবং সরাসরি জাপানে কর্মসংস্থানের মধ্যে সংযোগ স্থাপন।",
  },
] as const;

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

function NihoWebAppSection() {
  return (
    <section id="niho-web-app" className="scroll-mt-28 bg-white py-14 lg:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-start gap-10 lg:grid-cols-[minmax(0,22rem)_1fr] lg:gap-14 xl:grid-cols-[minmax(0,26rem)_1fr]">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mx-auto w-full max-w-[22rem] overflow-hidden border border-gray-200 bg-[#0f0f1a] lg:mx-0 xl:max-w-[26rem]"
          >
            <video
              className="aspect-[9/16] h-auto max-h-[min(80vh,52rem)] w-full bg-black object-cover"
              controls
              playsInline
              preload="metadata"
              aria-label="NIHO Web App registration — Achieve Japan launch"
            >
              <source src={NIHO_VIDEO} type="video/mp4" />
            </video>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.08 }}
          >
            <span className="inline-block bg-primary px-4 py-1.5 text-[11px] font-black uppercase tracking-[0.18em] text-white">
              NIHO Web App
            </span>
            <h2 className="mt-5 font-['Oswald',sans-serif] text-3xl font-bold uppercase tracking-tight text-[#1a1a2e] sm:text-4xl">
              আপনার জাপানের স্বপ্ন শুরু হোক এখান থেকেই
            </h2>
            <p className="mt-4 text-base leading-relaxed text-gray-700">
              জাপানে উচ্চশিক্ষা কিংবা Specified Skilled Worker (SSW) ভিসার মাধ্যমে
              সম্মানজনক ক্যারিয়ার গড়ার স্বপ্ন দেখছেন? আপনার এই স্বপ্নকে আরও সহজ,
              নিখুঁত ও প্রযুক্তিবান্ধব করতে বাংলাদেশে আনুষ্ঠানিকভাবে উন্মোচিত হলো{" "}
              <strong className="font-semibold text-[#1a1a2e]">NIHO Web App</strong>।
            </p>
            <p className="mt-3 text-base leading-relaxed text-gray-700">
              Achieve Japan-এর উদ্যোগে &ldquo;NIHO Web App Launching × Achieve
              Japan&rdquo; অনুষ্ঠানের মাধ্যমে জাপানি ভাষা শিক্ষা, তথ্যপ্রযুক্তি এবং
              ক্যারিয়ার প্লেসমেন্টের মধ্যে একটি শক্তিশালী সেতু তৈরি করাই এই
              প্ল্যাটফর্মের প্রধান লক্ষ্য।
            </p>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-12 lg:mt-16"
        >
          <h3 className="font-['Oswald',sans-serif] text-2xl font-bold uppercase tracking-tight text-[#1a1a2e] sm:text-3xl">
            NIHO Web App কী এবং কেন এটি অনন্য?
          </h3>
          <p className="mt-3 max-w-3xl text-base leading-relaxed text-gray-600">
            NIHO Web App হলো এমন একটি ডিজিটাল প্ল্যাটফর্ম যা জাপানে ক্যারিয়ার গঠন
            ও পড়াশোনার প্রক্রিয়াকে একটি সুনির্দিষ্ট ফ্রেমওয়ার্কের আওতায় নিয়ে এসেছে।
          </p>

          <div className="mt-8 grid gap-4 sm:grid-cols-3">
            {NIHO_APP_FEATURES.map((item) => (
              <div
                key={item.title}
                className="border border-gray-200 bg-[#f8f8fa] px-5 py-6"
              >
                <p className="font-['Oswald',sans-serif] text-lg font-bold uppercase tracking-tight text-[#1a1a2e]">
                  {item.title}
                </p>
                <p className="mt-2 text-sm leading-relaxed text-gray-600">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-10 flex flex-col gap-4 border border-gray-200 bg-[#f8f8fa] px-6 py-7 sm:flex-row sm:items-center sm:justify-between sm:px-8">
            <div className="max-w-xl">
              <p className="text-base font-semibold text-[#1a1a2e]">
                জাপানি ভাষা, SSW জব প্লেসমেন্ট অথবা উচ্চশিক্ষা — NIHO Web App হতে
                পারে আপনার বিশ্বস্ত পথপ্রদর্শক।
              </p>
              <p className="mt-1 text-sm text-gray-600">
                অফিসিয়াল ওয়েবসাইট:{" "}
                <a
                  href={NIHO_APP_SITE}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-semibold text-primary hover:underline"
                >
                  ni-ho.com
                </a>
              </p>
            </div>
            <a
              href={NIHO_APP_SITE}
              target="_blank"
              rel="noopener noreferrer"
              className="shrink-0 bg-primary px-7 py-3.5 text-center text-sm font-bold uppercase tracking-wider text-white transition hover:bg-primary-dark"
            >
              এখনই রেজিস্ট্রেশন করুন
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

export default function NihoEventContent() {
  return (
    <main className="flex min-h-screen flex-1 flex-col bg-white">
      <Navbar />

      <section className="relative overflow-hidden bg-[#1a1a2e] pt-32 pb-16 lg:pt-40 lg:pb-20">
        <div className="absolute inset-0 z-0">
          <Image
            src={NIHO_POSTER}
            alt=""
            fill
            className="object-cover object-top opacity-30"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#1a1a2e]/70 via-[#1a1a2e]/88 to-[#1a1a2e]" />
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
              NIHO Web App
            </motion.span>
            <motion.h1
              variants={fadeUp}
              className="mb-5 font-['Oswald',sans-serif] text-4xl font-black uppercase leading-[1.05] tracking-tight text-white sm:text-5xl lg:text-6xl"
            >
              Niho Web App Launching &amp; SSW Job Placement in Japan
            </motion.h1>
            <motion.p
              variants={fadeUp}
              className="mx-auto mb-8 max-w-2xl text-base leading-relaxed text-white/75 sm:text-lg"
            >
              Your Japan Dream Starts Here — register through the NIHO Web App for
              higher education and SSW career pathways.
            </motion.p>
            <motion.div
              variants={fadeUp}
              className="flex flex-wrap items-center justify-center gap-3"
            >
              <a
                href={NIHO_APP_SITE}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-primary px-7 py-3.5 text-sm font-bold uppercase tracking-wider text-white transition hover:bg-primary-dark"
              >
                Register on NIHO
              </a>
              <Link
                href="/career"
                className="border border-white/30 bg-white/10 px-7 py-3.5 text-sm font-bold uppercase tracking-wider text-white transition hover:bg-white/20"
              >
                All Careers
              </Link>
            </motion.div>
          </motion.div>
        </div>
      </section>

      <section className="border-b border-gray-100 bg-white py-10 lg:py-14">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="overflow-hidden border border-gray-100 bg-[#f8f8fa]"
          >
            <Image
              src={NIHO_POSTER}
              alt="Niho Web App Launching & SSW Job Placement in Japan"
              width={1254}
              height={1254}
              className="h-auto w-full object-contain"
              priority
            />
          </motion.div>
        </div>
      </section>

      <NihoWebAppSection />

      <Footer />
      <WhatsAppButton />
    </main>
  );
}
