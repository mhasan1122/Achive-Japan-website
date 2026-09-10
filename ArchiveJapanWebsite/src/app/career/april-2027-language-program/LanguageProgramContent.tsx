"use client";

import { FormEvent, useState } from "react";
import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";
import { WHATSAPP_URL } from "@/lib/contact";
import {
  EMPTY_LANGUAGE_PROGRAM_FORM,
  LANGUAGE_PROGRAM_INTAKE_OPTIONS,
  LANGUAGE_PROGRAM_LEVEL_OPTIONS,
  submitLanguageProgramForm,
  type LanguageProgramFormValues,
} from "@/lib/language-program-lead-form";

const JOB_IMAGE = "/job/april-2027-japan-language-program-kobe-ibaraki.jpeg";
const WHATSAPP_DISPLAY = "01581-401878";
const PHONE_DISPLAY = "01901-850570";
const PHONE_TEL = "+8801901850570";
const OFFICE_ADDRESS =
  "House 11 (2nd Floor), Block-B, Main Road, Banasree, Rampura, Dhaka";

const WHY_PROGRAM = [
  "২ বছরের Japanese Language Course",
  "April 2027 Intake",
  "Kobe City, Hyogo অথবা Ibaraki Prefecture",
  "Japan Student Visa Processing Guidance",
  "Admission & Document Preparation Support",
  "Interview Preparation & Guidance",
];

const SPECIAL_BENEFITS = [
  "COE (Certificate of Eligibility) ইস্যু হওয়া বা না আসা পর্যন্ত আমাদের কোনো সার্ভিস চার্জ দিতে হবে না।",
  "সফলভাবে নির্বাচিত জাপানগামী শিক্ষার্থীদের জন্য বাংলাদেশ সরকারের পক্ষ থেকে ১০ লাখ টাকা পর্যন্ত অর্থ সহায়তা/ঋণের সুযোগ রয়েছে।",
];

const ELIGIBILITY = [
  "বাংলাদেশি শিক্ষার্থী",
  "ন্যূনতম HSC / High School বা সমমান পাস",
  "JLPT N5 পাস",
  "জাপানে পড়াশোনা করার প্রকৃত আগ্রহ থাকতে হবে",
  "পূর্বে জাপানি ভিসার জন্য আবেদন করেননি—এমন শিক্ষার্থীদের অগ্রাধিকার",
];

const DOCUMENTS = [
  "Student Information / CV",
  "Educational Certificates",
  "Passport",
  "Sponsor-এর নাম ও শিক্ষার্থীর সঙ্গে সম্পর্ক",
  "JLPT N5 Certificate (যদি থাকে)",
];

function RegistrationForm() {
  const [formData, setFormData] = useState<LanguageProgramFormValues>(
    EMPTY_LANGUAGE_PROGRAM_FORM
  );
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState("");

  const onChange = (field: keyof LanguageProgramFormValues, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    setError("");
  };

  const onSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (
      !formData.name.trim() ||
      !formData.phone.trim() ||
      !formData.languageLevel ||
      !formData.intake
    ) {
      setError("সবগুলো প্রয়োজনীয় ঘর পূরণ করুন।");
      return;
    }

    setSubmitting(true);
    setError("");
    try {
      await submitLanguageProgramForm(formData);
      setSubmitted(true);
      setFormData(EMPTY_LANGUAGE_PROGRAM_FORM);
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
            className="bg-[#1a1a2e] p-8 text-white sm:p-10"
          >
            <span className="inline-block bg-primary px-4 py-1.5 text-[11px] font-black uppercase tracking-[0.18em]">
              Eligibility Check
            </span>
            <h2 className="mt-5 font-['Oswald',sans-serif] text-3xl font-bold uppercase tracking-tight sm:text-4xl">
              Admission Interest Form
            </h2>
            <p className="mt-4 text-base leading-relaxed text-white/75">
              April 2027 Japan Language Program-এ আগ্রহ থাকলে ফর্মটি পূরণ করুন।
              সাবমিট করলে তথ্য আমাদের Google Form-এ জমা হবে।
            </p>
            <ul className="mt-8 space-y-4 text-sm text-white/85">
              {[
                "নাম ও মোবাইল নাম্বার দিন",
                "Japanese Language Level সিলেক্ট করুন",
                "পছন্দের Intake জানান",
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
                  আপনার তথ্য সফলভাবে Google Form-এ জমা হয়েছে। শীঘ্রই Achieve Japan
                  টিম আপনার সঙ্গে যোগাযোগ করবে।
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
                    htmlFor="lp-name"
                    className="mb-2 block text-sm font-bold text-[#1a1a2e]"
                  >
                    আপনার নাম <span className="text-primary">*</span>
                  </label>
                  <input
                    id="lp-name"
                    type="text"
                    value={formData.name}
                    onChange={(e) => onChange("name", e.target.value)}
                    placeholder="আপনার পূর্ণ নাম"
                    className="w-full border border-gray-200 bg-white px-4 py-3.5 text-[#1a1a2e] outline-none transition placeholder:text-gray-400 focus:border-primary focus:ring-2 focus:ring-primary/20"
                  />
                </div>

                <div>
                  <label
                    htmlFor="lp-phone"
                    className="mb-2 block text-sm font-bold text-[#1a1a2e]"
                  >
                    মোবাইল নাম্বার <span className="text-primary">*</span>
                  </label>
                  <input
                    id="lp-phone"
                    type="tel"
                    value={formData.phone}
                    onChange={(e) => onChange("phone", e.target.value)}
                    placeholder="01XXXXXXXXX"
                    className="w-full border border-gray-200 bg-white px-4 py-3.5 text-[#1a1a2e] outline-none transition placeholder:text-gray-400 focus:border-primary focus:ring-2 focus:ring-primary/20"
                  />
                </div>

                <fieldset>
                  <legend className="mb-3 text-sm font-bold text-[#1a1a2e]">
                    আপনার Japanese Language Level কোনটি?{" "}
                    <span className="text-primary">*</span>
                  </legend>
                  <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                    {LANGUAGE_PROGRAM_LEVEL_OPTIONS.map((option) => {
                      const active = formData.languageLevel === option;
                      return (
                        <button
                          key={option}
                          type="button"
                          onClick={() => onChange("languageLevel", option)}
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
                    আপনি কোন Intake-এ জাপানে যেতে চান?{" "}
                    <span className="text-primary">*</span>
                  </legend>
                  <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                    {LANGUAGE_PROGRAM_INTAKE_OPTIONS.map((option) => {
                      const active = formData.intake === option;
                      return (
                        <button
                          key={option}
                          type="button"
                          onClick={() => onChange("intake", option)}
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
                  {submitting ? "Submitting..." : "Check Eligibility"}
                </button>
              </form>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
}

export default function LanguageProgramContent() {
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
          <div className="mx-auto max-w-4xl text-center">
            <span className="mb-6 inline-block bg-primary px-5 py-2 text-sm font-black uppercase tracking-[0.2em] text-white">
              Admission Open
            </span>
            <h1 className="mb-4 font-['Oswald',sans-serif] text-4xl font-black uppercase leading-[1.05] tracking-tight text-white sm:text-5xl lg:text-6xl">
              April 2027 Session
            </h1>
            <p className="mb-3 text-xl font-semibold text-white/95 sm:text-2xl">
              জাপানে পড়াশোনার স্বপ্ন দেখছেন?
            </p>
            <p className="mx-auto mb-8 max-w-2xl text-base leading-relaxed text-white/75 sm:text-lg">
              JLPT N5 পাস করেছেন? Kobe City অথবা Ibaraki Prefecture-এ ২ বছরের
              Japanese Language Course-এর জন্য এখনই প্রস্তুতি শুরু করুন।
            </p>
            <div className="flex flex-wrap items-center justify-center gap-3">
              <a
                href="#registration"
                className="bg-primary px-7 py-3.5 text-sm font-bold uppercase tracking-wider text-white transition hover:bg-primary-dark"
              >
                Check Your Eligibility
              </a>
              <Link
                href="/career"
                className="border border-white/30 bg-white/10 px-7 py-3.5 text-sm font-bold uppercase tracking-wider text-white transition hover:bg-white/20"
              >
                All Openings
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="border-b border-gray-100 bg-white py-14 lg:py-20">
        <div className="mx-auto grid max-w-7xl items-start gap-10 px-4 sm:px-6 lg:grid-cols-2 lg:gap-12 lg:px-8">
          <div className="overflow-hidden border border-gray-100 bg-[#f8f8fa]">
            <Image
              src={JOB_IMAGE}
              alt="April 2027 Japan Language Program — Kobe and Ibaraki"
              width={1200}
              height={900}
              className="h-auto w-full object-cover"
              priority
            />
          </div>

          <div>
            <p className="mb-2 text-sm font-bold uppercase tracking-[0.2em] text-primary">
              Japanese Language Program
            </p>
            <h2 className="mb-4 font-['Oswald',sans-serif] text-3xl font-bold uppercase tracking-tight text-secondary sm:text-4xl">
              Kobe • Ibaraki
            </h2>
            <p className="mb-6 leading-relaxed text-gray-600">
              আপনি কি JLPT N5 পাস করেছেন এবং জাপানে গিয়ে Japanese Language
              Program-এ পড়াশোনা করতে চান? তাহলে এখন থেকেই প্রস্তুতি শুরু করতে
              পারেন।
            </p>
            <div className="mb-6 border border-amber-200 bg-amber-50 px-5 py-4 text-sm font-semibold text-amber-950">
              Before COE letter — No Service Charge
            </div>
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
                <span className="font-semibold text-secondary">Call:</span>{" "}
                <a href={`tel:${PHONE_TEL}`} className="hover:text-primary">
                  {PHONE_DISPLAY}
                </a>
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-[#f8f8fa] py-14 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="mb-8 font-['Oswald',sans-serif] text-3xl font-bold uppercase tracking-tight text-secondary">
            কেন এই প্রোগ্রাম?
          </h2>
          <ul className="grid gap-3 sm:grid-cols-2">
            {WHY_PROGRAM.map((item) => (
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
              বিশেষ সুবিধা
            </h2>
            <ul className="space-y-4">
              {SPECIAL_BENEFITS.map((item) => (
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
              Study Location
            </h2>
            <div className="space-y-4">
              <div className="border border-gray-100 bg-[#f8f8fa] px-5 py-4">
                <p className="font-semibold text-secondary">
                  Kobe City, Hyogo Prefecture
                </p>
                <p className="mt-2 text-sm leading-relaxed text-gray-600">
                  আন্তর্জাতিক পরিবেশ, উন্নত জীবনযাত্রা এবং Kansai অঞ্চলের বিভিন্ন
                  শহরের সঙ্গে সহজ যোগাযোগের সুবিধা।
                </p>
              </div>
              <div className="border border-gray-100 bg-[#f8f8fa] px-5 py-4">
                <p className="font-semibold text-secondary">
                  Ibaraki Prefecture (Near Tokyo)
                </p>
                <p className="mt-2 text-sm leading-relaxed text-gray-600">
                  Tokyo-এর কাছাকাছি, তুলনামূলক শান্ত পরিবেশ এবং জাপানের বাস্তব
                  জীবন ও সংস্কৃতির সঙ্গে পরিচিত হওয়ার সুযোগ।
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-[#f8f8fa] py-14 lg:py-20">
        <div className="mx-auto grid max-w-7xl gap-12 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
          <div>
            <h2 className="mb-6 font-['Oswald',sans-serif] text-3xl font-bold uppercase tracking-tight text-secondary">
              কারা আবেদন করতে পারবেন?
            </h2>
            <ul className="space-y-3">
              {ELIGIBILITY.map((item) => (
                <li
                  key={item}
                  className="flex gap-3 bg-white px-5 py-4 text-gray-800"
                >
                  <span className="font-bold text-primary">✔</span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h2 className="mb-6 font-['Oswald',sans-serif] text-3xl font-bold uppercase tracking-tight text-secondary">
              প্রাথমিক Interview ডকুমেন্ট
            </h2>
            <ul className="space-y-3">
              {DOCUMENTS.map((item, i) => (
                <li key={item} className="flex gap-4 bg-white px-5 py-4 text-gray-800">
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center bg-primary text-sm font-bold text-white">
                    {i + 1}
                  </span>
                  <span className="pt-1">{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <RegistrationForm />

      <Footer />
      <WhatsAppButton />
    </main>
  );
}
