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
  CAREGIVER_EDUCATION_OPTIONS,
  CAREGIVER_JAPANESE_INTEREST_OPTIONS,
  EMPTY_CAREGIVER_FORM,
  submitCaregiverForm,
  type CaregiverFormValues,
} from "@/lib/caregiver-lead-form";

const JOB_IMAGE = "/job/ssw-caregiver-female-scholarship.webp";
const WHATSAPP_DISPLAY = "01581-401878";
const PHONE_DISPLAY = "01901-850570";
const PHONE_TEL = "+8801901850570";
const OFFICE_ADDRESS =
  "House 11 (2nd Floor), Block-B, Main Road, Banasree, Rampura, Dhaka";

function scrollToRegistration() {
  document.getElementById("registration")?.scrollIntoView({
    behavior: "smooth",
    block: "start",
  });
}

const WHY_CAREGIVER = [
  "নিরাপদ ও সম্মানজনক কর্মপরিবেশ",
  "জাপানে স্থিতিশীল চাকরির সুযোগ",
  "আন্তর্জাতিক মানের কাজের অভিজ্ঞতা",
  "দক্ষতা বৃদ্ধি ও ক্যারিয়ার উন্নয়নের সুযোগ",
  "ভবিষ্যতে দীর্ঘমেয়াদে জাপানে থাকার পথ তৈরি করার সম্ভাবনা",
];

const SALARY_BENEFITS = [
  "মাসিক বেতন সাধারণত ¥180,000 – ¥250,000+ (কোম্পানি, এলাকা ও অভিজ্ঞতা অনুযায়ী পরিবর্তন হতে পারে)",
  "ওভারটাইম ও বিভিন্ন অ্যালাউন্সের সুযোগ",
  "Health Insurance সুবিধা",
  "Social Insurance সুবিধা",
  "Paid Leave এবং অন্যান্য কর্মী সুবিধা",
  "অভিজ্ঞতার সাথে বেতন বৃদ্ধির সুযোগ",
];

const ELIGIBILITY = [
  "ন্যূনতম SSC পাস",
  "বয়স কমপক্ষে ১৮ বছর",
  "JLPT N4 অথবা JFT-Basic (A2) উত্তীর্ণ",
  "Caregiver Skills Evaluation Test পাস",
  "Caregiver Japanese Language Evaluation Test পাস",
  "জাপানি প্রতিষ্ঠানের Job Offer",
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

function RegistrationForm() {
  const [formData, setFormData] = useState<CaregiverFormValues>(EMPTY_CAREGIVER_FORM);
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState("");

  const onChange = (field: keyof CaregiverFormValues, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    setError("");
  };

  const onSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (
      !formData.name.trim() ||
      !formData.age.trim() ||
      !formData.phone.trim() ||
      !formData.education ||
      !formData.japaneseInterest ||
      !formData.district.trim()
    ) {
      setError("সবগুলো প্রয়োজনীয় ঘর পূরণ করুন।");
      return;
    }

    setSubmitting(true);
    setError("");
    try {
      await submitCaregiverForm(formData);
      setSubmitted(true);
      setFormData(EMPTY_CAREGIVER_FORM);
    } catch {
      setError("সাবমিট করা যায়নি। আবার চেষ্টা করুন অথবা WhatsApp-এ যোগাযোগ করুন।");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section id="registration" className="scroll-mt-32 bg-white py-14 lg:scroll-mt-36 lg:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto grid max-w-5xl items-stretch gap-8 lg:grid-cols-[1.05fr_0.95fr]">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="bg-[#1a1a2e] p-8 text-white sm:p-10"
          >
            <span className="inline-block bg-primary px-4 py-1.5 text-[11px] font-black uppercase tracking-[0.18em]">
              Free Registration
            </span>
            <h2 className="mt-5 font-['Oswald',sans-serif] text-3xl font-bold uppercase tracking-tight sm:text-4xl">
              Register Now
            </h2>
            <p className="mt-3 font-['Oswald',sans-serif] text-3xl font-black uppercase tracking-tight text-primary sm:text-4xl lg:text-5xl">
              Female Only
            </p>
            <p className="mt-4 text-base leading-relaxed text-white/75">
              SSW Caregiver ৫০% Scholarship-এ আগ্রহ থাকলে ফর্মটি পূরণ করুন। সাবমিট
              করলে আমাদের টিম আপনার তথ্য পাবে।
            </p>
            <ul className="mt-8 space-y-4 text-sm text-white/85">
              {[
                "পুরো নাম, বয়স ও মোবাইল / WhatsApp দিন",
                "শিক্ষাগত যোগ্যতা সিলেক্ট করুন",
                "জাপানি ভাষা শিখতে আগ্রহী কিনা জানান",
                "জেলা লিখুন — টিম শীঘ্রই যোগাযোগ করবে",
              ].map((item) => (
                <li key={item} className="flex gap-3">
                  <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-primary text-xs font-black">
                    ✓
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            <div className="mt-10 border border-white/10 bg-white/5 px-5 py-4 text-sm text-white/70">
              <p className="font-semibold text-white">Contact</p>
              <p className="mt-1">WhatsApp: {WHATSAPP_DISPLAY}</p>
              <p className="mt-1">Call: {PHONE_DISPLAY}</p>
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
            {submitted ? (
              <div className="flex h-full flex-col items-center justify-center py-10 text-center">
                <div className="mb-5 flex h-16 w-16 items-center justify-center rounded-full bg-primary text-2xl text-white">
                  ✓
                </div>
                <h3 className="font-['Oswald',sans-serif] text-2xl font-bold uppercase text-[#1a1a2e]">
                  Form Submitted!
                </h3>
                <p className="mt-3 max-w-sm text-sm leading-relaxed text-gray-600">
                  আপনার রেজিস্ট্রেশন সফল হয়েছে। শীঘ্রই Achieve Japan টিম আপনার সঙ্গে
                  যোগাযোগ করবে।
                </p>
                <button
                  type="button"
                  onClick={() => setSubmitted(false)}
                  className="mt-8 bg-primary px-6 py-3 text-sm font-bold uppercase tracking-wider text-white transition hover:bg-primary-dark"
                >
                  Submit another
                </button>
              </div>
            ) : (
              <form onSubmit={onSubmit} className="space-y-5" noValidate>
                <div>
                  <label
                    htmlFor="cg-name"
                    className="mb-2 block text-sm font-bold text-[#1a1a2e]"
                  >
                    আপনার পুরো নাম <span className="text-primary">*</span>
                  </label>
                  <input
                    id="cg-name"
                    type="text"
                    value={formData.name}
                    onChange={(e) => onChange("name", e.target.value)}
                    placeholder="আপনার পূর্ণ নাম"
                    className="w-full border border-gray-200 bg-white px-4 py-3.5 text-[#1a1a2e] outline-none transition placeholder:text-gray-400 focus:border-primary focus:ring-2 focus:ring-primary/20"
                  />
                </div>

                <div>
                  <label
                    htmlFor="cg-age"
                    className="mb-2 block text-sm font-bold text-[#1a1a2e]"
                  >
                    বয়স <span className="text-primary">*</span>
                  </label>
                  <input
                    id="cg-age"
                    type="text"
                    inputMode="numeric"
                    value={formData.age}
                    onChange={(e) => onChange("age", e.target.value)}
                    placeholder="যেমন: ২২"
                    className="w-full border border-gray-200 bg-white px-4 py-3.5 text-[#1a1a2e] outline-none transition placeholder:text-gray-400 focus:border-primary focus:ring-2 focus:ring-primary/20"
                  />
                </div>

                <div>
                  <label
                    htmlFor="cg-phone"
                    className="mb-2 block text-sm font-bold text-[#1a1a2e]"
                  >
                    মোবাইল / WhatsApp নম্বর <span className="text-primary">*</span>
                  </label>
                  <input
                    id="cg-phone"
                    type="tel"
                    value={formData.phone}
                    onChange={(e) => onChange("phone", e.target.value)}
                    placeholder="01XXXXXXXXX"
                    className="w-full border border-gray-200 bg-white px-4 py-3.5 text-[#1a1a2e] outline-none transition placeholder:text-gray-400 focus:border-primary focus:ring-2 focus:ring-primary/20"
                  />
                </div>

                <fieldset>
                  <legend className="mb-3 text-sm font-bold text-[#1a1a2e]">
                    শিক্ষাগত যোগ্যতা <span className="text-primary">*</span>
                  </legend>
                  <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                    {CAREGIVER_EDUCATION_OPTIONS.map((option) => {
                      const active = formData.education === option;
                      return (
                        <button
                          key={option}
                          type="button"
                          onClick={() => onChange("education", option)}
                          className={`border px-4 py-3.5 text-center text-sm font-bold transition ${
                            active
                              ? "border-primary bg-primary text-white shadow-md shadow-primary/25"
                              : "border-gray-200 bg-white text-[#1a1a2e] hover:border-primary/40"
                          }`}
                        >
                          {option}
                        </button>
                      );
                    })}
                  </div>
                </fieldset>

                <fieldset>
                  <legend className="mb-3 text-sm font-bold text-[#1a1a2e]">
                    জাপানি ভাষা শিখতে আগ্রহী?{" "}
                    <span className="text-primary">*</span>
                  </legend>
                  <div className="grid grid-cols-2 gap-3">
                    {CAREGIVER_JAPANESE_INTEREST_OPTIONS.map((option) => {
                      const active = formData.japaneseInterest === option;
                      return (
                        <button
                          key={option}
                          type="button"
                          onClick={() => onChange("japaneseInterest", option)}
                          className={`border px-4 py-3.5 text-center text-sm font-bold transition ${
                            active
                              ? "border-primary bg-primary text-white shadow-md shadow-primary/25"
                              : "border-gray-200 bg-white text-[#1a1a2e] hover:border-primary/40"
                          }`}
                        >
                          {option}
                        </button>
                      );
                    })}
                  </div>
                </fieldset>

                <div>
                  <label
                    htmlFor="cg-district"
                    className="mb-2 block text-sm font-bold text-[#1a1a2e]"
                  >
                    আপনার জেলা <span className="text-primary">*</span>
                  </label>
                  <input
                    id="cg-district"
                    type="text"
                    value={formData.district}
                    onChange={(e) => onChange("district", e.target.value)}
                    placeholder="যেমন: ঢাকা"
                    className="w-full border border-gray-200 bg-white px-4 py-3.5 text-[#1a1a2e] outline-none transition placeholder:text-gray-400 focus:border-primary focus:ring-2 focus:ring-primary/20"
                  />
                </div>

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
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
}

export default function CaregiverContent() {
  useEffect(() => {
    if (window.location.hash !== "#registration") return;
    // wait a tick so layout + images settle
    const t = window.setTimeout(scrollToRegistration, 80);
    return () => window.clearTimeout(t);
  }, []);

  return (
    <main className="flex min-h-screen flex-1 flex-col bg-white">
      <Navbar />

      <section className="relative overflow-hidden bg-[#1a1a2e] pt-32 pb-16 lg:pt-40 lg:pb-20">
        <div className="absolute inset-0 z-0">
          <Image
            src={JOB_IMAGE}
            alt=""
            fill
            className="object-cover object-top opacity-35"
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
              className="mb-4 inline-block bg-primary px-5 py-2 text-sm font-black uppercase tracking-[0.2em] text-white"
            >
              50% Scholarship · Limited Time
            </motion.span>
            <motion.p
              variants={fadeUp}
              className="mb-4 text-sm font-bold uppercase tracking-[0.25em] text-white/70"
            >
              For Female Candidates
            </motion.p>
            <motion.h1
              variants={fadeUp}
              className="mb-5 font-['Oswald',sans-serif] text-4xl font-black uppercase leading-[1.05] tracking-tight text-white sm:text-5xl lg:text-6xl"
            >
              Build Your Caregiver Career in Japan
            </motion.h1>
            <motion.p
              variants={fadeUp}
              className="mx-auto mb-8 max-w-2xl text-base leading-relaxed text-white/75 sm:text-lg"
            >
              Achieve Japan নিয়ে এসেছে Female প্রার্থীদের জন্য SSW Caregiver Japanese
              Language Course-এ ৫০% Scholarship!
            </motion.p>
            <motion.div
              variants={fadeUp}
              className="flex flex-wrap items-center justify-center gap-3"
            >
              <a
                href="#registration"
                onClick={(e) => {
                  e.preventDefault();
                  scrollToRegistration();
                }}
                className="bg-primary px-7 py-3.5 text-sm font-bold uppercase tracking-wider text-white transition hover:bg-primary-dark"
              >
                Register Now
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
              alt="Achieve Japan SSW Caregiver 50% scholarship for female candidates"
              width={1200}
              height={1500}
              className="h-auto w-full object-contain"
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
              SSW Caregiver Course
            </p>
            <h2 className="mb-4 font-['Oswald',sans-serif] text-3xl font-bold uppercase tracking-tight text-secondary sm:text-4xl">
              ৫০% Scholarship
            </h2>
            <p className="mb-4 leading-relaxed text-gray-600">
              আপনার জাপানে Caregiver হিসেবে ক্যারিয়ার গড়ার স্বপ্নকে আরও সহজ করতে
              Achieve Japan নিয়ে এসেছে বিশেষ সুযোগ।
            </p>
            <p className="mb-6 leading-relaxed text-gray-600">
              Female Candidates-এর জন্য SSW Caregiver Japanese Language Course-এ
              পাচ্ছেন ৫০% Scholarship! জাপানে বর্তমানে দক্ষ Caregiver-এর চাহিদা অনেক
              বেশি। বিশেষ করে যারা মানুষের সেবা করতে আগ্রহী, তাদের জন্য SSW Caregiver
              একটি নিরাপদ, সম্মানজনক এবং ভবিষ্যৎ সম্ভাবনাময় ক্যারিয়ার পথ।
            </p>
            <div className="mb-6 border border-primary/20 bg-primary/5 px-5 py-4 text-sm font-semibold text-secondary">
              Limited Time Offer — দেরি না করে আজই যোগাযোগ করুন
            </div>
            <div className="space-y-3 border-l-4 border-primary bg-[#f8f8fa] py-4 pl-5 pr-4 text-sm text-gray-700">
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
                  className="text-primary hover:underline"
                >
                  {WHATSAPP_DISPLAY}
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
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="mb-3 font-['Oswald',sans-serif] text-3xl font-bold uppercase tracking-tight text-secondary">
            কেন একজন নারী SSW Caregiver?
          </h2>
          <p className="mb-8 max-w-2xl text-gray-600">
            জাপানে Caregiver হিসেবে যেতে চাইলে এই পথগুলো কেন উপযোগী
          </p>
          <ul className="grid gap-3 sm:grid-cols-2">
            {WHY_CAREGIVER.map((item) => (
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
      </section>

      <section className="bg-white py-14 lg:py-20">
        <div className="mx-auto grid max-w-7xl gap-12 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
          <div>
            <h2 className="mb-6 font-['Oswald',sans-serif] text-3xl font-bold uppercase tracking-tight text-secondary">
              বেতন ও সুবিধা
            </h2>
            <ul className="space-y-3">
              {SALARY_BENEFITS.map((item) => (
                <li
                  key={item}
                  className="border-l-4 border-primary bg-[#f8f8fa] px-5 py-4 text-gray-800"
                >
                  {item}
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h2 className="mb-6 font-['Oswald',sans-serif] text-3xl font-bold uppercase tracking-tight text-secondary">
              প্রয়োজনীয় যোগ্যতা
            </h2>
            <ul className="space-y-3">
              {ELIGIBILITY.map((item) => (
                <li
                  key={item}
                  className="flex gap-3 bg-[#f8f8fa] px-5 py-4 text-gray-800"
                >
                  <span className="font-bold text-primary">✔</span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            <p className="mt-6 text-sm text-gray-600">
              Guidance for JLPT N4 / JFT-Basic — Achieve Japan-এ প্রস্তুতি শুরু করুন।
            </p>
          </div>
        </div>
      </section>

      <section className="bg-[#f8f8fa] py-14 lg:py-20">
        <div className="mx-auto max-w-3xl px-4 text-center sm:px-6 lg:px-8">
          <h2 className="mb-4 font-['Oswald',sans-serif] text-3xl font-bold uppercase tracking-tight text-secondary">
            ভবিষ্যতে PR-এর সুযোগ
          </h2>
          <p className="leading-relaxed text-gray-600">
            SSW Caregiver হিসেবে কাজের অভিজ্ঞতা অর্জন করে এবং প্রয়োজনীয় দক্ষতা ও
            যোগ্যতা অর্জনের মাধ্যমে ভবিষ্যতে দীর্ঘমেয়াদি জাপান রেসিডেন্সির সুযোগ তৈরি
            হতে পারে। Certified Care Worker-এর মতো উচ্চতর যোগ্যতা অর্জন করলে
            ক্যারিয়ারের আরও উন্নত পথ উন্মুক্ত হয়।
          </p>
        </div>
      </section>

      <RegistrationForm />

      <Footer />
      <WhatsAppButton />
    </main>
  );
}
