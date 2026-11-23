"use client";

import { FormEvent, useState } from "react";
import { motion } from "framer-motion";
import Image from "next/image";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";
import { WHATSAPP_URL } from "@/lib/contact";
import {
  SSW_AGRI_FORM_FIELDS,
  emptySswAgricultureForm,
  isSswAgricultureFormComplete,
  submitSswAgricultureForm,
  type SswAgricultureFormValues,
} from "@/lib/ssw-agriculture-lead-form";

const POSTER = "/careers/ssw-agriculture-japan-poster.webp";
const HERO = "/careers/ssw-agriculture-japan-hero.webp";
const CAREER_EMAIL = "careeraj17@gmail.com";
const WHATSAPP_DISPLAY = "01581-401878";
const PHONE_DISPLAY = "01901-850570";
const PHONE_TEL = "+8801901850570";
const OFFICE_ADDRESS = "House # 11, Block-B, Banasree Main Road, Dhaka 1219";

const FACTS = [
  { label: "কর্মস্থল", value: "জাপানের বিভিন্ন অঞ্চল" },
  { label: "অনলাইন ইন্টারভিউ", value: "ডিসেম্বর ২০২৬-এর প্রথম সপ্তাহ" },
  { label: "সম্ভাব্য জাপান যাত্রা", value: "এপ্রিল–জুলাই ২০২৭" },
  {
    label: "কাজের সময়",
    value:
      "সকাল ৮:০০–বিকেল ৫:৩০ | বিরতি ১.৫ ঘণ্টা | দৈনিক ৮ ঘণ্টা | সপ্তাহে ৫ দিন | ওভারটাইমের সুযোগ",
  },
];

const SALARY = [
  { label: "ঘণ্টাপ্রতি", value: "¥১,১৮৮", note: "হোক্কাইডোর হার; অঞ্চলভেদে পরিবর্তনশীল" },
  { label: "আনুমানিক মাসিক বেতন", value: "¥২১৩,৮৪০" },
  { label: "আনুমানিক হাতে পাওয়া", value: "¥১৪৬,৩৩৩" },
  { label: "বাসা ভাড়া", value: "¥৩৫,০০০ / মাস" },
];

const WORK = [
  "ফসল চাষ ও পরিচর্যা",
  "টমেটো, মুলা, আলু সংগ্রহ ও বাছাই",
  "কৃষিপণ্য প্যাকেজিং",
  "জমির আগাছা পরিষ্কার",
  "প্রাসঙ্গিক SSW যোগ্যতা থাকলে Dairy Farm-এ দুধ দোহন, গরুকে খাবার দেওয়া ও গোয়ালঘর পরিষ্কার",
];

const REQUIREMENTS = [
  "বয়স ২০–৩৫, পুরুষ",
  "JLPT N4+",
  "কৃষিকাজের অভিজ্ঞতা",
  "International Driving License",
  "উচ্চতা ১৬০ সেমি+, ওজন সর্বোচ্চ ৮০ কেজি",
  "BMI ২০–২৫ (প্রায় ±১.৫)",
  "স্বাভাবিক বর্ণদৃষ্টি",
  "শেয়ারড আবাসন ও কর্মস্থল পরিবর্তনে প্রস্তুত থাকতে হবে",
];

const IMPORTANT = [
  "বছরে ২–৩ বার কর্মস্থল/বাসস্থান পরিবর্তন হতে পারে।",
  "ডিসেম্বর–মার্চ কৃষিকাজ কমে যেতে পারে; Building Cleaning কাজ নিশ্চিত নয়।",
  "কাজ না থাকলে সাময়িক বাংলাদেশে ফিরতে হতে পারে; Company একমুখী টিকিট বহন করবে।",
  "নির্দিষ্ট সাপ্তাহিক ছুটি নেই; শিফট ও আবহাওয়ার ওপর নির্ভর করবে।",
  "ব্যাংকের মাধ্যমে বেতন ও চুক্তি নবায়নের ব্যবস্থা।",
  "অন্য এজেন্সিতে পাসপোর্ট/ফাইল জমা বা আর্থিক লেনদেন থাকলে আবেদন না করার অনুরোধ।",
];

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

const inputClass =
  "w-full border border-gray-200 bg-white px-4 py-3.5 text-[#1a1a2e] outline-none transition placeholder:text-gray-400 focus:border-primary focus:ring-2 focus:ring-primary/20";

function scrollToRegistration() {
  document.getElementById("registration")?.scrollIntoView({
    behavior: "smooth",
    block: "start",
  });
}

function RegistrationForm() {
  const [formData, setFormData] = useState<SswAgricultureFormValues>(
    emptySswAgricultureForm
  );
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState("");

  const setValue = (key: string, value: string | string[]) => {
    setFormData((prev) => ({ ...prev, [key]: value }));
    setError("");
  };

  const toggleCheckbox = (key: string, option: string) => {
    const current = (formData[key] as string[]) ?? [];
    setValue(
      key,
      current.includes(option)
        ? current.filter((o) => o !== option)
        : [...current, option]
    );
  };

  const onSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!isSswAgricultureFormComplete(formData)) {
      setError("সবগুলো প্রয়োজনীয় ঘর পূরণ করুন।");
      return;
    }

    setSubmitting(true);
    setError("");
    try {
      await submitSswAgricultureForm(formData);
      // Meta Pixel Lead: fire once, only after a successful submission.
      if (typeof window !== "undefined" && typeof window.fbq === "function") {
        window.fbq("track", "Lead");
      }
      setSubmitted(true);
      setFormData(emptySswAgricultureForm());
    } catch {
      setError("সাবমিট করা যায়নি। আবার চেষ্টা করুন অথবা WhatsApp-এ যোগাযোগ করুন।");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section id="registration" className="scroll-mt-32 bg-white py-14 lg:scroll-mt-36 lg:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto grid max-w-5xl items-start gap-8 lg:grid-cols-[0.8fr_1.2fr]">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="bg-[#1a1a2e] p-8 text-white sm:p-10 lg:sticky lg:top-28"
          >
            <span className="inline-block bg-primary px-4 py-1.5 text-[11px] font-black uppercase tracking-[0.18em]">
              Registration
            </span>
            <h2 className="mt-5 font-['Oswald',sans-serif] text-3xl font-bold uppercase tracking-tight sm:text-4xl">
              Apply Now
            </h2>
            <p className="mt-3 font-['Oswald',sans-serif] text-2xl font-black uppercase tracking-tight text-primary sm:text-3xl">
              SSW Agriculture
            </p>
            <p className="mt-4 text-base leading-relaxed text-white/75">
              আগ্রহ থাকলে ফর্মটি সঠিক তথ্য দিয়ে পূরণ করুন। সাবমিট করলে আমাদের টিম
              আপনার তথ্য পাবে এবং যোগাযোগ করবে।
            </p>
            <div className="mt-8 border border-white/10 bg-white/5 px-5 py-4 text-sm text-white/70">
              <p className="font-semibold text-white">Contact</p>
              <p className="mt-1">WhatsApp: {WHATSAPP_DISPLAY}</p>
              <p className="mt-1">Call: {PHONE_DISPLAY}</p>
              <p className="mt-1">{CAREER_EMAIL}</p>
              <p className="mt-1">{OFFICE_ADDRESS}</p>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.08 }}
            className="border border-gray-200 bg-[#f8f8fa] p-6 shadow-[0_20px_60px_-35px_rgba(26,26,46,0.5)] sm:p-8"
          >
              <form onSubmit={onSubmit} className="space-y-5" noValidate>
                {SSW_AGRI_FORM_FIELDS.map((field) => {
                  const id = `ssw-agri-${field.key}`;
                  const label = (
                    <>
                      {field.label} <span className="text-primary">*</span>
                    </>
                  );

                  if (field.kind === "radio" || field.kind === "checkbox") {
                    const isCheckbox = field.kind === "checkbox";
                    const value = formData[field.key];
                    return (
                      <fieldset key={field.key}>
                        <legend className="mb-3 text-sm font-bold text-[#1a1a2e]">
                          {label}
                        </legend>
                        <div
                          className={`grid gap-3 ${
                            field.options.every((o) => o.length <= 14)
                              ? "grid-cols-2"
                              : "grid-cols-1"
                          }`}
                        >
                          {field.options.map((opt) => {
                            const active = isCheckbox
                              ? (value as string[]).includes(opt)
                              : value === opt;
                            return (
                              <button
                                key={opt}
                                type="button"
                                aria-pressed={active}
                                onClick={() =>
                                  isCheckbox
                                    ? toggleCheckbox(field.key, opt)
                                    : setValue(field.key, opt)
                                }
                                className={`border px-4 py-3.5 text-center text-sm font-bold transition ${
                                  active
                                    ? "border-primary bg-primary text-white shadow-md shadow-primary/25"
                                    : "border-gray-200 bg-white text-[#1a1a2e] hover:border-primary/40"
                                }`}
                              >
                                {opt}
                              </button>
                            );
                          })}
                        </div>
                      </fieldset>
                    );
                  }

                  return (
                    <div key={field.key}>
                      <label htmlFor={id} className="mb-2 block text-sm font-bold text-[#1a1a2e]">
                        {label}
                      </label>
                      <input
                        id={id}
                        type={field.kind === "number" ? "text" : field.kind}
                        inputMode={field.kind === "number" ? "numeric" : undefined}
                        value={formData[field.key] as string}
                        onChange={(e) => setValue(field.key, e.target.value)}
                        placeholder={"placeholder" in field ? field.placeholder : undefined}
                        className={inputClass}
                      />
                    </div>
                  );
                })}

                {error ? (
                  <p className="border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
                    {error}
                  </p>
                ) : null}

                <button
                  type="submit"
                  disabled={submitting}
                  className="w-full bg-primary px-6 py-4 text-sm font-black uppercase tracking-wider text-white transition hover:bg-primary-dark disabled:cursor-not-allowed disabled:opacity-60"
                >
                  {submitting ? "Submitting..." : "Submit Registration"}
                </button>
              </form>
          </motion.div>
        </div>
      </div>
      {submitted ? (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="ssw-agri-success-title"
          className="fixed inset-0 z-[100] flex items-center justify-center bg-[#1a1a2e]/80 px-4"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.92 }}
            animate={{ opacity: 1, scale: 1 }}
            className="w-full max-w-md bg-white p-8 text-center shadow-2xl"
          >
            <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-full bg-primary text-2xl text-white">
              ✓
            </div>
            <h3
              id="ssw-agri-success-title"
              className="font-['Oswald',sans-serif] text-2xl font-bold uppercase text-[#1a1a2e]"
            >
              Registration Done!
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-gray-600">
              আপনার রেজিস্ট্রেশন সফল হয়েছে। শীঘ্রই Achieve Japan টিম আপনার সঙ্গে
              যোগাযোগ করবে।
            </p>
            <button
              type="button"
              onClick={() => setSubmitted(false)}
              className="mt-8 w-full bg-primary px-6 py-3 text-sm font-bold uppercase tracking-wider text-white transition hover:bg-primary-dark"
            >
              Close
            </button>
          </motion.div>
        </div>
      ) : null}
    </section>
  );
}

export default function SswAgricultureContent() {
  return (
    <main className="flex min-h-screen flex-1 flex-col bg-white">
      <Navbar />

      <section className="relative overflow-hidden bg-[#1a1a2e] pt-32 pb-16 lg:pt-40 lg:pb-20">
        <div className="absolute inset-0 z-0">
          <Image src={HERO} alt="" fill className="object-cover opacity-35" priority />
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
              className="mb-4 inline-block bg-primary px-5 py-2 text-sm font-black uppercase tracking-[0.2em] text-white"
            >
              Now Hiring · HAKEN Company
            </motion.span>
            <motion.h1
              variants={fadeUp}
              className="mb-4 font-['Oswald',sans-serif] text-4xl font-black uppercase leading-[1.05] tracking-tight text-white sm:text-5xl lg:text-6xl"
            >
              Japan SSW Agriculture Job
            </motion.h1>
            <motion.p
              variants={fadeUp}
              className="mx-auto mb-8 max-w-2xl text-base leading-relaxed text-white/75 sm:text-lg"
            >
              জাপানে SSW Agriculture Job Opportunity — কৃষি ও Dairy Farm-এ কর্মী নিয়োগ।
            </motion.p>
            <motion.div variants={fadeUp} className="flex flex-wrap items-center justify-center gap-3">
              <a
                href="#registration"
                onClick={(e) => {
                  e.preventDefault();
                  scrollToRegistration();
                }}
                className="bg-primary px-7 py-3.5 text-sm font-bold uppercase tracking-wider text-white transition hover:bg-primary-dark"
              >
                Apply Now
              </a>
              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="border border-white/30 bg-white/10 px-7 py-3.5 text-sm font-bold uppercase tracking-wider text-white transition hover:bg-white/20"
              >
                WhatsApp
              </a>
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
            className="overflow-hidden border border-gray-100 bg-[#f8f8fa] lg:sticky lg:top-28"
          >
            <Image
              src={POSTER}
              alt="Achieve Japan SSW Agriculture and Dairy Farm job opportunity in Japan"
              width={1199}
              height={1312}
              className="h-auto w-full object-contain"
              priority
            />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.08 }}
            className="space-y-8"
          >
            <div>
              <p className="mb-2 text-sm font-bold uppercase tracking-[0.2em] text-primary">
                কৃষি ও Dairy Farm
              </p>
              <h2 className="mb-4 font-['Oswald',sans-serif] text-3xl font-bold tracking-tight text-secondary sm:text-4xl">
                জাপানে কৃষি ও দুগ্ধ খামারে কর্মী নিয়োগ
              </h2>
              <p className="leading-relaxed text-gray-600">
                জাপানের স্বনামধন্য HAKEN Company-এর অধীনে বিভিন্ন অঞ্চলে কৃষি ও দুগ্ধ
                খামারে কর্মী নিয়োগ দেওয়া হবে। Japan SSW Agriculture Job খুঁজছেন এবং
                প্রয়োজনীয় যোগ্যতা পূরণ করতে পারবেন—এমন প্রার্থীদের জন্য এটি গুরুত্বপূর্ণ সুযোগ।
              </p>
            </div>

            <dl className="grid gap-3 sm:grid-cols-2">
              {FACTS.map((f) => (
                <div key={f.label} className="border-l-4 border-primary bg-[#f8f8fa] px-5 py-4">
                  <dt className="text-xs font-bold uppercase tracking-wider text-primary">{f.label}</dt>
                  <dd className="mt-1 text-sm font-semibold text-secondary">{f.value}</dd>
                </div>
              ))}
            </dl>

            <div className="space-y-3 border-l-4 border-primary bg-[#f8f8fa] py-4 pl-5 pr-4 text-sm text-gray-700">
              <p className="font-semibold text-secondary">📩 যোগাযোগ — ACHIEVE JAPAN</p>
              <p>{OFFICE_ADDRESS}</p>
              <p>
                <span className="font-semibold text-secondary">Phone:</span>{" "}
                <a href={`tel:${PHONE_TEL}`} className="hover:text-primary">{PHONE_DISPLAY}</a>
              </p>
              <p>
                <span className="font-semibold text-secondary">WhatsApp:</span>{" "}
                <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">
                  {WHATSAPP_DISPLAY}
                </a>
              </p>
              <p>
                <span className="font-semibold text-secondary">Email:</span>{" "}
                <a href={`mailto:${CAREER_EMAIL}`} className="text-primary hover:underline">{CAREER_EMAIL}</a>
              </p>
            </div>

            <a
              href="#registration"
              onClick={(e) => {
                e.preventDefault();
                scrollToRegistration();
              }}
              className="inline-block bg-primary px-7 py-3.5 text-sm font-bold uppercase tracking-wider text-white transition hover:bg-primary-dark"
            >
              Apply Now
            </a>
          </motion.div>
        </div>
      </section>

      <section className="bg-[#f8f8fa] py-14 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="mb-6 font-['Oswald',sans-serif] text-3xl font-bold uppercase tracking-tight text-secondary">
            কাজের ধরন
          </h2>
          <ul className="grid gap-3 sm:grid-cols-2">
            {WORK.map((item) => (
              <li key={item} className="flex gap-3 border-b border-gray-200/80 bg-white px-5 py-4 text-gray-800">
                <span className="mt-0.5 shrink-0 font-bold text-primary">✔</span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="bg-white py-14 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="mb-6 font-['Oswald',sans-serif] text-3xl font-bold uppercase tracking-tight text-secondary">
            বেতন ও সুবিধা
          </h2>
          <dl className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {SALARY.map((s) => (
              <div key={s.label} className="bg-[#1a1a2e] px-5 py-4 text-white">
                <dt className="text-xs font-bold uppercase tracking-wider text-white/60">{s.label}</dt>
                <dd className="mt-1 font-['Oswald',sans-serif] text-2xl font-bold">{s.value}</dd>
                {s.note ? <p className="mt-1 text-xs text-white/60">{s.note}</p> : null}
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="bg-[#f8f8fa] py-14 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="mb-6 font-['Oswald',sans-serif] text-3xl font-bold uppercase tracking-tight text-secondary">
            আবেদনের যোগ্যতা
          </h2>
          <ul className="grid gap-3 sm:grid-cols-2">
            {REQUIREMENTS.map((item) => (
              <li key={item} className="flex gap-3 border-b border-gray-200/80 bg-white px-5 py-4 text-gray-800">
                <span className="mt-0.5 shrink-0 font-bold text-primary">✔</span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="bg-white py-14 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="mb-6 font-['Oswald',sans-serif] text-3xl font-bold uppercase tracking-tight text-secondary">
            বাধ্যতামূলক SSW
          </h2>
          <div className="border border-primary/20 bg-primary/5 p-6">
            <p className="mb-3 text-gray-700">জাপানে যাওয়ার আগে ২টি যোগ্যতা লাগবে:</p>
            <ol className="mb-3 list-decimal space-y-1 pl-6 font-semibold text-secondary">
              <li>SSW Agriculture</li>
              <li>SSW Building Cleaning</li>
            </ol>
            <p className="text-sm text-gray-600">
              Building Cleaning পরীক্ষায় মার্চ ২০২৭-এর মধ্যে উত্তীর্ণ হতে হবে। পরীক্ষার ফি,
              যাতায়াত ও সনদ খরচ প্রার্থীর নিজস্ব।
            </p>
          </div>
        </div>
      </section>

      <section className="bg-[#f8f8fa] py-14 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="mb-6 font-['Oswald',sans-serif] text-3xl font-bold uppercase tracking-tight text-secondary">
            গুরুত্বপূর্ণ তথ্য
          </h2>
          <ul className="grid gap-3 sm:grid-cols-2">
            {IMPORTANT.map((item) => (
              <li key={item} className="flex gap-3 border-b border-gray-200/80 bg-white px-5 py-4 text-gray-800">
                <span className="mt-0.5 shrink-0 font-bold text-primary">!</span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <RegistrationForm />

      <Footer />
      <WhatsAppButton />
    </main>
  );
}
