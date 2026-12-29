"use client";

import { useState } from "react";
import { SERVICES } from "@/data/services";
import { Reveal } from "@/components/ui/MotionPrimitives";

export function ServicesSection() {
  const [openIndex, setOpenIndex] = useState<string | null>("01");

  const toggle = (index: string) => {
    setOpenIndex((prev) => (prev === index ? null : index));
  };

  return (
    <section
      id="services"
      className="bg-obsidian text-ivory py-[var(--spacing-section-xl)]"
    >
      <div className="editorial-container">
        <div className="editorial-grid items-start gap-y-12">
          <Reveal className="col-span-4 md:col-span-3 lg:col-span-4">
            <p className="type-label text-stone mb-6">
              05 / Expertise &amp; Services
            </p>
            <h2 className="sr-only">Expertise and Services</h2>
            <p className="type-quote text-ivory/90 max-w-[18ch]">
              Every project is considered as a single continuous work — from
              site contour to the weight of a door handle.
            </p>
          </Reveal>

          <div className="col-span-4 md:col-span-5 lg:col-start-6 lg:col-span-7 border-y rule-dark divide-y divide-[var(--color-rule-dark)]">
            {SERVICES.map((service) => {
              const isOpen = openIndex === service.index;
              const panelId = `service-panel-${service.index}`;
              return (
                <div key={service.index}>
                  <button
                    type="button"
                    onClick={() => toggle(service.index)}
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    className="w-full py-7 text-left flex items-center justify-between gap-6 cursor-pointer group"
                  >
                    <div className="flex items-baseline gap-5">
                      <span className="type-label text-stone">
                        {service.index}
                      </span>
                      <h3 className="type-title text-ivory transition-colors duration-300 [@media(hover:hover)]:group-hover:text-stone">
                        {service.title}
                      </h3>
                    </div>

                    <span
                      className={`text-xl font-light text-stone transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                        isOpen ? "rotate-45 text-ivory" : ""
                      }`}
                      aria-hidden="true"
                    >
                      +
                    </span>
                  </button>

                  <div
                    id={panelId}
                    className={`grid transition-[grid-template-rows,opacity] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                      isOpen
                        ? "grid-rows-[1fr] opacity-100"
                        : "grid-rows-[0fr] opacity-0"
                    }`}
                  >
                    <div className="overflow-hidden">
                      <div className="pb-8 pl-0 sm:pl-11 max-w-[54ch]">
                        <p className="type-body text-stone mb-5">
                          {service.summary}
                        </p>
                        <ul className="space-y-2.5">
                          {service.deliverables.map((item) => (
                            <li
                              key={item}
                              className="type-body text-sm text-ivory/85 flex items-center gap-3"
                            >
                              <span
                                className="inline-block shrink-0 grow-0 bg-sage"
                                style={{ width: "5px", height: "5px" }}
                                aria-hidden="true"
                              />
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
