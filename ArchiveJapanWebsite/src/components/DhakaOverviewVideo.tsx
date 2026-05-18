"use client";

import { motion, useInView } from "framer-motion";
import { useEffect, useRef } from "react";

const DHAKA_OVERVIEW_VIDEO =
  "/video/" +
  encodeURIComponent(
    "Dhaka in Motion 🇧🇩  Cinematic 4K Journey Through Bangladesh’s Capital_720p.mp4"
  );

export default function DhakaOverviewVideo() {
  const sectionRef = useRef<HTMLElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const isInView = useInView(sectionRef, { amount: 0.4, margin: "-60px 0px" });

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    if (isInView) {
      video.play().catch(() => {});
    } else {
      video.pause();
    }
  }, [isInView]);

  return (
    <section ref={sectionRef} className="py-24 bg-white">
      <motion.div
        className="max-w-7xl mx-auto px-6 lg:px-12"
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
      >
        <motion.div
          className="text-center mb-10 md:mb-12"
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.1 }}
        >
          <span className="inline-block px-4 py-1.5 mb-4 text-xs font-black tracking-[0.2em] uppercase text-primary bg-primary/10">
            Bangladesh
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-gray-900 tracking-tight">
            Overview of <span className="text-primary">Dhaka</span>
          </h2>
          <p className="mt-4 text-gray-600 text-base md:text-lg max-w-2xl mx-auto leading-relaxed">
            A cinematic glimpse of Bangladesh&apos;s capital — the city where many of our
            students begin their journey to Japan.
          </p>
        </motion.div>

        {/* Decorative frame */}
        <div className="relative mx-auto max-w-5xl">
          <motion.div
            className="absolute -inset-3 md:-inset-4 rounded-[2rem] md:rounded-[2.5rem] bg-gradient-to-br from-primary via-[#c4001f] to-[#1a1a2e] opacity-90 blur-[1px]"
            aria-hidden
          />
          <div className="relative rounded-[1.75rem] md:rounded-[2.25rem] p-[3px] md:p-1 bg-gradient-to-br from-primary via-primary/90 to-secondary shadow-2xl shadow-primary/20">
            <motion.div
              className="rounded-[1.6rem] md:rounded-[2.1rem] bg-[#0f0f1a] p-3 md:p-4"
              initial={{ opacity: 0, scale: 0.98 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.55, delay: 0.15 }}
            >
              <div className="relative rounded-xl md:rounded-2xl overflow-hidden ring-1 ring-white/10 shadow-[inset_0_0_60px_rgba(0,0,0,0.45)]">
                <video
                  ref={videoRef}
                  className="w-full aspect-video object-cover bg-black"
                  muted
                  loop
                  playsInline
                  preload="metadata"
                  controls
                  aria-label="Overview of Dhaka — cinematic journey through Bangladesh's capital"
                >
                  <source src={DHAKA_OVERVIEW_VIDEO} type="video/mp4" />
                  Your browser does not support embedded video playback.
                </video>

                {!isInView && (
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="absolute inset-0 flex items-center justify-center bg-black/35 pointer-events-none"
                    aria-hidden
                  >
                    <span className="px-5 py-2.5 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-white text-sm font-semibold tracking-wide">
                      Scroll to play
                    </span>
                  </motion.div>
                )}
              </div>

              <div className="mt-3 md:mt-4 flex flex-wrap items-center justify-between gap-2 px-1 text-white/50 text-xs font-medium tracking-wide">
                <span>Dhaka in Motion · 4K</span>
                <span className="text-primary/90">
                  {isInView ? "Now playing" : "Paused"}
                </span>
              </div>
            </motion.div>
          </div>

          {/* Corner accents */}
          <span
            className="absolute -top-1 -left-1 w-8 h-8 border-t-2 border-l-2 border-primary rounded-tl-lg pointer-events-none"
            aria-hidden
          />
          <span
            className="absolute -top-1 -right-1 w-8 h-8 border-t-2 border-r-2 border-primary rounded-tr-lg pointer-events-none"
            aria-hidden
          />
          <span
            className="absolute -bottom-1 -left-1 w-8 h-8 border-b-2 border-l-2 border-primary rounded-bl-lg pointer-events-none"
            aria-hidden
          />
          <span
            className="absolute -bottom-1 -right-1 w-8 h-8 border-b-2 border-r-2 border-primary rounded-br-lg pointer-events-none"
            aria-hidden
          />
        </div>
      </motion.div>
    </section>
  );
}
