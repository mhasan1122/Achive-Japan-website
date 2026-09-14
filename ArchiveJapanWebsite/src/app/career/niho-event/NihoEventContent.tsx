"use client";

import { FormEvent, useEffect, useState } from "react";
import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";
import { WHATSAPP_URL } from "@/lib/contact";
import {
  EMPTY_NIHO_EVENT_FORM,
  NIHO_INTEREST_OPTIONS,
  NIHO_LANGUAGE_LEVEL_OPTIONS,
  submitNihoEventForm,
  type NihoEventFormValues,
} from "@/lib/niho-event-form";

const PHONE_DISPLAY = "01901-850570";
const PHONE_TEL = "+8801901850570";
const WHATSAPP_DISPLAY = "01581-401878";
const NIHO_EVENT_TIME = "10:00 AM – 12:00 PM";
const NIHO_EVENT_VENUE_NAME = "Achieve Japan Office";
const NIHO_EVENT_VENUE_ADDRESS = "House # 11 Banasree Main Rd, Dhaka 1219";
const NIHO_EVENT_SITE = "https://achievejapanssw.com/";
const NIHO_QR_IMAGE = "/job/niho-event-register-qr.png";
const NIHO_POSTER = "/event/niho_poster_full_exact_qr.png";
const NIHO_REGISTRATION_HREF = "/career/niho-event/registration";

const NIHO_GUESTS = [
  {
    name: "Mr. Hiroshi NAGAOKA",
    role: "Chairman, JaLSA · Principal, Kanrin Japanese School",
  },
  {
    name: "Mr. Mitsunori GOTAN",
    role: "CEO, Bizport Co., Ltd. · Japan Job Placement Company",
  },
  {
    name: "Mr. Daisuke OGA",
    role: "Chief Japanese Language Teacher · Kanrin Japanese Language School",
  },
] as const;

const NIHO_SSW_TRACKS = [
  { title: "SSW Agriculture", label: "Agriculture" },
  { title: "SSW Construction", label: "Construction" },
  { title: "SSW Nursing", label: "Nursing" },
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

function RegistrationForm({ prioritizeForm = false }: { prioritizeForm?: boolean }) {
  const [formData, setFormData] = useState<NihoEventFormValues>(
    EMPTY_NIHO_EVENT_FORM
  );
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState("");

  const onChange = (
    field: "name" | "phone" | "languageLevel" | "interest",
    value: string
  ) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    setError("");
  };

  const onSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (
      !formData.name.trim() ||
      !formData.phone.trim() ||
      !formData.languageLevel ||
      !formData.interest
    ) {
      setError("সবগুলো প্রয়োজনীয় ঘর পূরণ করুন।");
      return;
    }

    setSubmitting(true);
    setError("");
    try {
      await submitNihoEventForm(formData);
      setSubmitted(true);
      setFormData(EMPTY_NIHO_EVENT_FORM);
    } catch {
      setError(
        "সাবমিট করা যায়নি। আবার চেষ্টা করুন অথবা WhatsApp-এ যোগাযোগ করুন।"
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section id="registration" className="scroll-mt-32 bg-[#f8f8fa] py-10 sm:py-14 lg:scroll-mt-36 lg:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-8 lg:grid-cols-[1.15fr_0.85fr]">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className={`space-y-6 ${prioritizeForm ? "order-2 lg:order-1" : ""}`}
          >
            <div className="grid gap-3 sm:grid-cols-3">
              {[
                { label: "Date", value: "19 September 2026" },
                { label: "Time", value: NIHO_EVENT_TIME },
                { label: "City", value: "Dhaka, Bangladesh" },
              ].map((item) => (
                <div
                  key={item.label}
                  className="border border-gray-200 bg-white px-5 py-4"
                >
                  <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-gray-500">
                    {item.label}
                  </p>
                  <p className="mt-1 font-['Oswald',sans-serif] text-lg font-bold uppercase tracking-tight text-[#1a1a2e]">
                    {item.value}
                  </p>
                </div>
              ))}
            </div>

            <div className="border border-gray-200 bg-white px-5 py-5 sm:px-6">
              <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-primary">
                Venue
              </p>
              <p className="mt-2 text-base font-semibold text-[#1a1a2e]">
                {NIHO_EVENT_VENUE_NAME}
              </p>
              <p className="mt-1 text-sm text-gray-700">{NIHO_EVENT_VENUE_ADDRESS}</p>
              <p className="mt-2 text-sm text-gray-500">
                Venue confirmation details will also be shared upon registration.
              </p>
            </div>

            <div className="border border-gray-200 bg-white px-5 py-6 sm:px-6">
              <p className="mb-4 text-[10px] font-bold uppercase tracking-[0.18em] text-primary">
                Special Guests
              </p>
              <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                {NIHO_GUESTS.map((guest) => (
                  <li
                    key={guest.name}
                    className="border-l-4 border-primary bg-[#f8f8fa] px-4 py-4"
                  >
                    <p className="font-['Oswald',sans-serif] text-base font-bold uppercase leading-snug tracking-tight text-[#1a1a2e] sm:text-lg">
                      {guest.name}
                    </p>
                    <p className="mt-2 text-sm leading-relaxed text-gray-600">
                      {guest.role}
                    </p>
                  </li>
                ))}
              </ul>
            </div>

            <div className="border border-gray-200 bg-white px-5 py-6 sm:px-6">
              <p className="mb-4 text-[10px] font-bold uppercase tracking-[0.18em] text-primary">
                SSW Career Opportunities
              </p>
              <div className="grid gap-3 sm:grid-cols-3">
                {NIHO_SSW_TRACKS.map((track) => (
                  <div
                    key={track.title}
                    className="bg-[#1a1a2e] px-4 py-5 text-center text-white"
                  >
                    <p className="font-['Oswald',sans-serif] text-base font-bold uppercase tracking-tight">
                      {track.title}
                    </p>
                    <p className="mt-1 text-xs uppercase tracking-[0.16em] text-white/55">
                      {track.label}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-4 border border-gray-200 bg-white px-5 py-5 sm:px-6">
              <div className="relative h-44 w-44 shrink-0 border border-gray-100 bg-white p-2 sm:h-52 sm:w-52">
                <Image
                  src={NIHO_QR_IMAGE}
                  alt="Scan to register for NIHO event"
                  width={400}
                  height={400}
                  className="h-full w-full object-contain"
                />
              </div>
              <div className="min-w-0 flex-1">
                <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-primary">
                  Scan to Register
                </p>
                <p className="mt-1 text-sm text-gray-600">
                  Or use the form — limited seats available.
                </p>
                <div className="mt-3 flex flex-wrap gap-x-4 gap-y-1 text-sm text-[#1a1a2e]">
                  <a
                    href={`tel:${PHONE_TEL}`}
                    className="font-semibold hover:text-primary"
                  >
                    {PHONE_DISPLAY}
                  </a>
                  <a
                    href={WHATSAPP_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-semibold hover:text-primary"
                  >
                    {WHATSAPP_DISPLAY}
                  </a>
                  <a
                    href={NIHO_EVENT_SITE}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-semibold hover:text-primary"
                  >
                    https://achievejapanssw.com/
                  </a>
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.08 }}
            className={`border border-gray-200 bg-white p-6 shadow-[0_20px_60px_-35px_rgba(26,26,46,0.45)] sm:p-8 ${
              prioritizeForm ? "order-1 lg:order-2" : ""
            }`}
          >
            {submitted ? (
              <motion.div
                key="success"
                initial={{ opacity: 0, scale: 0.92 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                className="relative flex h-full min-h-[420px] flex-col items-center justify-center overflow-hidden bg-gradient-to-b from-[#fff5f5] via-white to-white px-4 py-10 text-center"
              >
                <motion.div
                  initial={{ scale: 0, rotate: -20 }}
                  animate={{ scale: 1, rotate: 0 }}
                  transition={{
                    type: "spring",
                    stiffness: 260,
                    damping: 16,
                    delay: 0.1,
                  }}
                  className="relative mb-6 flex h-20 w-20 items-center justify-center bg-primary text-3xl text-white shadow-[0_12px_40px_-12px_rgba(230,0,35,0.7)]"
                >
                  <motion.span
                    initial={{ opacity: 0, scale: 0.4 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 0.35, duration: 0.25 }}
                  >
                    ✓
                  </motion.span>
                  <motion.span
                    aria-hidden
                    initial={{ scale: 0.6, opacity: 0.55 }}
                    animate={{ scale: 1.85, opacity: 0 }}
                    transition={{ duration: 0.9, delay: 0.2, ease: "easeOut" }}
                    className="pointer-events-none absolute inset-0 bg-primary"
                  />
                </motion.div>

                <motion.h3
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.28, duration: 0.4 }}
                  className="font-['Oswald',sans-serif] text-2xl font-bold uppercase tracking-tight text-[#1a1a2e] sm:text-3xl"
                >
                  Registration Submitted
                </motion.h3>
                <motion.p
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.4, duration: 0.4 }}
                  className="mt-3 max-w-sm text-sm leading-relaxed text-gray-600 sm:text-base"
                >
                  আপনার রেজিস্ট্রেশন সফলভাবে জমা হয়েছে। শীঘ্রই Achieve Japan টিম
                  যোগাযোগ করবে।
                </motion.p>
                <motion.div
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.55, duration: 0.35 }}
                  className="mt-4 border border-primary/15 bg-primary/5 px-4 py-2 text-xs font-semibold uppercase tracking-[0.16em] text-primary"
                >
                  See you on 19 September
                </motion.div>
                <motion.button
                  type="button"
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.68, duration: 0.35 }}
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => setSubmitted(false)}
                  className="mt-8 bg-primary px-7 py-3.5 text-sm font-bold uppercase tracking-wider text-white transition hover:bg-primary-dark"
                >
                  Register another
                </motion.button>
              </motion.div>
            ) : (
              <>
                <span className="inline-block bg-primary px-4 py-1.5 text-[11px] font-black uppercase tracking-[0.18em] text-white">
                  Register Now
                </span>
                <h3 className="mt-4 font-['Oswald',sans-serif] text-2xl font-bold uppercase tracking-tight text-[#1a1a2e] sm:text-3xl">
                  NIHO Event Registration
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-gray-600">
                  নাম, মোবাইল, জাপানি ভাষার যোগ্যতা ও আগ্রহের বিষয় দিন। সাবমিট করলে
                  আমাদের টিম শীঘ্রই যোগাযোগ করবে।
                </p>

                <form onSubmit={onSubmit} className="mt-6 space-y-5" noValidate>
                  <div>
                    <label
                      htmlFor="niho-name"
                      className="mb-2 block text-sm font-bold text-[#1a1a2e]"
                    >
                      নাম <span className="text-primary">*</span>
                    </label>
                    <input
                      id="niho-name"
                      type="text"
                      value={formData.name}
                      onChange={(e) => onChange("name", e.target.value)}
                      placeholder="আপনার পূর্ণ নাম"
                      className="w-full border border-gray-200 bg-[#f8f8fa] px-4 py-3.5 text-[#1a1a2e] outline-none transition placeholder:text-gray-400 focus:border-primary focus:ring-2 focus:ring-primary/20"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="niho-phone"
                      className="mb-2 block text-sm font-bold text-[#1a1a2e]"
                    >
                      মোবাইল নাম্বার <span className="text-primary">*</span>
                    </label>
                    <input
                      id="niho-phone"
                      type="tel"
                      value={formData.phone}
                      onChange={(e) => onChange("phone", e.target.value)}
                      placeholder="01XXXXXXXXX"
                      className="w-full border border-gray-200 bg-[#f8f8fa] px-4 py-3.5 text-[#1a1a2e] outline-none transition placeholder:text-gray-400 focus:border-primary focus:ring-2 focus:ring-primary/20"
                    />
                  </div>

                  <fieldset>
                    <legend className="mb-2 text-sm font-bold text-[#1a1a2e]">
                      জাপানি ভাষার যোগ্যতা <span className="text-primary">*</span>
                    </legend>
                    <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
                      {NIHO_LANGUAGE_LEVEL_OPTIONS.map((level) => {
                        const selected = formData.languageLevel === level;
                        return (
                          <label
                            key={level}
                            className={`cursor-pointer border px-3 py-3 text-center text-sm font-semibold transition ${
                              selected
                                ? "border-primary bg-primary text-white"
                                : "border-gray-200 bg-[#f8f8fa] text-[#1a1a2e] hover:border-primary/40"
                            }`}
                          >
                            <input
                              type="radio"
                              name="niho-language"
                              value={level}
                              checked={selected}
                              onChange={() => onChange("languageLevel", level)}
                              className="sr-only"
                            />
                            {level}
                          </label>
                        );
                      })}
                    </div>
                  </fieldset>

                  <fieldset>
                    <legend className="mb-2 text-sm font-bold text-[#1a1a2e]">
                      কোন বিষয়ে আগ্রহী <span className="text-primary">*</span>
                    </legend>
                    <div className="grid gap-2 sm:grid-cols-2">
                      {NIHO_INTEREST_OPTIONS.map((interest) => {
                        const selected = formData.interest === interest;
                        return (
                          <label
                            key={interest}
                            className={`cursor-pointer border px-3 py-3 text-center text-sm font-semibold transition ${
                              selected
                                ? "border-primary bg-primary text-white"
                                : "border-gray-200 bg-[#f8f8fa] text-[#1a1a2e] hover:border-primary/40"
                            }`}
                          >
                            <input
                              type="radio"
                              name="niho-interest"
                              value={interest}
                              checked={selected}
                              onChange={() => onChange("interest", interest)}
                              className="sr-only"
                            />
                            {interest}
                          </label>
                        );
                      })}
                    </div>
                  </fieldset>

                  {error ? (
                    <p className="border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
                      {error}
                    </p>
                  ) : null}

                  <button
                    type="submit"
                    disabled={submitting}
                    className="w-full bg-primary px-6 py-4 text-sm font-bold uppercase tracking-wider text-white transition hover:bg-primary-dark disabled:cursor-not-allowed disabled:opacity-60"
                  >
                    {submitting ? "Submitting..." : "Register Now"}
                  </button>
                </form>
              </>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
}

export default function NihoEventContent({
  autoScrollToRegistration = false,
}: {
  autoScrollToRegistration?: boolean;
}) {
  useEffect(() => {
    if (!autoScrollToRegistration) return;

    const scrollToForm = () => {
      const el = document.getElementById("registration");
      if (!el) return;
      const nav = document.querySelector("nav") as HTMLElement | null;
      const offset = (nav?.offsetHeight ?? 80) + 12;
      const top = el.getBoundingClientRect().top + window.scrollY - offset;
      window.scrollTo({ top: Math.max(0, top), behavior: "smooth" });
    };

    // Mobile layout shifts after poster/images paint — retry a few times.
    const timers = [80, 320, 700, 1200].map((ms) =>
      window.setTimeout(scrollToForm, ms)
    );
    window.addEventListener("load", scrollToForm);

    return () => {
      timers.forEach((id) => window.clearTimeout(id));
      window.removeEventListener("load", scrollToForm);
    };
  }, [autoScrollToRegistration]);

  return (
    <main className="flex min-h-screen flex-1 flex-col bg-white">
      <Navbar />

      {autoScrollToRegistration ? (
        <section className="relative overflow-hidden bg-[#1a1a2e] pt-28 pb-10 sm:pt-32 sm:pb-12">
          <div className="absolute inset-0 z-0 bg-gradient-to-br from-primary/25 via-[#1a1a2e] to-[#1a1a2e]" />
          <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <motion.div
              initial="hidden"
              animate="show"
              variants={stagger}
              className="mx-auto max-w-3xl text-center"
            >
              <motion.span
                variants={fadeUp}
                className="mb-4 inline-block bg-primary px-4 py-1.5 text-[11px] font-black uppercase tracking-[0.2em] text-white"
              >
                Registration · Limited Seats
              </motion.span>
              <motion.h1
                variants={fadeUp}
                className="mb-3 font-['Oswald',sans-serif] text-3xl font-black uppercase leading-tight tracking-tight text-white sm:text-4xl"
              >
                NIHO Event Registration
              </motion.h1>
              <motion.p
                variants={fadeUp}
                className="mx-auto mb-6 max-w-xl text-sm leading-relaxed text-white/75 sm:text-base"
              >
                19 September 2026 · {NIHO_EVENT_TIME} · {NIHO_EVENT_VENUE_NAME}
              </motion.p>
              <motion.div variants={fadeUp}>
                <Link
                  href="/career/niho-event"
                  className="inline-block border border-white/30 bg-white/10 px-6 py-3 text-sm font-bold uppercase tracking-wider text-white transition hover:bg-white/20"
                >
                  Event details
                </Link>
              </motion.div>
            </motion.div>
          </div>
        </section>
      ) : (
        <>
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
                  Event · 19 September 2026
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
                  Your Japan Dream Starts Here — opportunities in higher education and
                  SSW job careers in Japan.
                </motion.p>
                <motion.div
                  variants={fadeUp}
                  className="flex flex-wrap items-center justify-center gap-3"
                >
                  <Link
                    href={NIHO_REGISTRATION_HREF}
                    className="bg-primary px-7 py-3.5 text-sm font-bold uppercase tracking-wider text-white transition hover:bg-primary-dark"
                  >
                    Register Now
                  </Link>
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
                  alt="Niho Web App Launching & SSW Job Placement in Japan — 19 September 2026"
                  width={1254}
                  height={1254}
                  className="h-auto w-full object-contain"
                  priority
                />
              </motion.div>
            </div>
          </section>
        </>
      )}

      <RegistrationForm prioritizeForm={autoScrollToRegistration} />

      <Footer />
      <WhatsAppButton />
    </main>
  );
}
