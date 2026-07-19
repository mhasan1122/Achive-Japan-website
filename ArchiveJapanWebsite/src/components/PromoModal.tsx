"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X } from "lucide-react";

// Module-level variable to track if the banner was already shown/dismissed during this page lifecycle.
// This persists across Next.js client-side navigation (preventing popups on tab/route changes),
// but resets on a full page reload/refresh.
let hasShownPromoThisSession = false;

export default function PromoModal() {
  const [isOpen, setIsOpen] = useState(false);
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);

    // August 2, 2026 local time. Month is 0-indexed (7 = August). Shows up to and including August 1
    const expiryDate = new Date(2026, 7, 2); 
    const isWithinDateRange = new Date() < expiryDate;

    if (isWithinDateRange && !hasShownPromoThisSession) {
      const timer = setTimeout(() => {
        setIsOpen(true);
      }, 1000);
      return () => clearTimeout(timer);
    }
  }, []);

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
            className="relative w-full max-w-[90vw] md:max-w-2xl lg:max-w-3xl bg-neutral-900 rounded-2xl overflow-hidden shadow-2xl border border-white/10 z-10 select-none"
          >
            {/* Close Button */}
            <button
              onClick={handleClose}
              className="absolute top-4 right-4 z-20 flex items-center justify-center w-10 h-10 rounded-full bg-black/60 hover:bg-black/80 text-white hover:text-red-400 hover:scale-110 active:scale-95 transition-all duration-200 border border-white/15 shadow-lg backdrop-blur-md cursor-pointer"
              aria-label="Close promo banner"
            >
              <X className="w-5 h-5" />
            </button>

            {/* Banner Image wrapper with Facebook link */}
            <a
              href="https://www.facebook.com/share/p/14ipEH3HfYC/"
              target="_blank"
              rel="noopener noreferrer"
              onClick={handleClose}
              className="relative w-full h-full max-h-[80vh] flex items-center justify-center bg-black/20 hover:opacity-95 transition-opacity cursor-pointer group"
            >
              <img
                src="/banar/poster.jpeg"
                alt="Promo Banner"
                className="w-full h-auto max-h-[75vh] object-contain group-hover:scale-[1.01] transition-transform duration-500"
                draggable={false}
              />

              {/* Floating Facebook Badge with bounce/pulse animation */}
              <motion.div
                animate={{ y: [0, -6, 0] }}
                transition={{
                  repeat: Infinity,
                  duration: 2.2,
                  ease: "easeInOut",
                }}
                className="absolute bottom-6 right-6 z-20 flex items-center gap-2 px-4 py-2 rounded-full bg-[#1877F2] text-white text-sm font-semibold shadow-xl border border-white/20 select-none group-hover:scale-105 transition-transform duration-300"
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
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
