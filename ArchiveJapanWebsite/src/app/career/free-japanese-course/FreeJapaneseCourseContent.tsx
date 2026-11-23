"use client";

import { FormEvent, useState } from "react";
import { motion } from "framer-motion";
import Image from "next/image";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";
import { WHATSAPP_URL } from "@/lib/contact";
import {
  EMPTY_FREE_JP_FORM,
  FREE_JP_EDUCATION_OPTIONS,
  submitFreeJapaneseCourseForm,
  type FreeJapaneseCourseFormValues,
} from "@/lib/free-japanese-course-lead-form";

const JOB_IMAGE = "/job/free-japanese-course-scholarship.webp";
const WHATSAPP_GROUP_QR = "/job/achieve-japan-whatsapp-group-qr.png";
const WHATSAPP_GROUP_URL = "https://chat.whatsapp.com/K6PK1xBdanvLHA2jJkBshh";
const WHATSAPP_DISPLAY = "01581-401878";
const PHONE_DISPLAY = "01901-850570";
const PHONE_TEL = "+8801901850570";
const OFFICE_ADDRESS =
  "House 11 (2nd Floor), Block-B, Main Road, Banasree, Rampura, Dhaka";

const HIGHLIGHTS = [
  "মেয়েদের জন্য বিশেষ Japanese Language Scholarship",
  "SSW Caregiver Visa Pathway প্রস্তুতি",
  "জাপানি ভাষা + Caregiving skills guidance",
  "Achieve Japan টিমের সরাসরি সাপোর্ট",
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

function scrollToRegistration() {
  document.getElementById("registration")?.scrollIntoView({
    behavior: "smooth",
    block: "start",
  });
}

function RegistrationForm() {
  const [formData, setFormData] =
    useState<FreeJapaneseCourseFormValues>(EMPTY_FREE_JP_FORM);
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState("");

  const onChange = (field: keyof FreeJapaneseCourseFormValues, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    setError("");
  };

  const onSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (
      !formData.name.trim() ||
      !formData.phone.trim() ||
      !formData.age.trim() ||
      !formData.education ||
      !formData.address.trim()
    ) {
      setError("সবগুলো প্রয়োজনীয় ঘর পূরণ করুন।");
      return;
    }

    setSubmitting(true);
    setError("");
    try {
      await submitFreeJapaneseCourseForm(formData);
      setSubmitted(true);
      setFormData(EMPTY_FREE_JP_FORM);
    } catch {
      setError("সাবমিট করা যায়নি। আবার চেষ্টা করুন অথবা WhatsApp-এ যোগাযোগ করুন।");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section id="registration" className="scroll-mt-32 bg-white py-14 lg:scroll-mt-36 lg:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto grid max-w-5xl items-stretch overflow-hidden border border-gray-300 shadow-[0_20px_60px_-35px_rgba(26,26,46,0.5)] lg:grid-cols-[0.95fr_1.05fr]">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="flex flex-col border-b border-gray-300 bg-[#1a1a2e] p-8 text-white sm:p-10 lg:border-b-0 lg:border-r"
          >
            <span className="inline-block bg-primary px-4 py-1.5 text-[11px] font-black uppercase tracking-[0.18em]">
              Free Registration
            </span>
            <h2 className="mt-5 font-['Oswald',sans-serif] text-3xl font-bold uppercase tracking-tight sm:text-4xl">
              Register Now
            </h2>
            <p className="mt-3 font-['Oswald',sans-serif] text-2xl font-black uppercase tracking-tight text-primary sm:text-3xl">
              Women Scholarship
            </p>
            <p className="mt-4 text-base leading-relaxed text-white/75">
              স্কলারশিপ জাপানিজ ভাষা ও কেয়ার গিভিং স্কিলস—আগ্রহ থাকলে ফর্মটি পূরণ
              করুন। সাবমিট করলে আমাদের টিম আপনার তথ্য পাবে।
            </p>

            <a
              href={WHATSAPP_GROUP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-8 flex flex-1 flex-col items-center justify-center border border-white/10 bg-white px-6 py-6 text-center transition hover:border-primary/40"
            >
              <Image
                src={WHATSAPP_GROUP_QR}
                alt="Achieve Japan WhatsApp group QR"
                width={180}
                height={180}
                className="h-40 w-40 object-contain sm:h-44 sm:w-44"
              />
              <p className="mt-3 text-sm font-bold text-[#1a1a2e]">
                আপডেট পেতে গ্রুপে যোগ দিন
              </p>
              <p className="mt-1 text-xs font-bold uppercase tracking-[0.14em] text-[#25D366]">
                Join WhatsApp Group
              </p>
              <p className="mt-1 text-sm text-[#1a1a2e]/65">
                QR স্ক্যান করুন অথবা ট্যাপ করুন
              </p>
            </a>

            <div className="mt-8 border border-white/10 bg-white/5 px-5 py-4 text-sm text-white/70">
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
            className="bg-[#f8f8fa] p-6 sm:p-8"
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
                    htmlFor="fjc-name"
                    className="mb-2 block text-sm font-bold text-[#1a1a2e]"
                  >
                    আপনার নাম <span className="text-primary">*</span>
                  </label>
                  <input
                    id="fjc-name"
                    type="text"
                    value={formData.name}
                    onChange={(e) => onChange("name", e.target.value)}
                    placeholder="আপনার পূর্ণ নাম"
                    className="w-full border-2 border-gray-400 bg-white px-4 py-3.5 text-[#1a1a2e] outline-none transition placeholder:text-gray-400 focus:border-primary"
                  />
                </div>

                <div>
                  <label
                    htmlFor="fjc-phone"
                    className="mb-2 block text-sm font-bold text-[#1a1a2e]"
                  >
                    মোবাইল নাম্বার / WhatsApp <span className="text-primary">*</span>
                  </label>
                  <input
                    id="fjc-phone"
                    type="tel"
                    value={formData.phone}
                    onChange={(e) => onChange("phone", e.target.value)}
                    placeholder="01XXXXXXXXX"
                    className="w-full border-2 border-gray-400 bg-white px-4 py-3.5 text-[#1a1a2e] outline-none transition placeholder:text-gray-400 focus:border-primary"
                  />
                </div>

                <div>
                  <label
                    htmlFor="fjc-age"
                    className="mb-2 block text-sm font-bold text-[#1a1a2e]"
                  >
                    আপনার বয়স <span className="text-primary">*</span>
                  </label>
                  <input
                    id="fjc-age"
                    type="text"
                    inputMode="numeric"
                    value={formData.age}
                    onChange={(e) => onChange("age", e.target.value)}
                    placeholder="যেমন: ২২"
                    className="w-full border-2 border-gray-400 bg-white px-4 py-3.5 text-[#1a1a2e] outline-none transition placeholder:text-gray-400 focus:border-primary"
                  />
                </div>

                <div>
                  <p className="mb-2 text-sm font-bold text-[#1a1a2e]">
                    শিক্ষাগত যোগ্যতা <span className="text-primary">*</span>
                  </p>
                  <div className="grid grid-cols-3 gap-2">
                    {FREE_JP_EDUCATION_OPTIONS.map((opt) => {
                      const selected = formData.education === opt;
                      return (
                        <button
                          key={opt}
                          type="button"
                          onClick={() => onChange("education", opt)}
                          className={`border-2 px-3 py-3 text-sm font-bold uppercase tracking-wide transition ${
                            selected
                              ? "border-primary bg-primary text-white"
                              : "border-gray-400 bg-white text-[#1a1a2e] hover:border-primary"
                          }`}
                        >
                          {opt}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="fjc-address"
                    className="mb-2 block text-sm font-bold text-[#1a1a2e]"
                  >
                    আপনার ঠিকানা <span className="text-primary">*</span>
                  </label>
                  <textarea
                    id="fjc-address"
                    rows={3}
                    value={formData.address}
                    onChange={(e) => onChange("address", e.target.value)}
                    placeholder="জেলা, থানা / এলাকা"
                    className="w-full resize-y border-2 border-gray-400 bg-white px-4 py-3.5 text-[#1a1a2e] outline-none transition placeholder:text-gray-400 focus:border-primary"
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

export default function FreeJapaneseCourseContent() {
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
              SSW Caregiver Visa Pathway
            </motion.span>
            <motion.p
              variants={fadeUp}
              className="mb-3 text-sm font-bold uppercase tracking-[0.25em] text-white/70"
            >
              Achieve Japan
            </motion.p>
            <motion.h1
              variants={fadeUp}
              className="mb-4 font-['Oswald',sans-serif] text-4xl font-black uppercase leading-[1.05] tracking-tight text-white sm:text-5xl lg:text-6xl"
            >
              Japanese Language Scholarship
            </motion.h1>
            <motion.p
              variants={fadeUp}
              className="mx-auto mb-8 max-w-2xl text-base leading-relaxed text-white/75 sm:text-lg"
            >
              মেয়েদের জন্য বিশেষ — জাপান ক্যারিয়ারের প্রস্তুতি শুরু হোক আজই।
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
            className="overflow-hidden border border-gray-100 bg-[#f8f8fa]"
          >
            <Image
              src={JOB_IMAGE}
              alt="Japanese Language Scholarship for women — SSW Caregiver Visa Pathway"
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
              Free Japanese Course
            </p>
            <h2 className="mb-4 font-['Oswald',sans-serif] text-3xl font-bold uppercase tracking-tight text-secondary sm:text-4xl">
              মেয়েদের জন্য বিশেষ
            </h2>
            <p className="mb-6 leading-relaxed text-gray-600">
              Achieve Japan নিয়ে এসেছে মহিলা প্রার্থীদের জন্য Japanese Language
              Scholarship — SSW Caregiver Visa Pathway-এর প্রস্তুতি আজই শুরু করুন।
            </p>
            <ul className="mb-8 space-y-3">
              {HIGHLIGHTS.map((item) => (
                <li
                  key={item}
                  className="flex gap-3 border-l-4 border-primary bg-[#f8f8fa] px-5 py-4 text-gray-800"
                >
                  <span className="font-bold text-primary">✔</span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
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
            <a
              href="#registration"
              onClick={(e) => {
                e.preventDefault();
                scrollToRegistration();
              }}
              className="mt-8 inline-block bg-primary px-7 py-3.5 text-sm font-bold uppercase tracking-wider text-white transition hover:bg-primary-dark"
            >
              Register Now
            </a>
          </motion.div>
        </div>
      </section>

      <RegistrationForm />

      <Footer />
      <WhatsAppButton />
    </main>
  );
}
