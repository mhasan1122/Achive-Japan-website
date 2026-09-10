"use client";

import { FormEvent, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";
import { WHATSAPP_URL } from "@/lib/contact";
import {
  CONSTRUCTION_SKILL_OPTIONS,
  EMPTY_CONSTRUCTION_LEAD_FORM,
  JLPT_PASS_OPTIONS,
  submitConstructionLeadForm,
  type ConstructionLeadFormValues,
} from "@/lib/construction-lead-form";

const WHATSAPP_DISPLAY = "01581-401878";
const OFFICE_ADDRESS = "House #11, Banasree Main Road, Dhaka-1219";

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

const SSW_HIGHLIGHTS = [
  { label: "কর্মস্থল", value: "Hokkaido, Japan" },
  { label: "পদ", value: "Scaffolding Worker" },
  { label: "ভিসা", value: "SSW No. 1" },
  { label: "নিয়োগ", value: "৫০ জন" },
];

const SSW_SCHEDULE = [
  "কর্মঘণ্টা: সকাল ৮:০০ – বিকেল ৫:০০",
  "বিরতি: ১২০ মিনিট",
  "বার্ষিক ছুটি: ৮৫ দিন",
  "GW, Obon ও New Year Holidays + Paid Leave",
];

const SSW_DUTIES = [
  "Scaffolding Installation",
  "Scaffolding Dismantling",
  "Construction Site Support Work",
];

const SSW_REQUIREMENTS = [
  "SSW No. 1 ভিসার জন্য যোগ্য হতে হবে",
  "ভবিষ্যতে SSW No. 2-তে যেতে আগ্রহী হতে হবে",
  "Japanese Language: N4 / JFT A2",
  "Scaffolding কাজে অভিজ্ঞতা থাকলে অগ্রাধিকার",
];

const SSW_BENEFITS = [
  "বার্ষিক বোনাস — প্রায় ১ মাসের বেতন",
  "Helmet, Full Harness ও Tools বিনামূল্যে",
  "Business Trip-এ থাকা-খাবার কোম্পানি বহন করে",
  "Employee Social Events (Fishing, Festival ইত্যাদি)",
  "Comprehensive Insurance Coverage",
];

function SswConstructionDropdown({ defaultOpen = true }: { defaultOpen?: boolean }) {
  const [open, setOpen] = useState(defaultOpen);

  return (
    <div className="overflow-hidden rounded-3xl border border-gray-200 bg-white shadow-[0_20px_60px_-30px_rgba(26,26,46,0.45)]">
      <div className="relative aspect-[16/9] w-full overflow-hidden sm:aspect-[21/9]">
        <Image
          src="/carrier/cons.png"
          alt="জাপানে SSW Construction চাকরি — হোক্কাইডোতে উচ্চ বেতনে কাজের সুযোগ"
          fill
          className="object-cover object-center"
          sizes="(max-width: 1280px) 100vw, 1280px"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#1a1a2e]/85 via-[#1a1a2e]/25 to-transparent" />
        <div className="absolute bottom-4 left-4 right-4 flex flex-wrap items-end justify-between gap-3 sm:bottom-6 sm:left-6 sm:right-6">
          <div>
            <span className="mb-2 inline-flex items-center gap-2 rounded-full bg-primary px-3 py-1 text-[11px] font-black uppercase tracking-[0.18em] text-white">
              Japan Job Opening
            </span>
            <h2 className="font-['Oswald',sans-serif] text-2xl font-bold uppercase tracking-tight text-white sm:text-3xl lg:text-4xl">
              SSW Construction
            </h2>
            <p className="mt-1 text-sm font-medium text-white/85 sm:text-base">
              Scaffolding Worker · হোক্কাইডো · উচ্চ বেতন
            </p>
          </div>
          <div className="rounded-2xl bg-white/95 px-4 py-3 text-right shadow-lg backdrop-blur">
            <p className="text-[10px] font-bold uppercase tracking-widest text-gray-500">
              মাসিক বেতন
            </p>
            <p className="font-['Oswald',sans-serif] text-2xl font-bold text-primary">
              ¥216,860
            </p>
          </div>
        </div>
      </div>

      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        className="flex w-full items-center justify-between gap-4 border-t border-gray-100 bg-gradient-to-r from-[#f8f8fa] to-white px-5 py-5 text-left transition hover:from-red-50/60 hover:to-white sm:px-7"
      >
        <div className="min-w-0">
          <p className="text-sm font-semibold text-[#1a1a2e] sm:text-base">
            বিস্তারিত দেখুন — বেতন, সুবিধা, যোগ্যতা ও দায়িত্ব
          </p>
          <p className="mt-1 text-xs text-gray-500 sm:text-sm">
            ৫০টি পদ খোলা · SSW No. 1 · Hokkaido, Japan
          </p>
        </div>
        <span
          className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-primary/20 bg-primary text-white shadow-md shadow-primary/20 transition-transform duration-300 ${
            open ? "rotate-180" : ""
          }`}
          aria-hidden
        >
          <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M19 9l-7 7-7-7" />
          </svg>
        </span>
      </button>

      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            key="ssw-details"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden"
          >
            <div className="space-y-8 border-t border-gray-100 px-5 py-8 sm:px-7 sm:py-10">
              <p className="max-w-3xl text-base leading-relaxed text-gray-600">
                আপনি কি Scaffolding কাজে অভিজ্ঞ এবং জাপানে বৈধভাবে কাজ করতে চান? Hokkaido-তে
                SSW Construction-এ উচ্চ বেতনে কাজের এই সুযোগটি আপনার জন্য হতে পারে।
              </p>

              <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
                {SSW_HIGHLIGHTS.map((item) => (
                  <div
                    key={item.label}
                    className="rounded-2xl border border-gray-100 bg-[#f8f8fa] px-4 py-4"
                  >
                    <p className="text-[11px] font-bold uppercase tracking-wider text-primary">
                      {item.label}
                    </p>
                    <p className="mt-1 text-sm font-semibold text-[#1a1a2e] sm:text-base">
                      {item.value}
                    </p>
                  </div>
                ))}
              </div>

              <div className="grid gap-6 lg:grid-cols-2">
                <div className="rounded-3xl border border-gray-100 bg-white p-5 shadow-sm sm:p-6">
                  <h3 className="mb-5 font-['Oswald',sans-serif] text-xl font-bold uppercase tracking-tight text-[#1a1a2e]">
                    বেতন ও সুবিধা
                  </h3>

                  <div className="overflow-hidden rounded-2xl bg-gradient-to-br from-primary to-primary-dark p-5 text-white shadow-lg shadow-primary/20">
                    <p className="text-[11px] font-black uppercase tracking-[0.2em] text-white/80">
                      মাসিক বেতন
                    </p>
                    <p className="mt-1 font-['Oswald',sans-serif] text-4xl font-bold tracking-tight sm:text-5xl">
                      ¥216,860
                    </p>
                    <p className="mt-2 text-sm text-white/80">
                      হাতে পাওয়া আনুমানিক মাসিক আয়
                    </p>
                  </div>
                </div>

                <div className="rounded-3xl border border-gray-100 bg-white p-5 shadow-sm sm:p-6">
                  <h3 className="mb-4 font-['Oswald',sans-serif] text-xl font-bold uppercase tracking-tight text-[#1a1a2e]">
                    কর্মঘণ্টা ও ছুটি
                  </h3>
                  <ul className="space-y-3">
                    {SSW_SCHEDULE.map((item) => (
                      <li key={item} className="flex gap-3 text-sm text-gray-700">
                        <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="grid gap-6 lg:grid-cols-2">
                <div className="rounded-3xl bg-[#1a1a2e] p-5 text-white sm:p-6">
                  <h3 className="mb-4 font-['Oswald',sans-serif] text-xl font-bold uppercase tracking-tight">
                    কাজের দায়িত্ব
                  </h3>
                  <p className="mb-4 text-sm text-white/65">
                    হাসপাতাল, অ্যাপার্টমেন্ট, বিল্ডিং, স্কুল, ব্রিজসহ বিভিন্ন নির্মাণ প্রকল্পে—
                  </p>
                  <ul className="space-y-3">
                    {SSW_DUTIES.map((item) => (
                      <li key={item} className="flex items-center gap-3 text-sm font-medium">
                        <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-primary text-[11px] font-black">
                          ✓
                        </span>
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="rounded-3xl border border-primary/15 bg-red-50/50 p-5 sm:p-6">
                  <h3 className="mb-4 font-['Oswald',sans-serif] text-xl font-bold uppercase tracking-tight text-[#1a1a2e]">
                    প্রয়োজনীয় যোগ্যতা
                  </h3>
                  <ul className="space-y-3">
                    {SSW_REQUIREMENTS.map((item) => (
                      <li key={item} className="flex gap-3 text-sm text-gray-800">
                        <span className="font-bold text-primary">✔</span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div>
                <h3 className="mb-4 font-['Oswald',sans-serif] text-xl font-bold uppercase tracking-tight text-[#1a1a2e]">
                  অতিরিক্ত সুবিধা
                </h3>
                <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                  {SSW_BENEFITS.map((item) => (
                    <div
                      key={item}
                      className="rounded-2xl border border-gray-100 bg-[#f8f8fa] px-4 py-4 text-sm font-medium text-gray-800"
                    >
                      {item}
                    </div>
                  ))}
                </div>
              </div>

              <div className="rounded-2xl border border-amber-200 bg-amber-50 px-5 py-4 text-sm leading-relaxed text-amber-950">
                <span className="font-bold">বিঃদ্রঃ</span> Air Ticket-এর খরচ প্রার্থীকে নিজ
                দায়িত্বে বহন করতে হবে।
              </div>

              <div className="rounded-3xl bg-gradient-to-br from-primary to-primary-dark p-6 text-white sm:p-8">
                <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
                  <div>
                    <p className="text-xs font-black uppercase tracking-[0.2em] text-white/80">
                      যোগাযোগ করুন — Achieve Japan
                    </p>
                    <h3 className="mt-2 font-['Oswald',sans-serif] text-2xl font-bold uppercase tracking-tight sm:text-3xl">
                      আবেদন করুন আজই
                    </h3>
                    <p className="mt-2 max-w-xl text-sm text-white/85">
                      {OFFICE_ADDRESS}
                      <br />
                      Mobile &amp; WhatsApp: {WHATSAPP_DISPLAY}
                    </p>
                  </div>
                  <div className="flex flex-wrap gap-3">
                    <a
                      href="#registration"
                      className="rounded-full bg-white px-6 py-3 text-sm font-bold uppercase tracking-wider text-primary transition hover:bg-white/90"
                    >
                      Register Now
                    </a>
                    <a
                      href={WHATSAPP_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="rounded-full border border-white/40 bg-white/10 px-6 py-3 text-sm font-bold uppercase tracking-wider text-white transition hover:bg-white/20"
                    >
                      WhatsApp করুন
                    </a>
                    <a
                      href="tel:+8801581401878"
                      className="rounded-full border border-white/40 bg-white/10 px-6 py-3 text-sm font-bold uppercase tracking-wider text-white transition hover:bg-white/20"
                    >
                      কল করুন
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

function ConstructionLeadRegistrationForm() {
  const [formData, setFormData] = useState<ConstructionLeadFormValues>(
    EMPTY_CONSTRUCTION_LEAD_FORM
  );
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState("");

  const onChange = (field: keyof ConstructionLeadFormValues, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    setError("");
  };

  const onSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (
      !formData.name.trim() ||
      !formData.phone.trim() ||
      !formData.jlptPass ||
      !formData.constructionSkill
    ) {
      setError("সবগুলো প্রয়োজনীয় ঘর পূরণ করুন।");
      return;
    }

    setSubmitting(true);
    setError("");
    try {
      await submitConstructionLeadForm(formData);
      setSubmitted(true);
      setFormData(EMPTY_CONSTRUCTION_LEAD_FORM);
    } catch {
      setError("সাবমিট করা যায়নি। আবার চেষ্টা করুন অথবা WhatsApp-এ যোগাযোগ করুন।");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section id="registration" className="scroll-mt-28 bg-white py-14 lg:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto grid max-w-5xl items-stretch gap-8 lg:grid-cols-[1.05fr_0.95fr]">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="rounded-[2rem] bg-[#1a1a2e] p-8 text-white sm:p-10"
          >
            <span className="inline-block rounded-full bg-primary px-4 py-1.5 text-[11px] font-black uppercase tracking-[0.18em]">
              Free Registration
            </span>
            <h2 className="mt-5 font-['Oswald',sans-serif] text-3xl font-bold uppercase tracking-tight sm:text-4xl">
              আবেদন ফর্ম
            </h2>
            <p className="mt-4 text-base leading-relaxed text-white/75">
              SSW Construction — Scaffolding Worker পদে আগ্রহ থাকলে নিচের ফর্মটি পূরণ
              করুন। আপনার তথ্য সরাসরি আমাদের Registration Form-এ জমা হবে।
            </p>
            <ul className="mt-8 space-y-4 text-sm text-white/85">
              {[
                "নাম ও ফোন নাম্বার দিন",
                "JFT A2 / JLPT N4 পাশ করেছেন কিনা জানান",
                "SSW Construction Skill কোনটি পাশ করেছেন জানান",
                "Submit করলে Achieve Japan টিম যোগাযোগ করবে",
              ].map((item) => (
                <li key={item} className="flex gap-3">
                  <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-primary text-xs font-black">
                    ✓
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            <div className="mt-10 rounded-2xl border border-white/10 bg-white/5 px-5 py-4 text-sm text-white/70">
              <p className="font-semibold text-white">যোগাযোগ</p>
              <p className="mt-1">{OFFICE_ADDRESS}</p>
              <p className="mt-1">WhatsApp: {WHATSAPP_DISPLAY}</p>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.08 }}
            className="rounded-[2rem] border border-gray-200 bg-[#f8f8fa] p-6 shadow-[0_20px_60px_-35px_rgba(26,26,46,0.5)] sm:p-8"
          >
            {submitted ? (
              <div className="flex h-full flex-col items-center justify-center py-10 text-center">
                <div className="mb-5 flex h-16 w-16 items-center justify-center rounded-full bg-primary text-2xl text-white">
                  ✓
                </div>
                <h3 className="font-['Oswald',sans-serif] text-2xl font-bold uppercase text-[#1a1a2e]">
                  আবেদন সম্পন্ন!
                </h3>
                <p className="mt-3 max-w-sm text-sm leading-relaxed text-gray-600">
                  আপনার তথ্য সফলভাবে জমা হয়েছে। শীঘ্রই Achieve Japan টিম আপনার সঙ্গে
                  যোগাযোগ করবে।
                </p>
                <button
                  type="button"
                  onClick={() => setSubmitted(false)}
                  className="mt-8 rounded-full bg-primary px-6 py-3 text-sm font-bold uppercase tracking-wider text-white transition hover:bg-primary-dark"
                >
                  আরেকটি আবেদন
                </button>
              </div>
            ) : (
              <form onSubmit={onSubmit} className="space-y-5">
                <div>
                  <label
                    htmlFor="lead-name"
                    className="mb-2 block text-sm font-bold text-[#1a1a2e]"
                  >
                    নাম <span className="text-primary">*</span>
                  </label>
                  <input
                    id="lead-name"
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => onChange("name", e.target.value)}
                    placeholder="আপনার পূর্ণ নাম"
                    className="w-full rounded-2xl border border-gray-200 bg-white px-4 py-3.5 text-[#1a1a2e] outline-none transition placeholder:text-gray-400 focus:border-primary focus:ring-2 focus:ring-primary/20"
                  />
                </div>

                <div>
                  <label
                    htmlFor="lead-phone"
                    className="mb-2 block text-sm font-bold text-[#1a1a2e]"
                  >
                    ফোন নাম্বার <span className="text-primary">*</span>
                  </label>
                  <input
                    id="lead-phone"
                    type="tel"
                    required
                    value={formData.phone}
                    onChange={(e) => onChange("phone", e.target.value)}
                    placeholder="01XXXXXXXXX"
                    className="w-full rounded-2xl border border-gray-200 bg-white px-4 py-3.5 text-[#1a1a2e] outline-none transition placeholder:text-gray-400 focus:border-primary focus:ring-2 focus:ring-primary/20"
                  />
                </div>

                <fieldset>
                  <legend className="mb-3 text-sm font-bold text-[#1a1a2e]">
                    আপনি কি JFT A2 / JLPT N4 পাশ করেছেন?{" "}
                    <span className="text-primary">*</span>
                  </legend>
                  <div className="grid grid-cols-2 gap-3">
                    {JLPT_PASS_OPTIONS.map((option) => {
                      const active = formData.jlptPass === option;
                      return (
                        <label
                          key={option}
                          className={`cursor-pointer rounded-2xl border px-4 py-3.5 text-center text-sm font-bold transition ${
                            active
                              ? "border-primary bg-primary text-white shadow-md shadow-primary/25"
                              : "border-gray-200 bg-white text-[#1a1a2e] hover:border-primary/40"
                          }`}
                        >
                          <input
                            type="radio"
                            name="jlptPass"
                            value={option}
                            checked={active}
                            onChange={() => onChange("jlptPass", option)}
                            className="sr-only"
                            required
                          />
                          {option}
                        </label>
                      );
                    })}
                  </div>
                </fieldset>

                <fieldset>
                  <legend className="mb-3 text-sm font-bold text-[#1a1a2e]">
                    আপনি SSW Construction Skills কোনটি পাশ করেছেন?{" "}
                    <span className="text-primary">*</span>
                  </legend>
                  <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                    {CONSTRUCTION_SKILL_OPTIONS.map((option) => {
                      const active = formData.constructionSkill === option;
                      return (
                        <label
                          key={option}
                          className={`cursor-pointer rounded-2xl border px-4 py-3.5 text-center text-sm font-bold transition ${
                            active
                              ? "border-primary bg-primary text-white shadow-md shadow-primary/25"
                              : "border-gray-200 bg-white text-[#1a1a2e] hover:border-primary/40"
                          }`}
                        >
                          <input
                            type="radio"
                            name="constructionSkill"
                            value={option}
                            checked={active}
                            onChange={() => onChange("constructionSkill", option)}
                            className="sr-only"
                            required
                          />
                          {option}
                        </label>
                      );
                    })}
                  </div>
                </fieldset>

                {error ? (
                  <p className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
                    {error}
                  </p>
                ) : null}

                <button
                  type="submit"
                  disabled={submitting}
                  className="w-full rounded-2xl bg-primary px-6 py-4 text-sm font-black uppercase tracking-wider text-white transition hover:bg-primary-dark disabled:cursor-not-allowed disabled:opacity-60"
                >
                  {submitting ? "পাঠানো হচ্ছে..." : "আবেদন সাবমিট করুন"}
                </button>

                <p className="text-center text-xs leading-relaxed text-gray-500">
                  Submit করলে আপনার ডেটা Google Form-এ সেভ হবে। প্রয়োজনে{" "}
                  <a
                    href={WHATSAPP_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-semibold text-primary hover:underline"
                  >
                    WhatsApp
                  </a>{" "}
                  করুন।
                </p>
              </form>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
}

export default function CarrierContent() {
  return (
    <main className="flex-1 min-h-screen bg-white">
      <Navbar />

      <section className="relative overflow-hidden bg-[#1a1a2e] pt-32 pb-16 lg:pt-40 lg:pb-20">
        <div className="absolute inset-0 z-0">
          <Image
            src="/carrier/cons.png"
            alt=""
            fill
            className="object-cover object-center opacity-30"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#1a1a2e]/75 via-[#1a1a2e]/88 to-[#1a1a2e]" />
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
              Japan Career Opportunity
            </motion.span>
            <motion.h1
              variants={fadeUp}
              className="mb-6 font-['Oswald',sans-serif] text-4xl font-black uppercase leading-[1.05] tracking-tight text-white sm:text-5xl lg:text-6xl"
            >
              জাপানে চাকরির সুযোগ
            </motion.h1>
            <motion.p
              variants={fadeUp}
              className="mb-4 text-xl font-semibold text-white/95 sm:text-2xl"
            >
              SSW Construction — Hokkaido-তে উচ্চ বেতনে কাজ
            </motion.p>
            <motion.p
              variants={fadeUp}
              className="mx-auto mb-8 max-w-2xl text-base leading-relaxed text-white/75 sm:text-lg"
            >
              Scaffolding Worker পদে ৫০টি সিট খোলা। বিস্তারিত বেতন, সুবিধা ও যোগ্যতা নিচের
              কার্ডে দেখুন।
            </motion.p>
            <motion.div variants={fadeUp} className="flex flex-wrap items-center justify-center gap-3">
              <a
                href="#registration"
                className="bg-primary px-7 py-3.5 text-sm font-bold uppercase tracking-wider text-white transition hover:bg-primary-dark"
              >
                Register Now
              </a>
            </motion.div>
          </motion.div>
        </div>
      </section>

      <section className="bg-[#f8f8fa] py-14 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <SswConstructionDropdown defaultOpen />
          </motion.div>
        </div>
      </section>

      <ConstructionLeadRegistrationForm />

      <section className="border-t border-gray-100 bg-[#f8f8fa] pb-14 pt-2">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="text-center text-sm text-gray-500">
            অফিসে চাকরির জন্য আবেদন করতে চাইলে দেখুন{" "}
            <Link href="/career" className="font-semibold text-primary hover:underline">
              Career — We Are Hiring
            </Link>
          </p>
        </div>
      </section>

      <Footer />
      <WhatsAppButton />
    </main>
  );
}
