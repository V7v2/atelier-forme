"use client";

import Image from "next/image";
import { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { DESIGN_PROCESS, MATERIALS } from "@/data/materials";
import { HairlineDraw, Reveal } from "@/components/ui/MotionPrimitives";
import { ARCHITECTURAL_EASE } from "@/lib/motion";

export function MaterialsSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const prefersReduced = useReducedMotion();
  const active = MATERIALS[activeIndex];

  return (
    <section
      id="materials"
      className="bg-ivory text-obsidian py-[var(--spacing-section-xl)]"
    >
      <div className="editorial-container">
        {/* Header */}
        <div className="editorial-grid items-end gap-y-6 mb-8">
          <Reveal className="col-span-4 md:col-span-3 lg:col-span-3">
            <p className="type-label text-walnut">
              03 / Materiality &amp; Approach
            </p>
          </Reveal>
          <Reveal delay={0.06} className="col-span-4 md:col-span-5 lg:col-span-8">
            <h2 className="type-display text-obsidian">
              A vocabulary drawn from the earth.
            </h2>
          </Reveal>
        </div>

        <HairlineDraw tone="light" className="mb-[clamp(2.5rem,5vw,4.5rem)]" />

        {/* Interactive Material Index */}
        <div className="editorial-grid items-start gap-y-10">
          <div className="col-span-4 md:col-span-8 lg:col-span-6 divide-y divide-[var(--color-rule-light)] border-y rule-light">
            {MATERIALS.map((item, idx) => {
              const isActive = idx === activeIndex;
              return (
                <div key={item.index}>
                  <button
                    type="button"
                    onClick={() => setActiveIndex(idx)}
                    onMouseEnter={() => setActiveIndex(idx)}
                    onFocus={() => setActiveIndex(idx)}
                    aria-expanded={isActive}
                    className="w-full py-6 lg:py-8 text-left flex items-start justify-between gap-6 cursor-pointer group focus-visible:outline-offset-[-4px]"
                  >
                    <div className="flex items-baseline gap-5">
                      <span
                        className={`type-label transition-colors duration-300 ${
                          isActive ? "text-obsidian" : "text-walnut"
                        }`}
                      >
                        {item.index}
                      </span>
                      <div>
                        <h3
                          className={`type-title transition-colors duration-300 ${
                            isActive
                              ? "text-obsidian"
                              : "text-obsidian/70 [@media(hover:hover)]:group-hover:text-obsidian"
                          }`}
                        >
                          {item.title}
                        </h3>
                        <p className="type-label text-walnut mt-2">
                          {item.subtitle}
                        </p>
                        {isActive && (
                          <p className="type-body text-obsidian/80 mt-4 max-w-[46ch]">
                            {item.description}
                          </p>
                        )}
                      </div>
                    </div>

                    <span
                      className={`mt-4 inline-block shrink-0 grow-0 transition-colors duration-300 ${
                        isActive ? "bg-obsidian" : "bg-sage/60"
                      }`}
                      style={{ width: "6px", height: "6px" }}
                      aria-hidden="true"
                    />
                  </button>

                  {/* Inline image preview on mobile/tablet */}
                  {isActive && (
                    <div className="lg:hidden pb-6">
                      <div className="relative aspect-[4/3] w-full overflow-hidden bg-stone/20">
                        <Image
                          src={item.image}
                          alt={item.alt}
                          fill
                          sizes="100vw"
                          className="object-cover object-center"
                        />
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          {/* Sticky vertical macro preview on desktop — pre-mounted for zero-flash crossfade */}
          <div className="hidden lg:block lg:col-start-8 lg:col-span-5 lg:sticky lg:top-[108px]">
            <div className="relative aspect-[4/5] w-full overflow-hidden bg-stone/20">
              {MATERIALS.map((item, idx) => {
                const isActive = idx === activeIndex;
                return (
                  <motion.div
                    key={item.index}
                    initial={false}
                    animate={{
                      opacity: isActive ? 1 : 0,
                      scale: prefersReduced ? 1 : isActive ? 1 : 1.03,
                    }}
                    transition={{
                      duration: prefersReduced ? 0.1 : 0.55,
                      ease: ARCHITECTURAL_EASE,
                    }}
                    className="absolute inset-0"
                    aria-hidden={!isActive}
                  >
                    <Image
                      src={item.image}
                      alt={item.alt}
                      fill
                      loading="eager"
                      sizes="40vw"
                      className="object-cover object-center"
                    />
                  </motion.div>
                );
              })}
            </div>
            <div className="flex items-center justify-between gap-4 mt-3">
              <span className="type-label text-walnut">
                PLATE {active.index} — {active.title}
              </span>
              <span className="type-label text-walnut">MACRO STUDY</span>
            </div>
          </div>
        </div>

        {/* 3-Step Design Process Strip */}
        <div className="mt-[clamp(4rem,8vw,6.5rem)] pt-10 border-t rule-light">
          <div className="editorial-grid gap-y-8">
            {DESIGN_PROCESS.map((step, idx) => (
              <Reveal
                key={step.numeral}
                delay={idx * 0.08}
                className="col-span-4 md:col-span-8 lg:col-span-4"
              >
                <p className="font-serif text-2xl text-walnut mb-3">
                  {step.numeral}
                </p>
                <h3 className="type-lead text-obsidian font-normal mb-2">
                  {step.title}
                </h3>
                <p className="type-body text-sm text-obsidian/75 max-w-[36ch]">
                  {step.copy}
                </p>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
