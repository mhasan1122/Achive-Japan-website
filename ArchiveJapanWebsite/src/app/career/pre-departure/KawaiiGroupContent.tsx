"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";
import {
  DHAKA_PHONE_DISPLAY,
  DHAKA_PHONE_TEL,
  WHATSAPP_URL,
} from "@/lib/contact";
import { SITE_URL } from "@/lib/site";

const BANNER = "/job/kawaii-group-gtn-pre-departure.webp";

const PACKAGES = [
  {
    title: "GTN Mobile (সিম ও ই-সিম)",
    desc: "কোনো ব্যাংক অ্যাকাউন্ট বা ডিপোজিট ছাড়াই সহজ শর্তে সিম। দেশ থেকে আবেদন করে জাপানের এয়ারপোর্টে নেমেই বুঝে নিন আপনার সিম।",
  },
  {
    title: "GTN Moving (গ্যারান্টর ছাড়া বাসা)",
    desc: "কোনো জাপানি গ্যারান্টর ছাড়াই আপনার বাজেটের মধ্যে পছন্দের বাসা। বিদ্যুৎ, গ্যাস ও পানির লাইন সেটআপেও ফুল সাপোর্ট।",
  },
  {
    title: "Wi-Fi MAX & Home Internet",
    desc: "কোনো ড্রিলিং বা কনস্ট্রাকশন ছাড়াই ঘরে প্লাগ-ইন করলেই হাই-স্পিড আনলিমিটেড ইন্টারনেট।",
  },
  {
    title: "GTN EPOS Credit Card",
    desc: "বিদেশিদের জন্য বিশেষায়িত ক্রেডিট কার্ড — কোনো বার্ষিক ফি নেই।",
  },
] as const;

const WHY_US = [
  "কোনো লুকানো ক্যানসেলেশন ফি নেই।",
  "কনভিনিয়েন্স স্টোরে ক্যাশ পেমেন্টের সুবিধা।",
  "২৫টিরও বেশি ভাষায় কাস্টমার সাপোর্ট এবং মেডিকেল ট্রান্সলেশন সুবিধা।",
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

export default function KawaiiGroupContent() {
  return (
    <main className="flex min-h-screen flex-1 flex-col bg-white">
      <Navbar />

      <section className="relative overflow-hidden bg-[#1a1a2e] pt-32 pb-16 lg:pt-40 lg:pb-20">
        <div className="absolute inset-0 z-0">
          <Image
            src={BANNER}
            alt=""
            fill
            className="object-cover object-center opacity-35"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#1a1a2e]/75 via-[#1a1a2e]/90 to-[#1a1a2e]" />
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
              Kawaii Group × GTN
            </motion.span>
            <motion.h1
              variants={fadeUp}
              className="mb-5 font-['Oswald',sans-serif] text-3xl font-black uppercase leading-[1.1] tracking-tight text-white sm:text-5xl lg:text-6xl"
            >
              জাপান যাওয়ার আগেই সিম, বাসা ও ক্রেডিট কার্ড
            </motion.h1>
            <motion.p
              variants={fadeUp}
              className="mx-auto mb-8 max-w-2xl text-base leading-relaxed text-white/75 sm:text-lg"
            >
              Pre-departure package — SIM, housing without guarantor, home Wi-Fi,
              and credit card before you land in Japan.
            </motion.p>
            <motion.div
              variants={fadeUp}
              className="flex flex-wrap items-center justify-center gap-3"
            >
              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-primary px-7 py-3.5 text-sm font-bold uppercase tracking-wider text-white transition hover:bg-primary-dark"
              >
                Apply via WhatsApp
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
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="overflow-hidden border border-gray-100 bg-[#f8f8fa]"
          >
            <Image
              src={BANNER}
              alt="Kawaii Group — জাপান যাওয়ার আগেই সিম, বাসা ও ক্রেডিট কার্ড নিশ্চিত করুন"
              width={1600}
              height={800}
              className="h-auto w-full object-contain"
              priority
            />
          </motion.div>
        </div>
      </section>

      <section id="kawaii-group" className="scroll-mt-28 bg-white py-14 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mx-auto max-w-3xl"
          >
            <h2 className="font-['Oswald',sans-serif] text-3xl font-bold uppercase tracking-tight text-[#1a1a2e] sm:text-4xl">
              জাপান যাওয়ার স্বপ্ন সত্যি হচ্ছে?
            </h2>
            <p className="mt-4 text-base leading-relaxed text-gray-700">
              কিন্তু এয়ারপোর্টে নেমেই সিম কার্ড বা থাকার বাসা নিয়ে দুশ্চিন্তায়
              আছেন? জাপানে নতুন গিয়েই ব্যাংক অ্যাকাউন্ট ছাড়া সিম পাওয়া কিংবা কোনো
              লোকাল গ্যারান্টর ছাড়া বাসা খুঁজে পাওয়া কতটা কঠিন — তা নিশ্চয়ই জানেন।
            </p>
            <p className="mt-4 text-base leading-relaxed text-gray-700">
              চিন্তার কোনো কারণ নেই!{" "}
              <strong className="font-semibold text-[#1a1a2e]">
                Kawaii Group
              </strong>{" "}
              এবং জাপানের এক নম্বর ফরেনার্স সাপোর্ট কোম্পানি{" "}
              <strong className="font-semibold text-[#1a1a2e]">
                GTN (Global Trust Networks)
              </strong>{" "}
              নিয়ে এলো আপনার জন্য অল-ইন-ওয়ান সলিউশন। এখন জাপান পৌঁছানোর আগেই দেশ
              থেকে বসেই নিশ্চিত করুন আপনার প্রয়োজনীয় সব সেবা।
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mt-12 lg:mt-16"
          >
            <h3 className="font-['Oswald',sans-serif] text-2xl font-bold uppercase tracking-tight text-[#1a1a2e] sm:text-3xl">
              প্রি-ডিপার্চার প্যাকেজে যা পাচ্ছেন
            </h3>
            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              {PACKAGES.map((item) => (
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
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mt-12 lg:mt-16"
          >
            <h3 className="font-['Oswald',sans-serif] text-2xl font-bold uppercase tracking-tight text-[#1a1a2e] sm:text-3xl">
              কেন আমাদের বেছে নেবেন?
            </h3>
            <ul className="mt-6 space-y-3">
              {WHY_US.map((item) => (
                <li
                  key={item}
                  className="flex gap-3 border-l-4 border-primary bg-[#f8f8fa] px-5 py-4 text-sm leading-relaxed text-gray-700 sm:text-base"
                >
                  <span className="shrink-0 font-bold text-primary">✓</span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            <p className="mt-6 max-w-3xl text-base leading-relaxed text-gray-700">
              জাপানে আপনার প্রথম দিন থেকেই হোক দুশ্চিন্তামুক্ত ও স্বাচ্ছন্দ্যময়।
              বিস্তারিত জানতে বা আজই আবেদন করতে WhatsApp করুন অথবা ব্যানারের QR
              কোড স্ক্যান করুন।
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mt-10 flex flex-col gap-4 border border-gray-200 bg-[#f8f8fa] px-6 py-7 sm:flex-row sm:items-center sm:justify-between sm:px-8"
          >
            <div>
              <p className="text-base font-semibold text-[#1a1a2e]">
                আজই আবেদন করুন
              </p>
              <p className="mt-2 text-sm text-gray-600">
                ফোন:{" "}
                <a
                  href={`tel:${DHAKA_PHONE_TEL}`}
                  className="font-semibold text-primary hover:underline"
                >
                  {DHAKA_PHONE_DISPLAY}
                </a>
              </p>
              <p className="mt-1 text-sm text-gray-600">
                ওয়েবসাইট:{" "}
                <a
                  href={SITE_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-semibold text-primary hover:underline"
                >
                  {SITE_URL.replace(/^https?:\/\//, "")}
                </a>
              </p>
            </div>
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="shrink-0 bg-primary px-7 py-3.5 text-center text-sm font-bold uppercase tracking-wider text-white transition hover:bg-primary-dark"
            >
              Inbox / WhatsApp
            </a>
          </motion.div>
        </div>
      </section>

      <Footer />
      <WhatsAppButton />
    </main>
  );
}
