"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import {
  Calendar,
  Clock,
  MapPin,
  GraduationCap,
  CheckCircle2,
  MessageCircle,
  Sparkles,
} from "lucide-react";
import {
  EDUCATION_OPTIONS,
  EMPTY_ORIENTATION_FORM,
  LANGUAGE_LEVEL_OPTIONS,
  ORIENTATION_REGISTRATION_CLOSES_AT,
  ORIENTATION_WHATSAPP_NUMBERS,
  REAPPLY_OPTIONS,
  SPONSOR_OPTIONS,
  submitOrientationForm,
} from "@/lib/orientation-form";

const fadeUp = {
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.5 },
};

const highlights = [
  "Japan-এর Nagasaki-এর স্বনামধন্য Japanese Language School-এর প্রতিনিধির সরাসরি উপস্থিতি",
  "School Representative-এর সাথে সরাসরি Interview-এর সুযোগ",
  "যোগ্য প্রার্থীদের জন্য Spot Admission-এর সুযোগ",
  "April 2027 Intake-এর ভর্তি প্রক্রিয়া সম্পর্কে বিস্তারিত নির্দেশনা",
  "Student Visa, COE, Financial Documents & Admission Requirements সম্পর্কে বিশেষজ্ঞ পরামর্শ",
  "আপনার প্রশ্নের সরাসরি উত্তর পাবেন অভিজ্ঞদের কাছ থেকে",
];

const eligibility = [
  "JLPT N5 / NAT-Test N5 উত্তীর্ণ",
  "April 2027 Session-এর জন্য School খুঁজছেন",
  "জাপানে পড়াশোনার জন্য প্রস্তুতি নিচ্ছেন",
  "দ্রুত Admission Process শুরু করতে চান",
];

const inputClass =
  "w-full px-4 py-3.5 border border-gray-200 bg-gray-50 text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all";

const REGISTRATION_CLOSES_MS = new Date(ORIENTATION_REGISTRATION_CLOSES_AT).getTime();

type CountdownParts = {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  expired: boolean;
};

function getCountdownParts(now = Date.now()): CountdownParts {
  const diff = Math.max(0, REGISTRATION_CLOSES_MS - now);
  return {
    days: Math.floor(diff / (1000 * 60 * 60 * 24)),
    hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
    minutes: Math.floor((diff / (1000 * 60)) % 60),
    seconds: Math.floor((diff / 1000) % 60),
    expired: diff <= 0,
  };
}

function pad(n: number) {
  return String(n).padStart(2, "0");
}

function RegistrationCountdown() {
  const [parts, setParts] = useState<CountdownParts | null>(null);

  useEffect(() => {
    const tick = () => setParts(getCountdownParts());
    tick();
    const id = window.setInterval(tick, 1000);
    return () => window.clearInterval(id);
  }, []);

  const units = parts
    ? [
        { label: "Days", value: pad(parts.days) },
        { label: "Hours", value: pad(parts.hours) },
        { label: "Minutes", value: pad(parts.minutes) },
        { label: "Seconds", value: pad(parts.seconds) },
      ]
    : [
        { label: "Days", value: "--" },
        { label: "Hours", value: "--" },
        { label: "Minutes", value: "--" },
        { label: "Seconds", value: "--" },
      ];

  return (
    <section className="relative bg-gradient-to-r from-[#1a1a2e] via-[#2a1020] to-primary overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(255,255,255,0.12),transparent_55%)]" />
      <div className="relative max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-12 text-center">
        <p className="inline-flex items-center gap-2 px-4 py-1.5 mb-4 rounded-full bg-white/10 text-white text-xs sm:text-sm font-bold uppercase tracking-[0.2em]">
          <span className="relative flex h-2.5 w-2.5">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-sakura opacity-75" />
            <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-sakura" />
          </span>
          Limited Seats
        </p>
        <h2 className="text-2xl sm:text-4xl font-extrabold text-white tracking-tight">
          Free Registration Closes Soon!
        </h2>
        <p className="mt-2 text-white/80 text-sm sm:text-base">
          Seminar starts 28 August 2026 · 11:00 AM
        </p>

        {parts?.expired ? (
          <p className="mt-8 text-lg font-semibold text-white">
            Registration is now closed.
          </p>
        ) : (
          <div className="mt-8 flex justify-center gap-2 sm:gap-4">
            {units.map((unit) => (
              <div
                key={unit.label}
                className="min-w-[4.25rem] sm:min-w-[5.5rem] rounded-xl bg-white/10 backdrop-blur-sm border border-white/15 px-2 py-3 sm:px-4 sm:py-4"
              >
                <div className="text-3xl sm:text-5xl font-black tabular-nums text-white leading-none">
                  {unit.value}
                </div>
                <div className="mt-2 text-[10px] sm:text-xs font-semibold uppercase tracking-widest text-white/70">
                  {unit.label}
                </div>
              </div>
            ))}
          </div>
        )}

        {!parts?.expired && (
          <a
            href="#register"
            className="mt-8 inline-flex items-center justify-center px-8 sm:px-10 py-3.5 sm:py-4 bg-white text-primary font-extrabold uppercase tracking-wide shadow-lg shadow-black/20 hover:bg-sakura hover:text-secondary transition-colors"
          >
            Register Now
          </a>
        )}
      </div>
    </section>
  );
}

export default function OrientationContent() {
  const [formData, setFormData] = useState(EMPTY_ORIENTATION_FORM);
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitError(null);
    setSubmitting(true);

    try {
      await submitOrientationForm(formData);
      setSubmitted(true);
      setFormData(EMPTY_ORIENTATION_FORM);
    } catch {
      setSubmitError(
        "রেজিস্ট্রেশন সম্পন্ন করা যায়নি। অনুগ্রহ করে আবার চেষ্টা করুন বা WhatsApp-এ যোগাযোগ করুন।"
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <main className="min-h-screen bg-white">
      {/* Hero banner — full image, no crop */}
      <section className="relative pt-24 bg-white">
        <div className="relative w-full max-w-[1983px] mx-auto">
          <Image
            src="/orientation/google-header.png"
            alt="Achieve Japan — Free Seminar: Admission to Japanese Language School, 28 August 2026"
            width={1983}
            height={793}
            priority
            sizes="100vw"
            className="w-full h-auto block"
          />
        </div>
      </section>

      <RegistrationCountdown />

      {/* Intro */}
      <section className="py-16 sm:py-20 bg-gradient-to-b from-white to-gray-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div {...fadeUp}>
            <p className="text-2xl sm:text-3xl font-bold text-gray-900 leading-snug mb-6">
              🌸🇯🇵 জাপানে পড়াশোনার স্বপ্ন? এবার হতে পারে আপনার সুযোগ! 🇯🇵🌸
            </p>
            <p className="text-lg text-gray-700 leading-relaxed mb-4">
              আপনি কি JLPT N5 / NAT-Test N5 পাস করেছেন? কিন্তু April 2027
              Session-এর জন্য এখনও কোনো Japanese Language School নিশ্চিত
              করতে পারেননি?
            </p>
            <p className="text-xl font-semibold text-primary">
              ✨ তাহলে এই সুযোগটি আপনার জন্য!
            </p>
          </motion.div>
        </div>
      </section>

      {/* Seminar details card */}
      <section className="pb-16 sm:pb-20">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            {...fadeUp}
            className="bg-white border border-gray-100 shadow-xl shadow-gray-100/60 overflow-hidden"
          >
            <div className="bg-gradient-to-r from-primary to-red-700 px-6 sm:px-10 py-8 text-white text-center">
              <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-white/15 text-sm font-semibold uppercase tracking-widest mb-4">
                <GraduationCap className="w-4 h-4" />
                Achieve Japan
              </div>
              <h1 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold leading-tight">
                🎓 SEMINAR &amp; SPOT ADMISSION OPPORTUNITY
              </h1>
              <p className="mt-3 text-white/90 text-lg">
                Seminar Topic: Admission to Japanese Language School
              </p>
            </div>

            <div className="grid sm:grid-cols-3 divide-y sm:divide-y-0 sm:divide-x divide-gray-100">
              {[
                {
                  icon: Calendar,
                  label: "Date",
                  value: "28 August 2026",
                },
                {
                  icon: Clock,
                  label: "Time",
                  value: "11:00 AM",
                },
                {
                  icon: MapPin,
                  label: "Venue",
                  value: "Achieve Japan Office",
                  sub: "House #11, 2nd Floor, Block-B, Main Road, Banasree, Rampura, Dhaka",
                },
              ].map(({ icon: Icon, label, value, sub }) => (
                <div
                  key={label}
                  className="flex flex-col items-center text-center px-6 py-8 gap-2"
                >
                  <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
                    <Icon className="w-6 h-6 text-primary" />
                  </div>
                  <span className="text-xs font-bold uppercase tracking-widest text-gray-500">
                    {label}
                  </span>
                  <span className="font-bold text-gray-900 text-lg">{value}</span>
                  {sub && (
                    <span className="text-sm text-gray-600 leading-relaxed">
                      {sub}
                    </span>
                  )}
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Why attend + eligibility */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-10">
            <motion.div {...fadeUp}>
              <h2 className="text-2xl font-extrabold text-gray-900 mb-6 flex items-center gap-2">
                <Sparkles className="w-6 h-6 text-primary" />
                🔥 কেন এই সেমিনারে অংশ নেবেন?
              </h2>
              <ul className="space-y-4">
                {highlights.map((item) => (
                  <li key={item} className="flex gap-3 text-gray-700 leading-relaxed">
                    <span className="text-primary shrink-0 mt-0.5">🇯🇵</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </motion.div>

            <motion.div {...fadeUp} transition={{ delay: 0.1 }}>
              <h2 className="text-2xl font-extrabold text-gray-900 mb-6">
                🎁 বিশেষভাবে যাদের জন্য:
              </h2>
              <ul className="space-y-3 mb-8">
                {eligibility.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-3 p-3 bg-white border border-gray-100"
                  >
                    <CheckCircle2 className="w-5 h-5 text-green-600 shrink-0 mt-0.5" />
                    <span className="text-gray-800">{item}</span>
                  </li>
                ))}
              </ul>

              <div className="p-5 bg-primary/5 border border-primary/20">
                <p className="font-bold text-primary text-lg mb-1">
                  🚨 আসন সংখ্যা সীমিত!
                </p>
                <p className="text-gray-700">
                  দেরি না করে এখনই আপনার FREE SEMINAR REGISTRATION সম্পন্ন
                  করুন।
                </p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Registration form */}
      <section id="register" className="py-20 bg-white relative overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-primary/5 blur-3xl -translate-y-1/2 translate-x-1/2" />
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-sakura/10 blur-3xl translate-y-1/2 -translate-x-1/2" />

        <div className="relative max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div {...fadeUp} className="text-center mb-10">
            <span className="inline-block px-4 py-1.5 bg-primary/10 text-primary text-sm font-semibold tracking-wide uppercase">
              Free Registration
            </span>
            <h2 className="mt-4 text-3xl sm:text-4xl font-extrabold text-gray-900">
              সেমিনারে{" "}
              <span className="gradient-text">রেজিস্ট্রেশন</span> করুন
            </h2>
            <p className="mt-3 text-gray-600">
              আপনার তথ্য দিয়ে ফ্রী সেমিনারের জন্য রেজিস্ট্রেশন করুন
            </p>
          </motion.div>

          {submitted ? (
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="p-10 bg-green-50 border border-green-200 text-center"
            >
              <CheckCircle2 className="w-16 h-16 text-green-600 mx-auto mb-4" />
              <h3 className="text-2xl font-bold text-gray-900 mb-2">
                রেজিস্ট্রেশন সম্পন্ন হয়েছে!
              </h3>
              <p className="text-gray-700 mb-6">
                ধন্যবাদ! আমরা শীঘ্রই আপনার সাথে যোগাযোগ করব। সেমিনার: 28 August
                2026, 11:00 AM — Achieve Japan Office।
              </p>
              <button
                type="button"
                onClick={() => setSubmitted(false)}
                className="text-primary font-semibold hover:underline"
              >
                আরেকটি রেজিস্ট্রেশন করুন
              </button>
            </motion.div>
          ) : (
            <motion.form
              {...fadeUp}
              onSubmit={handleSubmit}
              className="p-8 sm:p-10 bg-white border border-gray-200 shadow-xl shadow-gray-100/50"
            >
              <div className="space-y-5">
                <div>
                  <label
                    htmlFor="orientation-name"
                    className="block text-sm font-semibold text-gray-700 mb-2"
                  >
                    Name <span className="text-primary">*</span>
                  </label>
                  <input
                    id="orientation-name"
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) =>
                      setFormData({ ...formData, name: e.target.value })
                    }
                    className={inputClass}
                    placeholder="আপনার পূর্ণ নাম"
                  />
                </div>

                <div>
                  <label
                    htmlFor="orientation-dob"
                    className="block text-sm font-semibold text-gray-700 mb-2"
                  >
                    Date of Birth <span className="text-primary">*</span>
                  </label>
                  <input
                    id="orientation-dob"
                    type="date"
                    required
                    value={formData.dateOfBirth}
                    onChange={(e) =>
                      setFormData({ ...formData, dateOfBirth: e.target.value })
                    }
                    onClick={(e) => {
                      const input = e.currentTarget;
                      try {
                        input.showPicker();
                      } catch {
                        // Unsupported browsers still open via the native picker icon.
                      }
                    }}
                    className={`${inputClass} date-picker-full cursor-pointer`}
                  />
                </div>

                <div>
                  <label
                    htmlFor="orientation-phone"
                    className="block text-sm font-semibold text-gray-700 mb-2"
                  >
                    Phone No. <span className="text-primary">*</span>
                  </label>
                  <input
                    id="orientation-phone"
                    type="tel"
                    required
                    value={formData.phone}
                    onChange={(e) =>
                      setFormData({ ...formData, phone: e.target.value })
                    }
                    className={inputClass}
                    placeholder="01XXXXXXXXX"
                  />
                </div>

                <div>
                  <label
                    htmlFor="orientation-address"
                    className="block text-sm font-semibold text-gray-700 mb-2"
                  >
                    Address <span className="text-primary">*</span>
                  </label>
                  <textarea
                    id="orientation-address"
                    required
                    rows={3}
                    value={formData.address}
                    onChange={(e) =>
                      setFormData({ ...formData, address: e.target.value })
                    }
                    className={`${inputClass} resize-none`}
                    placeholder="আপনার সম্পূর্ণ ঠিকানা"
                  />
                </div>

                <div>
                  <label
                    htmlFor="orientation-education"
                    className="block text-sm font-semibold text-gray-700 mb-2"
                  >
                    Last Education Qualification{" "}
                    <span className="text-primary">*</span>
                  </label>
                  <select
                    id="orientation-education"
                    required
                    value={formData.education}
                    onChange={(e) =>
                      setFormData({ ...formData, education: e.target.value })
                    }
                    className={inputClass}
                  >
                    <option value="">Select qualification</option>
                    {EDUCATION_OPTIONS.map((option) => (
                      <option key={option} value={option}>
                        {option}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="orientation-sponsor"
                    className="block text-sm font-semibold text-gray-700 mb-2"
                  >
                    Sponsor <span className="text-primary">*</span>
                  </label>
                  <select
                    id="orientation-sponsor"
                    required
                    value={formData.sponsor}
                    onChange={(e) =>
                      setFormData({ ...formData, sponsor: e.target.value })
                    }
                    className={inputClass}
                  >
                    <option value="">Select sponsor</option>
                    {SPONSOR_OPTIONS.map((option) => (
                      <option key={option} value={option}>
                        {option}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="orientation-email"
                    className="block text-sm font-semibold text-gray-700 mb-2"
                  >
                    E-mail <span className="text-primary">*</span>
                  </label>
                  <input
                    id="orientation-email"
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) =>
                      setFormData({ ...formData, email: e.target.value })
                    }
                    className={inputClass}
                    placeholder="example@email.com"
                  />
                </div>

                <div>
                  <label
                    htmlFor="orientation-level"
                    className="block text-sm font-semibold text-gray-700 mb-2"
                  >
                    Japanese Language Level{" "}
                    <span className="text-primary">*</span>
                  </label>
                  <select
                    id="orientation-level"
                    required
                    value={formData.languageLevel}
                    onChange={(e) =>
                      setFormData({ ...formData, languageLevel: e.target.value })
                    }
                    className={inputClass}
                  >
                    <option value="">Select level</option>
                    {LANGUAGE_LEVEL_OPTIONS.map((option) => (
                      <option key={option} value={option}>
                        {option}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="orientation-reapply"
                    className="block text-sm font-semibold text-gray-700 mb-2"
                  >
                    Re-Apply <span className="text-primary">*</span>
                  </label>
                  <select
                    id="orientation-reapply"
                    required
                    value={formData.reApply}
                    onChange={(e) =>
                      setFormData({ ...formData, reApply: e.target.value })
                    }
                    className={inputClass}
                  >
                    <option value="">Select</option>
                    {REAPPLY_OPTIONS.map((option) => (
                      <option key={option} value={option}>
                        {option}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="orientation-why"
                    className="block text-sm font-semibold text-gray-700 mb-2"
                  >
                    Why do you want to go to Japan?{" "}
                    <span className="text-primary">*</span>
                  </label>
                  <textarea
                    id="orientation-why"
                    required
                    rows={4}
                    value={formData.whyJapan}
                    onChange={(e) =>
                      setFormData({ ...formData, whyJapan: e.target.value })
                    }
                    className={`${inputClass} resize-none`}
                    placeholder="জাপানে যাওয়ার কারণ ও আপনার পরিকল্পনা বিস্তারিত লিখুন..."
                  />
                </div>
              </div>

              {submitError && (
                <p className="mt-4 text-sm text-red-600" role="alert">
                  {submitError}
                </p>
              )}

              <motion.button
                type="submit"
                disabled={submitting}
                className="mt-8 w-full py-4 bg-gradient-to-r from-primary to-red-700 text-white font-bold shadow-lg shadow-primary/20 hover:shadow-xl hover:shadow-primary/30 transition-all duration-300 text-lg disabled:opacity-60 disabled:pointer-events-none"
                whileHover={{ scale: submitting ? 1 : 1.02 }}
                whileTap={{ scale: submitting ? 1 : 0.98 }}
              >
                {submitting ? "জমা দেওয়া হচ্ছে..." : "FREE SEMINAR REGISTRATION"}
              </motion.button>
            </motion.form>
          )}

          {/* WhatsApp contact */}
          <motion.div
            {...fadeUp}
            className="mt-10 p-6 bg-green-50 border border-green-100"
          >
            <h3 className="font-bold text-gray-900 mb-4 flex items-center gap-2">
              <MessageCircle className="w-5 h-5 text-green-600" />
              📲 WhatsApp
            </h3>
            <div className="flex flex-wrap gap-3">
              {ORIENTATION_WHATSAPP_NUMBERS.map(({ display, tel }) => (
                <a
                  key={tel}
                  href={`https://wa.me/${tel.replace("+", "")}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-3 bg-green-500 text-white font-semibold hover:bg-green-600 transition-colors"
                >
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                  </svg>
                  {display}
                </a>
              ))}
            </div>
          </motion.div>

          <p className="mt-8 text-center text-sm text-gray-500">
            <Link href="/" className="text-primary hover:underline">
              ← Back to Home
            </Link>
          </p>
        </div>
      </section>
    </main>
  );
}
