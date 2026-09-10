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
  AVIATION_INSTRUCTOR_FORM_VIEW,
  AVIATION_SKILLS_PASSED_OPTIONS,
  EMPTY_AVIATION_INSTRUCTOR_FORM,
  LANGUAGE_QUALIFICATION_OPTIONS,
  submitAviationInstructorForm,
  type AviationInstructorFormValues,
} from "@/lib/aviation-instructor-lead-form";

const JOB_IMAGE =
  "/job/ssw-aviation-instructor-japan-recruitment-achieve-japan.png";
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

function RegistrationForm() {
  const [formData, setFormData] = useState<AviationInstructorFormValues>(
    EMPTY_AVIATION_INSTRUCTOR_FORM
  );
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState("");

  const onChange = (field: keyof AviationInstructorFormValues, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    setError("");
  };

  const onSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (
      !formData.name.trim() ||
      !formData.phone.trim() ||
      !formData.languageQualification ||
      !formData.aviationSkillsPassed
    ) {
      setError("সবগুলো প্রয়োজনীয় ঘর পূরণ করুন।");
      return;
    }

    setSubmitting(true);
    setError("");
    try {
      await submitAviationInstructorForm(formData);
      setSubmitted(true);
      setFormData(EMPTY_AVIATION_INSTRUCTOR_FORM);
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
              Free Registration
            </span>
            <h2 className="mt-5 font-['Oswald',sans-serif] text-3xl font-bold uppercase tracking-tight sm:text-4xl">
              Apply Now
            </h2>
            <p className="mt-4 text-base leading-relaxed text-white/75">
              SSW Aviation Instructor পদে আগ্রহ থাকলে ফর্মটি পূরণ করুন। সাবমিট করলে
              তথ্য আমাদের Google Form-এ জমা হবে।
            </p>
            <ul className="mt-8 space-y-4 text-sm text-white/85">
              {[
                "Full Name ও Phone / WhatsApp নম্বর দিন",
                "Japanese Language Qualification সিলেক্ট করুন",
                "SSW Aviation Skills Test Pass করেছেন কিনা জানান",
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
                  Application Submitted!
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
                    htmlFor="av-name"
                    className="mb-2 block text-sm font-bold text-[#1a1a2e]"
                  >
                    Full Name (আপনার নাম) <span className="text-primary">*</span>
                  </label>
                  <input
                    id="av-name"
                    type="text"
                    value={formData.name}
                    onChange={(e) => onChange("name", e.target.value)}
                    placeholder="আপনার পূর্ণ নাম"
                    className="w-full border border-gray-200 bg-white px-4 py-3.5 text-[#1a1a2e] outline-none transition placeholder:text-gray-400 focus:border-primary focus:ring-2 focus:ring-primary/20"
                  />
                </div>

                <div>
                  <label
                    htmlFor="av-phone"
                    className="mb-2 block text-sm font-bold text-[#1a1a2e]"
                  >
                    Phone / WhatsApp Number (যোগাযোগের নম্বর){" "}
                    <span className="text-primary">*</span>
                  </label>
                  <input
                    id="av-phone"
                    type="tel"
                    value={formData.phone}
                    onChange={(e) => onChange("phone", e.target.value)}
                    placeholder="01XXXXXXXXX"
                    className="w-full border border-gray-200 bg-white px-4 py-3.5 text-[#1a1a2e] outline-none transition placeholder:text-gray-400 focus:border-primary focus:ring-2 focus:ring-primary/20"
                  />
                </div>

                <fieldset>
                  <legend className="mb-3 text-sm font-bold text-[#1a1a2e]">
                    Japanese Language Qualification (ভাষার দক্ষতা){" "}
                    <span className="text-primary">*</span>
                  </legend>
                  <div className="grid grid-cols-2 gap-3">
                    {LANGUAGE_QUALIFICATION_OPTIONS.map((option) => {
                      const active = formData.languageQualification === option;
                      return (
                        <button
                          key={option}
                          type="button"
                          onClick={() => onChange("languageQualification", option)}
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
                    SSW Aviation Skills Test Passed? (এভিয়েশন স্কিলস পাস
                    করেছেন?) <span className="text-primary">*</span>
                  </legend>
                  <div className="grid grid-cols-2 gap-3">
                    {AVIATION_SKILLS_PASSED_OPTIONS.map((option) => {
                      const active = formData.aviationSkillsPassed === option;
                      return (
                        <button
                          key={option}
                          type="button"
                          onClick={() => onChange("aviationSkillsPassed", option)}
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
                  {submitting ? "Submitting..." : "Submit Application"}
                </button>

                <p className="text-center text-xs leading-relaxed text-gray-500">
                  Submit করলে ডেটা{" "}
                  <a
                    href={AVIATION_INSTRUCTOR_FORM_VIEW}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-semibold text-primary hover:underline"
                  >
                    Google Form (SSW Aviation)
                  </a>
                  -এ সেভ হবে। প্রয়োজনে{" "}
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
              className="mb-6 inline-block bg-primary px-5 py-2 text-sm font-black uppercase tracking-[0.2em] text-white"
            >
              Urgent Hiring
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
              আমাদের ল্যাঙ্গুয়েজ ও ক্যারিয়ার ইনস্টিটিউটে SSW Aviation Course-এর জন্য
              একজন দক্ষ Japanese Language &amp; Aviation Instructor নিয়োগ দেওয়া হচ্ছে।
            </motion.p>
            <motion.div
              variants={fadeUp}
              className="flex flex-wrap items-center justify-center gap-3"
            >
              <a
                href="#registration"
                className="bg-primary px-7 py-3.5 text-sm font-bold uppercase tracking-wider text-white transition hover:bg-primary-dark"
              >
                Apply Now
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

      <RegistrationForm />

      <Footer />
      <WhatsAppButton />
    </main>
  );
}
