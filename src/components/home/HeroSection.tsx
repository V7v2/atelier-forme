"use client";

import Image from "next/image";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { ARCHITECTURAL_EASE } from "@/lib/motion";

export function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const prefersReduced = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });

  const parallaxY = useTransform(scrollYProgress, [0, 1], ["0%", "10%"]);

  return (
    <section
      id="top"
      ref={sectionRef}
      className="relative h-[100svh] min-h-[640px] max-h-[1120px] w-full overflow-hidden bg-obsidian text-ivory"
    >
      {/* Full-bleed background plate — always rendered visible immediately for LCP */}
      <motion.div
        style={prefersReduced ? undefined : { y: parallaxY }}
        initial={prefersReduced ? false : { scale: 1.05 }}
        animate={{ scale: 1 }}
        transition={{ duration: 1.4, ease: ARCHITECTURAL_EASE }}
        className="absolute inset-0 will-change-transform"
      >
        <Image
          src="/images/hero/hero-water-reflection.jpg"
          alt="Minimalist stone architecture reflected in a calm pool of still water"
          fill
          priority
          sizes="100vw"
          className="object-cover object-center saturate-[0.72] contrast-[1.06] brightness-[0.86]"
        />
      </motion.div>

      {/* Restrained scrim strictly for WCAG AAA text legibility */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "linear-gradient(180deg, rgba(23,23,20,0.68) 0%, rgba(23,23,20,0.34) 24%, rgba(23,23,20,0.14) 44%, rgba(23,23,20,0.58) 72%, rgba(23,23,20,0.88) 100%)",
        }}
        aria-hidden="true"
      />

      {/* Foreground architectural composition */}
      <div className="relative z-10 flex h-full flex-col justify-between editorial-container pt-[96px] md:pt-[116px] pb-[clamp(2rem,5vh,4rem)]">
        {/* Top-right studio practice indicator */}
        <div className="editorial-grid">
          <div className="col-span-4 md:col-span-8 lg:col-start-9 lg:col-span-4 lg:text-right flex flex-col lg:items-end gap-1.5">
            <p className="type-label text-ivory">
              HYD · INDIA / INTERNATIONAL PRACTICE
            </p>
            <p className="type-label text-ivory/88">
              CONCEPTUAL ARCHITECTURE &amp; INTERIORS
            </p>
          </div>
        </div>

        {/* Bottom monumental lockup */}
        <div className="editorial-grid items-end gap-y-8">
          <div className="col-span-4 md:col-span-8 lg:col-span-9">
            <h1 className="type-hero text-ivory">
              <span className="block overflow-hidden">
                <motion.span
                  className="block"
                  initial={prefersReduced ? false : { y: "100%" }}
                  animate={{ y: "0%" }}
                  transition={{ duration: 1.0, ease: ARCHITECTURAL_EASE }}
                >
                  Architecture shaped
                </motion.span>
              </span>
              <span className="block overflow-hidden">
                <motion.span
                  className="block"
                  initial={prefersReduced ? false : { y: "100%" }}
                  animate={{ y: "0%" }}
                  transition={{
                    duration: 1.05,
                    delay: 0.1,
                    ease: ARCHITECTURAL_EASE,
                  }}
                >
                  <em className="italic">by stillness &amp; light</em>
                </motion.span>
              </span>
            </h1>
          </div>

          <motion.div
            initial={prefersReduced ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.25, ease: ARCHITECTURAL_EASE }}
            className="col-span-4 md:col-span-8 lg:col-span-3 flex items-end justify-between lg:flex-col lg:items-end gap-6"
          >
            <p className="type-body text-sm text-ivory/85 max-w-[30ch] lg:text-right">
              Form follows feeling. Thoughtful residences shaped through
              material, climate, and human quietude.
            </p>
            <a
              href="#works"
              className="group inline-flex flex-col items-end gap-2 type-label text-stone hover:text-ivory transition-colors shrink-0"
            >
              <span>Scroll</span>
              <span
                className="block h-10 w-px bg-stone/60 transition-transform duration-500 origin-top [@media(hover:hover)]:group-hover:scale-y-125 [@media(hover:hover)]:group-hover:bg-ivory"
                aria-hidden="true"
              />
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
