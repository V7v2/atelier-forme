"use client";

import Image from "next/image";
import Link from "next/link";
import { PROJECTS, type ConceptualProject } from "@/data/projects";
import { HairlineDraw, ImageCurtain, Reveal } from "@/components/ui/MotionPrimitives";
import { UnderlineLink } from "@/components/ui/UnderlineLink";

function ProjectMeta({
  project,
  compact = false,
}: {
  project: ConceptualProject;
  compact?: boolean;
}) {
  return (
    <div className={compact ? "pt-6" : "pt-6 lg:pt-0"}>
      <div className="flex items-center justify-between gap-4 mb-4">
        <span className="type-label text-walnut">{project.index} / 03</span>
        <span className="type-label text-walnut border border-sage/60 px-2.5 py-1">
          {project.status}
        </span>
      </div>

      <h3 className="type-title text-obsidian mb-4">
        <Link
          href={`/projects/${project.slug}`}
          className="transition-colors duration-300 [@media(hover:hover)]:hover:text-walnut"
        >
          {project.title}
        </Link>
      </h3>

      <p className="type-body text-obsidian/80 max-w-[44ch] mb-6">
        {project.thesis}
      </p>

      <dl className="border-t rule-light divide-y divide-[var(--color-rule-light)] mb-6">
        <div className="flex justify-between gap-4 py-2.5">
          <dt className="type-label text-walnut">Location</dt>
          <dd className="type-body text-sm text-obsidian text-right">
            {project.location}
          </dd>
        </div>
        <div className="flex justify-between gap-4 py-2.5">
          <dt className="type-label text-walnut">Area</dt>
          <dd className="type-body text-sm text-obsidian text-right tabular-nums">
            {project.approxArea}
          </dd>
        </div>
        <div className="flex justify-between gap-4 py-2.5">
          <dt className="type-label text-walnut">Palette</dt>
          <dd className="type-body text-sm text-obsidian text-right">
            {project.primaryPalette}
          </dd>
        </div>
      </dl>

      <UnderlineLink href={`/projects/${project.slug}`}>
        View Monograph →
      </UnderlineLink>
    </div>
  );
}

export function SelectedProjects() {
  const [p1, p2, p3] = PROJECTS;

  return (
    <section
      id="works"
      className="bg-ivory text-obsidian py-[var(--spacing-section-xl)]"
    >
      <div className="editorial-container">
        {/* Section header */}
        <div className="editorial-grid items-end gap-y-6 mb-8">
          <Reveal className="col-span-4 md:col-span-3 lg:col-span-3">
            <p className="type-label text-walnut">01 / Selected Works</p>
          </Reveal>
          <Reveal delay={0.06} className="col-span-4 md:col-span-5 lg:col-span-6">
            <h2 className="type-display text-obsidian">
              Three residences, conceived as studies in light and weight.
            </h2>
          </Reveal>
          <Reveal
            delay={0.12}
            className="col-span-4 md:col-span-8 lg:col-span-3 lg:text-right"
          >
            <p className="type-label text-walnut">
              Fictional Conceptual Studies
            </p>
          </Reveal>
        </div>

        <HairlineDraw tone="light" className="mb-[clamp(3.5rem,7vw,6.5rem)]" />

        {/* Project 01 — Dominant Horizontal Plate */}
        <article className="editorial-grid items-end gap-y-6 mb-[clamp(5rem,10vw,9rem)]">
          <div className="col-span-4 md:col-span-8 lg:col-span-8">
            <Link
              href={`/projects/${p1.slug}`}
              className="group block"
              aria-label={`View monograph for ${p1.title} (Conceptual Study)`}
            >
              <ImageCurtain>
                <div className="relative aspect-[16/10] w-full overflow-hidden bg-stone/20">
                  <Image
                    src={p1.heroImage}
                    alt={p1.heroAlt}
                    fill
                    sizes="(max-width: 1023px) 100vw, 66vw"
                    className={`object-cover object-center transition-transform duration-[850ms] ease-[cubic-bezier(0.22,1,0.36,1)] [@media(hover:hover)]:group-hover:scale-[1.035] ${p1.heroFilterClass ?? ""}`}
                  />
                </div>
              </ImageCurtain>
            </Link>
          </div>

          <Reveal
            delay={0.1}
            className="col-span-4 md:col-span-8 lg:col-start-10 lg:col-span-3"
          >
            <ProjectMeta project={p1} />
          </Reveal>
        </article>

        {/* Project 02 — Offset Vertical Portrait */}
        <article className="editorial-grid items-start gap-y-8 mb-[clamp(5rem,10vw,9rem)]">
          <Reveal
            delay={0.08}
            className="col-span-4 md:col-span-4 lg:col-start-2 lg:col-span-3 order-2 lg:order-1"
          >
            <ProjectMeta project={p2} />
          </Reveal>

          <div className="col-span-4 md:col-span-4 lg:col-start-6 lg:col-span-6 order-1 lg:order-2">
            <Link
              href={`/projects/${p2.slug}`}
              className="group block"
              aria-label={`View monograph for ${p2.title} (Conceptual Study)`}
            >
              <ImageCurtain>
                <div className="relative aspect-[4/5] w-full overflow-hidden bg-stone/20">
                  <Image
                    src={p2.heroImage}
                    alt={p2.heroAlt}
                    fill
                    sizes="(max-width: 767px) 100vw, (max-width: 1023px) 50vw, 48vw"
                    className={`object-cover object-center transition-transform duration-[850ms] ease-[cubic-bezier(0.22,1,0.36,1)] [@media(hover:hover)]:group-hover:scale-[1.035] ${p2.heroFilterClass ?? ""}`}
                  />
                </div>
              </ImageCurtain>
            </Link>
          </div>
        </article>

        {/* Project 03 — Dual-Plate Editorial Spread */}
        <article className="editorial-grid items-start gap-y-8">
          <div className="col-span-4 md:col-span-8 lg:col-span-7">
            <Link
              href={`/projects/${p3.slug}`}
              className="group block"
              aria-label={`View monograph for ${p3.title} (Conceptual Study)`}
            >
              <ImageCurtain>
                <div className="relative aspect-[4/3] w-full overflow-hidden bg-stone/20">
                  <Image
                    src={p3.heroImage}
                    alt={p3.heroAlt}
                    fill
                    sizes="(max-width: 1023px) 100vw, 58vw"
                    className={`object-cover object-center transition-transform duration-[850ms] ease-[cubic-bezier(0.22,1,0.36,1)] [@media(hover:hover)]:group-hover:scale-[1.035] ${p3.heroFilterClass ?? ""}`}
                  />
                </div>
              </ImageCurtain>
            </Link>

            <Reveal delay={0.08}>
              <ProjectMeta project={p3} compact />
            </Reveal>
          </div>

          {p3.secondaryImage && (
            <div className="hidden lg:block lg:col-start-9 lg:col-span-4 lg:-mt-16">
              <Link
                href={`/projects/${p3.slug}`}
                className="group block"
                aria-label={`Detail view for ${p3.title}`}
              >
                <ImageCurtain delay={0.14}>
                  <div className="relative aspect-[3/4] w-full overflow-hidden bg-stone/20">
                    <Image
                      src={p3.secondaryImage}
                      alt={p3.secondaryAlt ?? p3.heroAlt}
                      fill
                      sizes="32vw"
                      className="object-cover object-center transition-transform duration-[850ms] ease-[cubic-bezier(0.22,1,0.36,1)] [@media(hover:hover)]:group-hover:scale-[1.035]"
                    />
                  </div>
                </ImageCurtain>
              </Link>
              <p className="type-label text-walnut mt-3">
                DETAIL — Filtered morning light on timber millwork
              </p>
            </div>
          )}
        </article>
      </div>
    </section>
  );
}
