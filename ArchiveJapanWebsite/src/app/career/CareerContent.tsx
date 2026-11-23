"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";
import { WHATSAPP_URL } from "@/lib/contact";

const FACEBOOK_POST =
  "https://www.facebook.com/story.php?story_fbid=1072113072386309&id=100087628793424";
const CAREER_EMAIL = "careeraj17@gmail.com";
const PHONE_DISPLAY = "01901-850570";
const PHONE_TEL = "+8801901850570";
const WHATSAPP_DISPLAY = "01581-401878";
const OFFICE_ADDRESS =
  "House 11 (2nd Floor), Block-B, Main Road, Banasree, Rampura, Dhaka";
const NIHO_EVENT_TIME = "10:00 AM – 12:00 PM";
const NIHO_EVENT_VENUE_NAME = "Achieve Japan Office";
const NIHO_EVENT_VENUE_ADDRESS = "House # 11 Banasree Main Rd, Dhaka 1219";
const NIHO_EVENT_HREF = "/career/niho-event";
const NIHO_POSTER = "/event/niho_poster_full_exact_qr.webp";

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

type CareerJob = {
  id: string;
  title: string;
  shortTitle: string;
  badge: string;
  status: "open" | "closed";
  salary: string;
  /** Label above salary/highlight value (default: Salary) */
  metaLabel?: string;
  location: string;
  type: string;
  tag?: string;
  summary: string;
  image: string;
  imageAlt: string;
  /** If set, card navigates to this route instead of inline details */
  href?: string;
  qualifications: string[];
  responsibilities: string[];
  whyUs: string[];
  emailSubject: string;
};

const CAREER_JOBS: CareerJob[] = [
  {
    id: "ssw-agriculture",
    title: "SSW Agriculture — কৃষি ও Dairy Farm",
    shortTitle: "SSW Agriculture",
    badge: "Now Hiring",
    status: "open",
    salary: "¥213,840 / month (approx.)",
    metaLabel: "Salary",
    location: "Japan · Various Regions",
    type: "SSW · Male Candidates",
    tag: "Agriculture",
    summary:
      "HAKEN Company-এর অধীনে কৃষি ও দুগ্ধ খামারে কর্মী নিয়োগ — অনলাইন ইন্টারভিউ ডিসেম্বর ২০২৬, সম্ভাব্য জাপান যাত্রা এপ্রিল–জুলাই ২০২৭।",
    image: "/careers/ssw-agriculture-japan-poster.webp",
    imageAlt: "Achieve Japan SSW Agriculture and Dairy Farm job opportunity in Japan",
    href: "/career/ssw-agriculture#registration",
    qualifications: [],
    responsibilities: [],
    whyUs: [],
    emailSubject: "Application — SSW Agriculture",
  },
  {
    id: "free-japanese-course",
    title: "Free Japanese Course — Women Scholarship",
    shortTitle: "Free Japanese Course",
    badge: "Women Scholarship",
    status: "open",
    salary: "Scholarship · SSW Caregiver Pathway",
    metaLabel: "Offer",
    location: "Japan · Caregiver Prep",
    type: "Female Candidates",
    tag: "Japanese Language",
    summary:
      "মেয়েদের জন্য বিশেষ Japanese Language Scholarship — SSW Caregiver Visa Pathway প্রস্তুতি আজই শুরু করুন।",
    image: "/job/free-japanese-course-scholarship.webp",
    imageAlt: "Japanese Language Scholarship for women — SSW Caregiver Visa Pathway",
    href: "/career/free-japanese-course",
    qualifications: [],
    responsibilities: [],
    whyUs: [],
    emailSubject: "Interest — Free Japanese Course Scholarship",
  },
  {
    id: "ssw-caregiver-female",
    title: "SSW Caregiver — Female Candidates",
    shortTitle: "SSW Caregiver (Female)",
    badge: "50% Scholarship",
    status: "open",
    salary: "50% Scholarship · Limited Time",
    metaLabel: "Offer",
    location: "Japan · Caregiver",
    type: "SSW · Female Candidates",
    tag: "Caregiver Course",
    summary:
      "Female প্রার্থীদের জন্য SSW Caregiver Japanese Language Course-এ ৫০% Scholarship — জাপানে Caregiver ক্যারিয়ার গড়ার বিশেষ সুযোগ।",
    image: "/job/ssw-caregiver-female-scholarship.webp",
    imageAlt: "Achieve Japan SSW Caregiver 50% scholarship for female candidates",
    href: "/career/ssw-caregiver-female#registration",
    qualifications: [],
    responsibilities: [],
    whyUs: [],
    emailSubject: "Interest — SSW Caregiver Female Scholarship",
  },
  {
    id: "april-2027-language-program",
    title: "April 2027 Japan Language Program",
    shortTitle: "April 2027 Language Program",
    badge: "Admission Open",
    status: "open",
    salary: "No service charge until COE",
    metaLabel: "Offer",
    location: "Kobe · Ibaraki",
    type: "Student · 2-Year Course",
    tag: "JLPT N5",
    summary:
      "JLPT N5 passed? Start your Japanese Language Program journey in Kobe City or Ibaraki Prefecture — April 2027 intake.",
    image: "/job/april-2027-japan-language-program-kobe-ibaraki.webp",
    imageAlt: "April 2027 Japan Language Program — Kobe and Ibaraki",
    href: "/career/april-2027-language-program",
    qualifications: [],
    responsibilities: [],
    whyUs: [],
    emailSubject: "Interest — April 2027 Japan Language Program",
  },
  {
    id: "ssw-aviation-instructor",
    title: "SSW Aviation Instructor",
    shortTitle: "SSW Aviation Instructor",
    badge: "Closed",
    status: "closed",
    salary: "Attractive / Negotiable",
    location: "Banasree, Dhaka",
    type: "Full-time · Academic",
    tag: "Academic Team",
    summary:
      "Japanese Language & Aviation Instructor for Achieve Japan’s SSW Aviation Course — online and offline.",
    image: "/job/ssw-aviation-instructor-japan-recruitment-achieve-japan.webp",
    imageAlt: "Achieve Japan SSW Aviation Instructor recruitment",
    href: "/career/ssw-aviation-instructor",
    qualifications: [],
    responsibilities: [],
    whyUs: [],
    emailSubject: "Application — SSW Aviation Instructor",
  },
  {
    id: "japanese-instructor",
    title: "Japanese Language & Skill Test Instructor",
    shortTitle: "Language & Skill Test Instructor",
    badge: "Closed",
    status: "closed",
    salary: "Negotiable / Experience অনুযায়ী",
    location: "Banasree, Dhaka",
    type: "Full-time · Academic",
    tag: "Academic Team",
    summary:
      "Achieve Japan is expanding its academic team and seeking a skilled, responsible, and experienced instructor for Japanese language and skill-test training.",
    image: "/hiring/japanese-teacher-hiring.webp",
    imageAlt: "Achieve Japan Japanese Language Teacher recruitment poster",
    qualifications: [
      "JLPT N3 উত্তীর্ণ — ন্যূনতম N4 / JFT A2 Pass",
      "Japanese Language Teaching-এর পূর্ব অভিজ্ঞতা",
      "Aviation অথবা Construction Skill Test Pass",
      "সংশ্লিষ্ট Skill Test-এর জন্য শিক্ষার্থীদের Training দেওয়ার সক্ষমতা",
      "Professional, Responsible & Punctual",
      "সপ্তাহে ৬ দিন নিয়মিত ক্লাস নেওয়ার মানসিকতা",
    ],
    responsibilities: [
      "Japanese Language Class পরিচালনা",
      "Aviation / Construction Skill Test Training",
      "শিক্ষার্থীদের Progress Evaluation",
      "পরীক্ষার প্রস্তুতি ও প্রয়োজনীয় Guidance",
      "প্রতিষ্ঠানের Academic Policy অনুসরণ",
    ],
    whyUs: [
      "Professional & Friendly Working Environment",
      "Experienced Academic Team-এর সঙ্গে কাজের সুযোগ",
      "Japanese Language & SSW Training Sector-এ Career Growth",
      "Long-term Career Opportunity",
    ],
    emailSubject: "Application — Japanese Language & Skill Test Instructor",
  },
];

function JobDetail({ job, onBack }: { job: CareerJob; onBack: () => void }) {
  const mailto = `mailto:${CAREER_EMAIL}?subject=${encodeURIComponent(job.emailSubject)}`;
  const isClosed = job.status === "closed";

  return (
    <motion.article
      key={`detail-${job.id}`}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 12 }}
      transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
      className="space-y-0"
    >
      <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
        <button
          type="button"
          onClick={onBack}
          className="inline-flex items-center gap-2 text-sm font-bold uppercase tracking-wider text-[#1a1a2e] transition hover:text-primary"
        >
          <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M15 19l-7-7 7-7" />
          </svg>
          Back to positions
        </button>
        <a
          href={FACEBOOK_POST}
          target="_blank"
          rel="noopener noreferrer"
          className="text-sm font-semibold text-gray-500 underline-offset-4 transition hover:text-primary hover:underline"
        >
          View on Facebook
        </a>
      </div>

      {isClosed && (
        <div className="mb-6 border border-amber-200 bg-amber-50 px-5 py-4 text-sm text-amber-950">
          <span className="font-bold">This position is closed.</span> We are not accepting
          applications for this role right now. Please check back for future openings.
        </div>
      )}

      {/* Detail hero band */}
      <div className="relative mb-10 overflow-hidden bg-[#1a1a2e]">
        <div className="absolute inset-0">
          <Image
            src={job.image}
            alt=""
            fill
            className="object-cover object-top opacity-30"
            sizes="100vw"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#1a1a2e] via-[#1a1a2e]/92 to-[#1a1a2e]/70" />
        </div>
        <div className="relative grid items-end gap-8 px-6 py-10 sm:px-8 lg:grid-cols-[1.2fr_0.8fr] lg:px-10 lg:py-12">
          <div>
            <span
              className={`mb-4 inline-block px-4 py-1.5 text-[11px] font-black uppercase tracking-[0.18em] text-white ${
                isClosed ? "bg-gray-500" : "bg-primary"
              }`}
            >
              {job.badge}
            </span>
            <h2 className="font-['Oswald',sans-serif] text-3xl font-bold uppercase leading-tight tracking-tight text-white sm:text-4xl lg:text-5xl">
              {job.title}
            </h2>
            <p className="mt-4 max-w-xl text-base leading-relaxed text-white/75">
              {job.summary}
            </p>
            <div className="mt-6 flex flex-wrap gap-3 text-sm text-white/85">
              <span className="border border-white/20 bg-white/5 px-3 py-1.5">
                {job.location}
              </span>
              <span className="border border-white/20 bg-white/5 px-3 py-1.5">
                {job.type}
              </span>
            </div>
          </div>
          <div className="border border-white/10 bg-white/5 p-6 backdrop-blur-sm">
            <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-white/55">
              Salary
            </p>
            <p className="mt-2 font-['Oswald',sans-serif] text-2xl font-bold uppercase text-white">
              {job.salary}
            </p>
            <div className="mt-6 flex flex-col gap-3">
              {isClosed ? (
                <p className="border border-white/20 bg-white/10 px-5 py-4 text-center text-sm font-bold uppercase tracking-wider text-white/80">
                  Applications closed
                </p>
              ) : (
                <>
                  <a
                    href={mailto}
                    className="bg-primary px-5 py-3 text-center text-sm font-bold uppercase tracking-wider text-white transition hover:bg-primary-dark"
                  >
                    Apply Now — Email CV
                  </a>
                  <a
                    href={WHATSAPP_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="border border-white/30 bg-white/10 px-5 py-3 text-center text-sm font-bold uppercase tracking-wider text-white transition hover:bg-white/20"
                  >
                    WhatsApp CV
                  </a>
                </>
              )}
            </div>
          </div>
        </div>
      </div>

      <div className="grid items-start gap-10 lg:grid-cols-2 lg:gap-12">
        <a
          href={FACEBOOK_POST}
          target="_blank"
          rel="noopener noreferrer"
          className="group relative block overflow-hidden border border-gray-100 bg-[#f8f8fa]"
        >
          <Image
            src={job.image}
            alt={job.imageAlt}
            width={1200}
            height={1500}
            className="h-auto w-full object-contain transition duration-500 group-hover:scale-[1.01]"
            priority
          />
        </a>

        <div>
          <p className="mb-2 text-sm font-bold uppercase tracking-[0.2em] text-primary">
            Position
          </p>
          <h3 className="mb-5 font-['Oswald',sans-serif] text-3xl font-bold uppercase tracking-tight text-secondary">
            {job.title}
          </h3>
          <p className="mb-6 leading-relaxed text-gray-600">{job.summary}</p>
          <div className="space-y-3 border-l-4 border-primary bg-[#f8f8fa] py-4 pl-5 pr-4 text-sm text-gray-700">
            <p>
              <span className="font-semibold text-secondary">Location:</span> {OFFICE_ADDRESS}
            </p>
            <p>
              <span className="font-semibold text-secondary">Email:</span>{" "}
              <a href={`mailto:${CAREER_EMAIL}`} className="text-primary hover:underline">
                {CAREER_EMAIL}
              </a>
            </p>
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
                className="hover:text-primary"
              >
                {WHATSAPP_DISPLAY}
              </a>
            </p>
          </div>
        </div>
      </div>

      <section className="mt-14 bg-[#f8f8fa] px-5 py-12 sm:px-8 lg:px-10">
        <h3 className="mb-2 font-['Oswald',sans-serif] text-3xl font-bold uppercase tracking-tight text-secondary">
          আমরা কাকে খুঁজছি?
        </h3>
        <p className="mb-8 text-gray-600">Who we are looking for</p>
        <ul className="grid gap-3 sm:grid-cols-2">
          {job.qualifications.map((item) => (
            <li
              key={item}
              className="flex gap-3 border-b border-gray-200/80 bg-white px-5 py-4 text-gray-800"
            >
              <span className="mt-0.5 shrink-0 font-bold text-primary">✔</span>
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </section>

      <section className="mt-14 grid gap-12 lg:grid-cols-2">
        <div>
          <h3 className="mb-8 font-['Oswald',sans-serif] text-3xl font-bold uppercase tracking-tight text-secondary">
            আপনার দায়িত্ব
          </h3>
          <ul className="space-y-4">
            {job.responsibilities.map((item, i) => (
              <li key={item} className="flex gap-4 text-gray-800">
                <span className="flex h-8 w-8 shrink-0 items-center justify-center bg-primary text-sm font-bold text-white">
                  {i + 1}
                </span>
                <span className="pt-1">{item}</span>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h3 className="mb-8 font-['Oswald',sans-serif] text-3xl font-bold uppercase tracking-tight text-secondary">
            কেন Achieve Japan?
          </h3>
          <ul className="space-y-4">
            {job.whyUs.map((item) => (
              <li
                key={item}
                className="border-l-4 border-primary bg-[#f8f8fa] px-5 py-4 text-gray-800"
              >
                {item}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="mt-14 bg-secondary px-6 py-14 text-center sm:px-10">
        {isClosed ? (
          <>
            <h3 className="mb-4 font-['Oswald',sans-serif] text-3xl font-bold uppercase tracking-tight text-white sm:text-4xl">
              Position Closed
            </h3>
            <p className="mb-2 text-lg text-white/85">
              This role is no longer accepting applications.
            </p>
            <p className="mb-8 text-white/60">
              Follow Achieve Japan for future career openings.
            </p>
          </>
        ) : (
          <>
            <h3 className="mb-4 font-['Oswald',sans-serif] text-3xl font-bold uppercase tracking-tight text-white sm:text-4xl">
              Apply Now!
            </h3>
            <p className="mb-2 text-lg text-white/85">
              Send your CV via WhatsApp or Email.
            </p>
            <p className="mb-8 text-white/60">
              If you have the skills, we have the opportunity. Apply today!
            </p>
            <div className="mb-10 flex flex-wrap items-center justify-center gap-3">
              <a
                href={mailto}
                className="bg-primary px-8 py-4 text-sm font-bold uppercase tracking-wider text-white transition hover:bg-primary-dark"
              >
                {CAREER_EMAIL}
              </a>
              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="border border-white/25 bg-white/10 px-8 py-4 text-sm font-bold uppercase tracking-wider text-white transition hover:bg-white/20"
              >
                WhatsApp {WHATSAPP_DISPLAY}
              </a>
              <a
                href={`tel:${PHONE_TEL}`}
                className="border border-white/25 px-8 py-4 text-sm font-bold uppercase tracking-wider text-white transition hover:bg-white/10"
              >
                Call {PHONE_DISPLAY}
              </a>
            </div>
          </>
        )}
        <p className="text-sm text-white/55">Achieve Japan · {OFFICE_ADDRESS}</p>
        <p className="mt-4 text-base font-medium text-white/80">
          Learn Japanese. Build Your Future. Go Global.
        </p>
      </section>
    </motion.article>
  );
}

function NihoEventCard() {
  return (
    <motion.div variants={fadeUp} className="w-full">
      <Link
        href={NIHO_EVENT_HREF}
        className="group flex w-full flex-col overflow-hidden border border-primary/30 bg-white text-left transition duration-300 hover:border-primary/60 hover:shadow-[0_16px_40px_-28px_rgba(230,0,35,0.35)] focus:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 sm:flex-row"
      >
      <div className="relative aspect-[16/9] w-full shrink-0 overflow-hidden bg-[#f0f0f3] sm:aspect-auto sm:min-h-[160px] sm:w-56 md:w-72 lg:w-80">
        <Image
          src={NIHO_POSTER}
          alt="Niho Web App Launching & SSW Job Placement event poster"
          fill
          className="object-cover object-top transition duration-700 group-hover:scale-105"
          sizes="(max-width: 640px) 100vw, 320px"
          priority
        />
        <span className="absolute left-3 top-3 bg-primary px-3 py-1 text-[10px] font-black uppercase tracking-[0.16em] text-white">
          Event · 19 Sep
        </span>
      </div>

      <div className="flex min-w-0 flex-1 flex-col justify-center gap-3 p-5 sm:px-6 sm:py-5 md:flex-row md:items-center md:justify-between md:gap-6">
        <div className="min-w-0 flex-1">
          <p className="font-['Oswald',sans-serif] text-xl font-bold uppercase leading-tight tracking-tight text-[#1a1a2e] sm:text-2xl">
            Niho Web App &amp; SSW Placement
          </p>
          <p className="mt-1 text-sm text-gray-500">
            Event · Limited Seats
          </p>

          <div className="mt-3 flex flex-wrap items-center gap-2 text-xs font-medium text-gray-600">
            <span className="bg-[#f8f8fa] px-3 py-1.5">19 September 2026</span>
            <span className="bg-[#f8f8fa] px-3 py-1.5">{NIHO_EVENT_TIME}</span>
            <span className="bg-[#f8f8fa] px-3 py-1.5">Dhaka</span>
          </div>

          <div className="mt-3">
            <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-gray-500">
              Venue
            </p>
            <p className="mt-0.5 text-sm font-semibold text-[#1a1a2e]">
              {NIHO_EVENT_VENUE_NAME}
            </p>
            <p className="mt-0.5 text-sm text-gray-600">{NIHO_EVENT_VENUE_ADDRESS}</p>
          </div>
        </div>

        <div className="flex shrink-0 items-center justify-between gap-4 border-t border-gray-100 pt-4 md:border-t-0 md:pt-0">
          <span className="text-sm font-bold uppercase tracking-wider text-[#1a1a2e] transition group-hover:text-primary">
            View event
          </span>
          <span className="flex h-10 w-10 items-center justify-center bg-primary text-white transition group-hover:bg-primary-dark">
            <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2.5}
                d="M9 5l7 7-7 7"
              />
            </svg>
          </span>
        </div>
      </div>
      </Link>
    </motion.div>
  );
}

function JobCards({
  jobs,
  onSelect,
}: {
  jobs: CareerJob[];
  onSelect: (id: string) => void;
}) {
  const openJobs = jobs.filter((job) => job.status === "open");
  const closedJobs = jobs.filter((job) => job.status === "closed");
  const featuredJob = openJobs.find((job) => job.id === "ssw-agriculture");
  const restOpenJobs = openJobs.filter((job) => job.id !== "ssw-agriculture");

  return (
    <motion.div
      key="cards"
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -8 }}
      transition={{ duration: 0.3 }}
    >
      <div className="mb-10 max-w-2xl">
        <p className="mb-2 text-sm font-bold uppercase tracking-[0.2em] text-primary">
          Careers
        </p>
        <h2 className="font-['Oswald',sans-serif] text-3xl font-bold uppercase tracking-tight text-[#1a1a2e] sm:text-4xl">
          {openJobs.length > 0 ? "Open Positions" : "Current Openings"}
        </h2>
        <p className="mt-3 text-base leading-relaxed text-gray-600">
          Click a card for NIHO Web App or job details.
        </p>
      </div>

      {openJobs.length === 0 && closedJobs.length === 0 ? (
        <div className="border border-gray-200 bg-[#f8f8fa] px-6 py-14 text-center">
          <p className="font-['Oswald',sans-serif] text-2xl font-bold uppercase tracking-tight text-[#1a1a2e]">
            No openings at the moment
          </p>
          <p className="mt-3 text-sm text-gray-600">
            Please check back soon for new career opportunities.
          </p>
        </div>
      ) : null}

      <motion.div
        initial="hidden"
        animate="show"
        variants={stagger}
        className="flex flex-col gap-4"
      >
        {featuredJob ? (
          <JobCard job={featuredJob} onSelect={onSelect} />
        ) : null}
        <NihoEventCard />
        {restOpenJobs.map((job) => (
          <JobCard key={job.id} job={job} onSelect={onSelect} />
        ))}
      </motion.div>

      {closedJobs.length > 0 && (
        <div className={openJobs.length > 0 ? "mt-14" : "mt-4"}>
          {openJobs.length > 0 && (
            <h3 className="mb-6 font-['Oswald',sans-serif] text-xl font-bold uppercase tracking-tight text-gray-500">
              Closed Positions
            </h3>
          )}
          <motion.div
            initial="hidden"
            animate="show"
            variants={stagger}
            className="flex flex-col gap-4"
          >
            {closedJobs.map((job) => (
              <JobCard key={job.id} job={job} onSelect={onSelect} />
            ))}
          </motion.div>
        </div>
      )}
    </motion.div>
  );
}

function JobCard({
  job,
  onSelect,
}: {
  job: CareerJob;
  onSelect: (id: string) => void;
}) {
  const isClosed = job.status === "closed";
  const cardClass = `group flex w-full flex-col overflow-hidden border bg-white text-left transition duration-300 sm:flex-row focus:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 ${
    isClosed
      ? "border-gray-200 opacity-90 hover:border-gray-300"
      : "border-gray-200 hover:border-primary/40 hover:shadow-[0_16px_40px_-28px_rgba(230,0,35,0.35)]"
  }`;

  const inner = (
    <>
      <div className="relative aspect-[16/9] w-full shrink-0 overflow-hidden bg-[#f0f0f3] sm:aspect-auto sm:min-h-[160px] sm:w-56 md:w-72 lg:w-80">
        <Image
          src={job.image}
          alt={job.imageAlt}
          fill
          className={`object-cover object-center transition duration-700 ${
            isClosed ? "grayscale-[40%]" : "group-hover:scale-105"
          }`}
          sizes="(max-width: 640px) 100vw, 320px"
          priority={job.status === "open"}
        />
        <span
          className={`absolute left-3 top-3 px-3 py-1 text-[10px] font-black uppercase tracking-[0.16em] text-white ${
            isClosed ? "bg-gray-500" : "bg-primary"
          }`}
        >
          {job.badge}
        </span>
      </div>

      <div className="flex min-w-0 flex-1 flex-col justify-center gap-3 p-5 sm:px-6 sm:py-5 md:flex-row md:items-center md:justify-between md:gap-6">
        <div className="min-w-0 flex-1">
          <p className="font-['Oswald',sans-serif] text-xl font-bold uppercase leading-tight tracking-tight text-[#1a1a2e] sm:text-2xl">
            {job.shortTitle}
          </p>
          <p className="mt-1 text-sm text-gray-500">{job.type}</p>

          <div className="mt-3 flex flex-wrap items-center gap-2 text-xs font-medium text-gray-600">
            <span className="bg-[#f8f8fa] px-3 py-1.5">{job.location}</span>
            <span className="bg-[#f8f8fa] px-3 py-1.5">
              {job.tag ?? "Academic Team"}
            </span>
          </div>

          <div className="mt-3">
            <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-gray-500">
              {job.metaLabel ?? "Salary"}
            </p>
            <p className="mt-0.5 text-sm font-semibold text-[#1a1a2e]">{job.salary}</p>
          </div>
        </div>

        <div className="flex shrink-0 items-center justify-between gap-4 border-t border-gray-100 pt-4 md:border-t-0 md:pt-0">
          <span
            className={`text-sm font-bold uppercase tracking-wider transition ${
              isClosed
                ? "text-gray-500"
                : "text-[#1a1a2e] group-hover:text-primary"
            }`}
          >
            View details
          </span>
          <span
            className={`flex h-10 w-10 items-center justify-center text-white transition ${
              isClosed ? "bg-gray-400" : "bg-primary group-hover:bg-primary-dark"
            }`}
          >
            <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2.5}
                d="M9 5l7 7-7 7"
              />
            </svg>
          </span>
        </div>
      </div>
    </>
  );

  if (job.href) {
    return (
      <motion.div variants={fadeUp} className="w-full">
        <Link href={job.href} className={cardClass}>
          {inner}
        </Link>
      </motion.div>
    );
  }

  return (
    <motion.button
      type="button"
      variants={fadeUp}
      onClick={() => onSelect(job.id)}
      className={cardClass}
    >
      {inner}
    </motion.button>
  );
}

export default function CareerContent() {
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const selectedJob = CAREER_JOBS.find((job) => job.id === selectedId) ?? null;

  const openJob = (id: string) => {
    setSelectedId(id);
    window.requestAnimationFrame(() => {
      document.getElementById("career-openings")?.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    });
  };

  return (
    <main className="flex min-h-screen flex-1 flex-col bg-white">
      <Navbar />

      {/* Hero — listing only composition */}
      <section className="relative overflow-hidden bg-[#1a1a2e] pt-32 pb-16 lg:pt-40 lg:pb-24">
        <div className="absolute inset-0 z-0">
          <Image
            src="/hiring/japanese-teacher-hiring.webp"
            alt=""
            fill
            className="object-cover object-top opacity-25"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#1a1a2e]/75 via-[#1a1a2e]/88 to-[#1a1a2e]" />
        </div>

        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <motion.div
            initial="hidden"
            animate="show"
            variants={stagger}
            className="mx-auto max-w-3xl text-center"
          >
            <motion.p
              variants={fadeUp}
              className="mb-5 font-['Oswald',sans-serif] text-sm font-bold uppercase tracking-[0.35em] text-primary"
            >
              Achieve Japan
            </motion.p>
            <motion.h1
              variants={fadeUp}
              className="mb-5 font-['Oswald',sans-serif] text-4xl font-black uppercase leading-[1.05] tracking-tight text-white sm:text-5xl lg:text-6xl"
            >
              We Are Hiring
            </motion.h1>
            <motion.p
              variants={fadeUp}
              className="mx-auto mb-9 max-w-xl text-base leading-relaxed text-white/75 sm:text-lg"
            >
              Browse open positions — and explore the NIHO Web App for Japan
              study and SSW placement.
            </motion.p>
            <motion.div
              variants={fadeUp}
              className="flex flex-wrap items-center justify-center gap-3"
            >
              <Link
                href={NIHO_EVENT_HREF}
                className="inline-block bg-primary px-8 py-3.5 text-sm font-bold uppercase tracking-wider text-white transition hover:bg-primary-dark"
              >
                NIHO Web App
              </Link>
              <a
                href="#career-openings"
                className="inline-block border border-white/30 bg-white/10 px-8 py-3.5 text-sm font-bold uppercase tracking-wider text-white transition hover:bg-white/20"
              >
                View Positions
              </a>
            </motion.div>
          </motion.div>
        </div>
      </section>

      <section
        id="career-openings"
        className="scroll-mt-28 flex-1 bg-white py-14 lg:py-20"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <AnimatePresence mode="wait">
            {selectedJob ? (
              <JobDetail job={selectedJob} onBack={() => setSelectedId(null)} />
            ) : (
              <JobCards jobs={CAREER_JOBS} onSelect={openJob} />
            )}
          </AnimatePresence>
        </div>
      </section>

      {!selectedJob && (
        <section className="border-t border-gray-100 bg-[#f8f8fa] py-10">
          <div className="mx-auto max-w-7xl px-4 text-center sm:px-6 lg:px-8">
            <p className="text-sm text-gray-500">
              জাপানে কাজের সুযোগ দেখতে চাইলে{" "}
              <Link
                href="/jobopportunity"
                className="font-semibold text-primary hover:underline"
              >
                Job Opportunity
              </Link>
              {" · "}
              <Link href="/" className="font-semibold text-primary hover:underline">
                Back to Home
              </Link>
            </p>
          </div>
        </section>
      )}

      <Footer />
      <WhatsAppButton />
    </main>
  );
}
