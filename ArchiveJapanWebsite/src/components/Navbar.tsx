"use client";

import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useLanguage } from "@/context/LanguageContext";
import FlagIcon, { type FlagCode } from "@/components/FlagIcon";

const languages = [
  { code: "en", flag: "gb" as FlagCode },
  { code: "bn", flag: "bd" as FlagCode },
  { code: "jp", flag: "jp" as FlagCode },
] as const;

export default function Navbar() {
  const { locale, setLocale, t } = useLanguage();

  const langLabel = (code: (typeof languages)[number]["code"]) => {
    if (code === "en") return t("navbar.lang_en");
    if (code === "bn") return t("navbar.lang_bn");
    return t("navbar.lang_jp");
  };
  const pathname = usePathname();
  const sectionHref = (href: string) =>
    href.startsWith("#") && pathname !== "/" ? `/${href}` : href;
  const isCareerPage = pathname === "/career" || pathname.startsWith("/career/");
  const isCarrierPage =
    pathname === "/jobopportunity" || pathname.startsWith("/jobopportunity/");
  const isGalleryPage = pathname === "/gallery" || pathname.startsWith("/gallery/");
  const [scrolled, setScrolled] = useState(false);
  const navSolid = scrolled || isCareerPage || isCarrierPage || isGalleryPage;
  const [mobileOpen, setMobileOpen] = useState(false);
  const [langOpen, setLangOpen] = useState(false);
  const langRef = useRef<HTMLDivElement>(null);

  const activeLang = languages.find((l) => l.code === locale) || languages[0];

  const navLinks = [
    { name: t("navbar.home"), href: "#home" },
    {
      name: t("navbar.programs"),
      href: "#programs",
      submenu: [
        { name: t("navbar.programs_dropdown.jlpt_prep"), href: "/jlpt-preparation" },
        { name: t("navbar.programs_dropdown.jlpt_n5"), href: "/jlpt-n5" },
        {
          name: t("navbar.programs_dropdown.jft_course"),
          href: "/jft-course-in-bangladesh",
        },
        {
          name: t("navbar.programs_dropdown.niho"),
          href: "/career/niho-event#niho-web-app",
        },
        {
          name: t("navbar.programs_dropdown.kawaii"),
          href: "/career/pre-departure",
        },
      ],
    },
    { 
      name: t("navbar.ssw"), 
      href: "/ssw-program",
      submenu: [
        { name: t("navbar.ssw_dropdown.program"), href: "/ssw-program" },
        { name: t("navbar.ssw_dropdown.visa"), href: "/visa-support" },
        { name: t("navbar.ssw_dropdown.job"), href: "/jobopportunity" },
      ]
    },
    { name: t("navbar.career_counseling"), href: "/career-counseling" },
    {
      name: t("navbar.candidates"),
      href: "/why-japan",
      submenu: [
        { name: t("navbar.candidates_dropdown.study"), href: "/study-in-japan" },
        { name: t("navbar.candidates_dropdown.student_visa"), href: "/student-visa" },
        { name: t("navbar.candidates_dropdown.work"), href: "/work-in-japan" },
      ],
    },
    { name: t("navbar.recruiters"), href: "/partners" },
    { name: t("navbar.about"), href: "/about" },
    { name: t("navbar.gallery"), href: "/gallery" },
  ];

  const [hash, setHash] = useState("");
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const [mobileOpenDropdown, setMobileOpenDropdown] = useState<string | null>(null);
  const dropdownRefs = useRef<Record<string, HTMLDivElement | null>>({});

  useEffect(() => {
    const syncHash = () => setHash(typeof window !== "undefined" ? window.location.hash : "");
    syncHash();
    window.addEventListener("hashchange", syncHash);
    return () => window.removeEventListener("hashchange", syncHash);
  }, [pathname]);

  const isNavLinkActive = (href: string) => {
    if (href.startsWith("#")) {
      if (pathname !== "/") return false;
      if (href === "#home") return hash === "" || hash === "#home";
      return hash === href;
    }
    if (href === "/about") return pathname === "/about";
    if (href === "/gallery") return pathname === "/gallery" || pathname.startsWith("/gallery/");
    if (href === "/career-counseling") return pathname === "/career-counseling";
    if (href === "/visa-support") return pathname === "/visa-support";
    if (href === "/ssw-program") return pathname === "/ssw-program";
    if (href === "/jobopportunity")
      return pathname === "/jobopportunity" || pathname.startsWith("/jobopportunity/");
    if (href === "/jlpt-preparation") return pathname === "/jlpt-preparation";
    if (href === "/jlpt-n5") return pathname === "/jlpt-n5";
    if (href === "/jft-course-in-bangladesh")
      return (
        pathname === "/jft-course-in-bangladesh" ||
        pathname.startsWith("/jft-course-in-bangladesh/")
      );
    if (href.startsWith("/career/niho-event"))
      return pathname === "/career/niho-event" || pathname.startsWith("/career/niho-event/");
    if (href.startsWith("/career/pre-departure"))
      return pathname === "/career/pre-departure" || pathname.startsWith("/career/pre-departure/");
    if (href === "/partners") return pathname === "/partners";
    if (href === "/why-japan") return pathname === "/why-japan";
    if (href === "/study-in-japan") return pathname === "/study-in-japan";
    if (href === "/student-visa") return pathname === "/student-visa";
    if (href === "/work-in-japan") return pathname === "/work-in-japan";
    if (href === "/career") return pathname === "/career" || pathname.startsWith("/career/");
    return false;
  };

  const navLinkClass = (active: boolean) =>
    "whitespace-nowrap px-2 py-1.5 text-xs uppercase tracking-wide transition-all duration-300 lg:px-[clamp(3px,0.35vw,10px)] lg:py-2 lg:text-[clamp(10px,0.75vw,14px)] lg:tracking-tight xl:px-[clamp(5px,0.45vw,12px)] xl:text-[clamp(12px,0.8vw,15px)] xl:tracking-normal 2xl:px-3 2xl:text-base cursor-pointer flex items-center gap-0.5 shrink-0 " +
    (active ? "font-bold " : "font-normal ") +
    (active
      ? navSolid
        ? "bg-primary/10 text-primary"
        : "bg-white/15 text-white"
      : "hover:bg-primary/10 hover:text-primary " +
        (navSolid ? "text-gray-700" : "text-white/90 hover:text-white"));

  const careerLinkClass =
    "whitespace-nowrap px-2 py-1.5 text-xs uppercase tracking-wide transition-all duration-300 lg:px-[clamp(3px,0.35vw,10px)] lg:py-2 lg:text-[clamp(10px,0.75vw,14px)] lg:tracking-tight xl:px-[clamp(5px,0.45vw,12px)] xl:text-[clamp(12px,0.8vw,15px)] xl:tracking-normal 2xl:px-3 2xl:text-base shrink-0 " +
    (isCareerPage ? "font-bold " : "font-normal ") +
    (isCareerPage
      ? navSolid
        ? "bg-primary/10 text-primary"
        : "bg-white/15 text-white"
      : "hover:bg-primary/10 hover:text-primary " +
        (navSolid ? "text-gray-700" : "text-white/90 hover:text-white"));

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);

    const handleClickOutside = (event: MouseEvent) => {
      if (langRef.current && !langRef.current.contains(event.target as Node)) {
        setLangOpen(false);
      }
      const clickedInsideAnyDropdown = Object.values(dropdownRefs.current).some(
        (ref) => ref && ref.contains(event.target as Node)
      );
      if (!clickedInsideAnyDropdown) {
        setOpenDropdown(null);
      }
    };
    window.addEventListener("mousedown", handleClickOutside);

    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  return (
    <>
      <motion.nav
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className={`fixed top-0 left-0 right-0 z-50 font-['Oswald',sans-serif] transition-all duration-500 ${
          navSolid
            ? "bg-white/95 backdrop-blur-xl border-b border-gray-100"
            : "bg-black/10 backdrop-blur-sm border-b border-white/10"
        }`}
      >
        <div className="mx-auto w-full max-w-[1600px] px-4 sm:px-6 lg:px-8 xl:px-10">
          <div className="flex min-h-[4.25rem] items-center gap-2 py-2 sm:min-h-[4.75rem] sm:gap-3 lg:min-h-[5rem] lg:gap-[clamp(8px,1vw,16px)] lg:py-2.5 xl:min-h-[5.25rem] xl:gap-[clamp(12px,1.2vw,20px)] 2xl:gap-8">
            <motion.a
              href={sectionHref("#home")}
              className="group relative z-10 flex shrink-0 items-center"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              <Image
                src="/brand/logo.png"
                alt="Achieve Japan — Study, Work, Smile"
                width={640}
                height={200}
                sizes="(max-width: 640px) 260px, (max-width: 1024px) 300px, (max-width: 1536px) 340px, 380px"
                className="h-11 w-auto max-w-[10.5rem] object-contain object-left min-[400px]:h-12 min-[400px]:max-w-[12rem] sm:h-[3.25rem] sm:max-w-[13.5rem] md:max-w-[14.5rem] lg:h-10 lg:max-w-[11rem] xl:h-12 xl:max-w-[13.5rem] 2xl:h-15 2xl:max-w-[17.5rem]"
                priority
              />
            </motion.a>

            {/* Desktop nav links — bounded between logo and actions */}
            <div className="hidden min-w-0 flex-1 items-center justify-center lg:flex">
              <div className="flex max-w-full items-center justify-center gap-x-[clamp(1px,0.15vw,4px)] xl:gap-x-[clamp(2px,0.2vw,6px)] 2xl:gap-x-1">
              {navLinks.map((link) => {
                if (link.submenu) {
                  const isActive = link.submenu.some(sub => isNavLinkActive(sub.href));
                  const isOpen = openDropdown === link.name;
                  return (
                    <div 
                      key={link.name} 
                      className="relative"
                      ref={(el) => { dropdownRefs.current[link.name] = el; }}
                      onMouseEnter={() => setOpenDropdown(link.name)}
                      onMouseLeave={() => setOpenDropdown(null)}
                    >
                      <button
                        type="button"
                        onClick={() => setOpenDropdown(isOpen ? null : link.name)}
                        className={navLinkClass(isActive)}
                      >
                        {link.name}
                        <svg
                          className={`h-3.5 w-3.5 xl:h-4 xl:w-4 transition-transform duration-300 ${isOpen ? "rotate-180" : ""}`}
                          fill="none"
                          viewBox="0 0 24 24"
                          stroke="currentColor"
                        >
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                        </svg>
                      </button>

                      <AnimatePresence>
                        {isOpen && (
                          <motion.div
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: 10 }}
                            className="absolute left-0 mt-2 w-52 overflow-hidden bg-white py-2 border border-gray-100"
                          >
                            {link.submenu.map((sub) => (
                              <Link
                                key={sub.name}
                                href={sectionHref(sub.href)}
                                onClick={() => setOpenDropdown(null)}
                                className={`block px-4 py-2.5 text-sm uppercase tracking-wider transition-colors hover:bg-gray-50 ${
                                  isNavLinkActive(sub.href)
                                    ? "text-primary font-bold"
                                    : "text-gray-700 font-normal"
                                }`}
                              >
                                {sub.name}
                              </Link>
                            ))}
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  );
                }

                const active = isNavLinkActive(link.href);
                return (
                  <motion.a
                    key={link.name}
                    href={sectionHref(link.href)}
                    className={navLinkClass(active)}
                    aria-current={active ? "page" : undefined}
                    whileHover={{ y: -1 }}
                  >
                    {link.name}
                  </motion.a>
                );
              })}
              <Link
                href="/career"
                className={careerLinkClass}
                aria-current={isCareerPage ? "page" : undefined}
              >
                {t("navbar.career")}
              </Link>
              </div>
            </div>

            {/* Desktop actions — language + CTA, fixed width on the right */}
            <div className="hidden shrink-0 items-center gap-1 lg:flex xl:gap-2">
              <div className="relative" ref={langRef}>
                <button
                  type="button"
                  onClick={() => setLangOpen(!langOpen)}
                  aria-label={t("navbar.lang_title")}
                  className={`flex items-center gap-1 px-1.5 py-1.5 text-xs uppercase tracking-wide transition-all duration-300 lg:px-[clamp(6px,0.5vw,10px)] lg:py-2 xl:gap-1.5 xl:px-2.5 xl:text-xs 2xl:text-sm 2xl:gap-2 2xl:px-3 ${
                    navSolid
                      ? "bg-gray-100/80 text-gray-700 hover:bg-gray-100"
                      : "bg-white/15 text-white hover:bg-white/20"
                  }`}
                >
                  <FlagIcon
                    code={activeLang.flag}
                    className="h-[1.125rem] w-[1.625rem] xl:h-5 xl:w-7"
                    title={langLabel(activeLang.code)}
                  />
                  <span className="hidden font-normal leading-tight min-[1400px]:inline">
                    {langLabel(activeLang.code)}
                  </span>
                  <svg
                    className={`h-3.5 w-3.5 shrink-0 transition-transform duration-300 xl:h-4 xl:w-4 ${langOpen ? "rotate-180" : ""}`}
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M19 9l-7 7-7-7"
                    />
                  </svg>
                </button>

                <AnimatePresence>
                  {langOpen && (
                    <motion.div
                      initial={{ opacity: 0, y: 10, scale: 0.95 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: 10, scale: 0.95 }}
                      transition={{ duration: 0.2 }}
                      className="absolute right-0 z-[60] mt-2 w-52 overflow-hidden bg-white py-1 border border-gray-100"
                    >
                      {languages.map((lang) => (
                        <button
                          key={lang.code}
                          type="button"
                          onClick={() => {
                            setLocale(lang.code as "en" | "bn" | "jp");
                            setLangOpen(false);
                          }}
                          className={`flex w-full items-center gap-3 px-4 py-3 text-base uppercase tracking-wide transition-colors hover:bg-gray-50 ${
                            locale === lang.code
                              ? "text-primary font-bold bg-primary/5"
                              : "text-gray-700 font-normal"
                          }`}
                        >
                          <FlagIcon
                            code={lang.flag}
                            className="h-5 w-7"
                            title={langLabel(lang.code)}
                          />
                          <span>{langLabel(lang.code)}</span>
                          {locale === lang.code && (
                            <svg
                              className="ml-auto h-4 w-4"
                              fill="none"
                              viewBox="0 0 24 24"
                              stroke="currentColor"
                            >
                              <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                strokeWidth={3}
                                d="M5 13l4 4L19 7"
                              />
                            </svg>
                          )}
                        </button>
                      ))}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              <motion.a
                href={sectionHref("#contact")}
                className="shrink-0 bg-gradient-to-r from-primary to-primary-dark px-2.5 py-2 text-xs font-semibold uppercase tracking-wide text-white transition-all duration-300 lg:px-[clamp(8px,0.7vw,14px)] lg:py-2 lg:text-[clamp(10px,0.75vw,12px)] xl:px-[clamp(12px,0.9vw,18px)] xl:py-2.5 xl:text-xs 2xl:px-5 2xl:text-base"
                whileHover={{ scale: 1.05, y: -1 }}
                whileTap={{ scale: 0.95 }}
              >
                {t("navbar.cta")}
              </motion.a>
            </div>

            <div className="ml-auto flex shrink-0 items-center gap-2 sm:gap-3 lg:hidden">
              <button
                type="button"
                onClick={() => setMobileOpen(!mobileOpen)}
                className="relative flex h-11 w-11 items-center justify-center p-2 sm:h-12 sm:w-12"
                id="mobile-menu-button"
                aria-label="Toggle menu"
              >
                <div className="flex flex-col gap-1.5">
                  <motion.span
                    animate={mobileOpen ? { rotate: 45, y: 7 } : { rotate: 0, y: 0 }}
                    className={`w-6 h-0.5 transition-colors ${
                      navSolid || mobileOpen ? "bg-gray-900" : "bg-white"
                    }`}
                  />
                  <motion.span
                    animate={mobileOpen ? { opacity: 0 } : { opacity: 1 }}
                    className={`w-6 h-0.5 transition-colors ${
                      navSolid || mobileOpen ? "bg-gray-900" : "bg-white"
                    }`}
                  />
                  <motion.span
                    animate={mobileOpen ? { rotate: -45, y: -7 } : { rotate: 0, y: 0 }}
                    className={`w-6 h-0.5 transition-colors ${
                      navSolid || mobileOpen ? "bg-gray-900" : "bg-white"
                    }`}
                  />
                </div>
              </button>
            </div>
          </div>
        </div>
      </motion.nav>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.4, ease: "easeOut" }}
            className="fixed inset-0 z-40 overflow-y-auto bg-white px-6 pt-24 font-['Oswald',sans-serif] uppercase tracking-wide sm:pt-28 lg:hidden"
          >
            <div className="flex flex-col gap-2 pb-10">
              <h3 className="px-4 py-2 text-xs font-bold text-gray-400 uppercase tracking-widest">
                {t("navbar.nav_title")}
              </h3>
              {navLinks.map((link, i) => {
                if (link.submenu) {
                  const isActive = link.submenu.some(sub => isNavLinkActive(sub.href));
                  const isMobileOpen = mobileOpenDropdown === link.name;
                  return (
                    <div key={link.name} className="flex flex-col">
                      <button
                        onClick={() => setMobileOpenDropdown(isMobileOpen ? null : link.name)}
                        className={`flex items-center justify-between px-4 py-3 text-base transition-all ${
                          isActive
                            ? "bg-primary/10 text-primary font-bold"
                            : "text-gray-800 font-normal"
                        }`}
                      >
                        {link.name}
                        <svg
                          className={`w-5 h-5 transition-transform ${isMobileOpen ? "rotate-90" : ""}`}
                          fill="none"
                          viewBox="0 0 24 24"
                          stroke="currentColor"
                        >
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                        </svg>
                      </button>
                      <AnimatePresence>
                        {isMobileOpen && (
                          <motion.div
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: "auto", opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            className="overflow-hidden bg-gray-50/50 mt-1 ml-4"
                          >
                            {link.submenu.map((sub) => (
                              <Link
                                key={sub.name}
                                href={sectionHref(sub.href)}
                                onClick={() => {
                                  setMobileOpen(false);
                                  setMobileOpenDropdown(null);
                                }}
                                className={`block px-4 py-3 text-sm ${
                                  isNavLinkActive(sub.href)
                                    ? "text-primary font-bold"
                                    : "text-gray-600 font-normal"
                                }`}
                              >
                                {sub.name}
                              </Link>
                            ))}
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  );
                }

                const active = isNavLinkActive(link.href);
                return (
                  <motion.a
                    key={link.name}
                    href={sectionHref(link.href)}
                    onClick={() => setMobileOpen(false)}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.1 }}
                    className={`flex items-center justify-between px-4 py-3 text-base transition-all ${
                      active
                        ? "bg-primary/10 text-primary font-bold"
                        : "text-gray-800 font-normal hover:bg-gray-50 hover:text-primary"
                    }`}
                    aria-current={active ? "page" : undefined}
                  >
                    {link.name}
                    {active ? (
                      <svg
                        className="h-5 w-5 text-primary"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                        aria-hidden
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2.5}
                          d="M5 13l4 4L19 7"
                        />
                      </svg>
                    ) : (
                      <svg
                        className="w-5 h-5 opacity-30"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                        aria-hidden
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M9 5l7 7-7 7"
                        />
                      </svg>
                    )}
                  </motion.a>
                );
              })}
              <Link
                href="/career"
                onClick={() => setMobileOpen(false)}
                className={`flex items-center justify-between px-4 py-3 text-base transition-all hover:bg-gray-50 ${
                  isCareerPage
                    ? "text-primary bg-primary/10 font-bold"
                    : "text-gray-800 font-normal hover:text-primary"
                }`}
                aria-current={isCareerPage ? "page" : undefined}
              >
                {t("navbar.career")}
                {isCareerPage ? (
                  <svg
                    className="h-5 w-5 text-primary"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    aria-hidden
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2.5}
                      d="M5 13l4 4L19 7"
                    />
                  </svg>
                ) : (
                  <svg
                    className="w-5 h-5 opacity-30"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    aria-hidden
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M9 5l7 7-7 7"
                    />
                  </svg>
                )}
              </Link>

              <div className="my-4 h-px bg-gray-100" />

              <h3 className="px-4 py-2 text-xs font-bold text-gray-400 uppercase tracking-widest">
                {t("navbar.lang_title")}
              </h3>
              <div className="grid grid-cols-1 gap-2 mt-2">
                {languages.map((lang, i) => (
                  <motion.button
                    key={lang.code}
                    type="button"
                    onClick={() => {
                      setLocale(lang.code as "en" | "bn" | "jp");
                      setMobileOpen(false);
                    }}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.4 + i * 0.1 }}
                    className={`flex items-center gap-4 px-4 py-4 text-base transition-all ${
                      locale === lang.code
                        ? "bg-primary text-white"
                        : "bg-gray-50 text-gray-700 active:scale-95"
                    }`}
                  >
                    <FlagIcon
                      code={lang.flag}
                      className="h-6 w-9"
                      title={langLabel(lang.code)}
                    />
                    <span
                      className={`leading-tight ${locale === lang.code ? "font-bold" : "font-normal"}`}
                    >
                      {langLabel(lang.code)}
                    </span>
                    {locale === lang.code && (
                      <svg
                        className="w-5 h-5 ml-auto text-white"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={3}
                          d="M5 13l4 4L19 7"
                        />
                      </svg>
                    )}
                  </motion.button>
                ))}
              </div>

              <motion.a
                href={sectionHref("#contact")}
                onClick={() => setMobileOpen(false)}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.8 }}
                className="mt-8 w-full bg-gradient-to-r from-primary to-primary-dark py-5 text-center text-base font-bold text-white"
              >
                {t("navbar.cta")}
              </motion.a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
