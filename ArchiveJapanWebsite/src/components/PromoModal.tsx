"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, ChevronLeft, ChevronRight } from "lucide-react";

// Module-level variable to track if the banner was already shown/dismissed during this page lifecycle.
// This persists across Next.js client-side navigation (preventing popups on tab/route changes),
// but resets on a full page reload/refresh.
let hasShownPromoThisSession = false;

const banners = [
  {
    src: "/banar/AJ-COVER-01.webp",
    link: "https://www.facebook.com/achievejapanssw/posts/pfbid0dbnRcAx7H8VxNrLfHANTdmUNLftEnFHSCbeu6jrciPCCjt14B3HAbfqVXVdyJGW7l",
    alt: "Achieve Japan — Japanese language & SSW skill training institute promotional banner",
  },
  {
    src: "/banar/Flight.webp",
    link: "https://www.facebook.com/achievejapanssw",
    alt: "Dhaka–Narita direct flight resumes — Biman Bangladesh Airlines promotional poster",
  },
  {
    src: "/banar/banar.webp",
    link: "https://www.facebook.com/achievejapanssw",
    alt: "Achieve Japan SSW Promotion Banner",
  },
  {
    src: "/banar/poster.webp",
    link: "https://www.facebook.com/achievejapanssw",
    alt: "Achieve Japan SSW Special Poster",
  },
];

export default function PromoModal() {
  const [isOpen, setIsOpen] = useState(false);
  const [isMounted, setIsMounted] = useState(false);
  const [currentIdx, setCurrentIdx] = useState(0);
  const [isHovered, setIsHovered] = useState(false);

  useEffect(() => {
    setIsMounted(true);

    // October 1, 2026 local time. Month is 0-indexed (9 = October). Shows through September 30
    const expiryDate = new Date(2026, 9, 1);
    const isWithinDateRange = new Date() < expiryDate;

    if (isWithinDateRange && !hasShownPromoThisSession) {
      const timer = setTimeout(() => {
        setIsOpen(true);
      }, 1000);
      return () => clearTimeout(timer);
    }
  }, []);

  // Auto-rotation effect
  useEffect(() => {
    if (!isOpen || isHovered) return;

    const interval = setInterval(() => {
      setCurrentIdx((prev) => (prev + 1) % banners.length);
    }, 5000);

    return () => clearInterval(interval);
  }, [isOpen, isHovered]);

  // Prevent scroll when modal is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  // Handle escape key to close
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        handleClose();
      }
    };
    if (isOpen) {
      window.addEventListener("keydown", handleKeyDown);
    }
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen]);

  const handleClose = () => {
    setIsOpen(false);
    hasShownPromoThisSession = true;
  };

  const handlePrev = (e: React.MouseEvent) => {
    e.stopPropagation();
    e.preventDefault();
    setCurrentIdx((prev) => (prev - 1 + banners.length) % banners.length);
  };

  const handleNext = (e: React.MouseEvent) => {
    e.stopPropagation();
    e.preventDefault();
    setCurrentIdx((prev) => (prev + 1) % banners.length);
  };

  const handleDotClick = (e: React.MouseEvent, index: number) => {
    e.stopPropagation();
    e.preventDefault();
    setCurrentIdx(index);
  };

  if (!isMounted) return null;

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 md:p-6">
          {/* Backdrop Overlay */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            onClick={handleClose}
            className="absolute inset-0 bg-black/75 backdrop-blur-[1px] cursor-pointer"
          />

          {/* Modal Container */}
          <motion.div
            initial={{ scale: 0.95, opacity: 0, y: 20 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.95, opacity: 0, y: 20 }}
            transition={{ type: "spring", duration: 0.5, bounce: 0.2 }}
            className="relative w-full max-w-[95vw] md:max-w-3xl lg:max-w-4xl xl:max-w-5xl bg-neutral-900 rounded-2xl overflow-hidden shadow-2xl border border-white/10 z-10 select-none group"
          >
            {/* Close Button */}
            <button
              onClick={handleClose}
              className="absolute top-4 right-4 z-30 flex items-center justify-center w-10 h-10 rounded-full bg-black/60 hover:bg-black/80 text-white hover:text-red-400 hover:scale-110 active:scale-95 transition-all duration-200 border border-white/15 shadow-lg backdrop-blur-md cursor-pointer"
              aria-label="Close promo banner"
            >
              <X className="w-5 h-5" />
            </button>

            {/* Banner Image wrapper with Facebook link */}
            <a
              href={banners[currentIdx].link}
              target="_blank"
              rel="noopener noreferrer"
              onClick={handleClose}
              className="relative w-full h-full max-h-[90vh] flex items-center justify-center bg-black/20 hover:opacity-95 transition-opacity cursor-pointer overflow-hidden"
              onMouseEnter={() => setIsHovered(true)}
              onMouseLeave={() => setIsHovered(false)}
            >
              <AnimatePresence mode="wait">
                <motion.img
                  key={currentIdx}
                  src={banners[currentIdx].src}
                  alt={banners[currentIdx].alt}
                  initial={{ opacity: 0, scale: 0.98 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.98 }}
                  transition={{ duration: 0.3 }}
                  className="w-full h-auto max-h-[85vh] object-contain group-hover:scale-[1.01] transition-transform duration-500"
                  draggable={false}
                />
              </AnimatePresence>

              {/* Floating Facebook Badge with bounce/pulse animation */}
              <motion.div
                animate={{ y: [0, -6, 0] }}
                transition={{
                  repeat: Infinity,
                  duration: 2.2,
                  ease: "easeInOut",
                }}
                className="absolute bottom-6 left-6 z-20 flex items-center gap-2 px-4 py-2 rounded-full bg-[#1877F2] text-white text-sm font-semibold shadow-xl border border-white/20 select-none group-hover:scale-105 transition-transform duration-300"
              >
                <div className="relative flex items-center justify-center w-5 h-5">
                  <span className="absolute inset-0 rounded-full bg-white animate-ping opacity-30" />
                  <svg
                    viewBox="0 0 24 24"
                    className="w-4 h-4 relative z-10 fill-current"
                  >
                    <path d="M22 12c0-5.52-4.48-10-10-10S2 6.48 2 12c0 4.84 3.44 8.87 8 9.8V15H8v-3h2V9.5C10 7.57 11.57 6 13.5 6H16v3h-2c-.55 0-1 .45-1 1v2h3v3h-3v6.95c4.56-.93 8-4.96 8-9.75z" />
                  </svg>
                </div>
                <span>View details on Facebook</span>
              </motion.div>
            </a>

            {/* Navigation Arrows */}
            <button
              onClick={handlePrev}
              onMouseEnter={() => setIsHovered(true)}
              onMouseLeave={() => setIsHovered(false)}
              className="absolute left-4 top-1/2 -translate-y-1/2 z-20 flex items-center justify-center w-10 h-10 rounded-full bg-black/60 hover:bg-black/80 text-white hover:scale-110 active:scale-95 transition-all duration-200 border border-white/15 shadow-lg backdrop-blur-md cursor-pointer opacity-0 group-hover:opacity-100"
              aria-label="Previous slide"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>

            <button
              onClick={handleNext}
              onMouseEnter={() => setIsHovered(true)}
              onMouseLeave={() => setIsHovered(false)}
              className="absolute right-4 top-1/2 -translate-y-1/2 z-20 flex items-center justify-center w-10 h-10 rounded-full bg-black/60 hover:bg-black/80 text-white hover:scale-110 active:scale-95 transition-all duration-200 border border-white/15 shadow-lg backdrop-blur-md cursor-pointer opacity-0 group-hover:opacity-100"
              aria-label="Next slide"
            >
              <ChevronRight className="w-5 h-5" />
            </button>

            {/* Dot Indicators */}
            <div
              className="absolute bottom-6 left-1/2 -translate-x-1/2 z-20 flex gap-2"
              onMouseEnter={() => setIsHovered(true)}
              onMouseLeave={() => setIsHovered(false)}
            >
              {banners.map((_, index) => (
                <button
                  key={index}
                  onClick={(e) => handleDotClick(e, index)}
                  className={`w-2.5 h-2.5 rounded-full transition-all duration-300 border border-white/20 cursor-pointer ${
                    index === currentIdx
                      ? "bg-white scale-125 w-6"
                      : "bg-white/45 hover:bg-white/70"
                  }`}
                  aria-label={`Go to slide ${index + 1}`}
                />
              ))}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
