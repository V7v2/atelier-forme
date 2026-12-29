import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  PROJECTS,
  getNextProject,
  getProjectBySlug,
} from "@/data/projects";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import {
  HairlineDraw,
  ImageCurtain,
  Reveal,
} from "@/components/ui/MotionPrimitives";

export function generateStaticParams() {
  return PROJECTS.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) return {};
  return {
    title: `${project.title} (Conceptual Study)`,
    description: project.thesis,
  };
}

export default async function ProjectMonographPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) notFound();

  const nextProject = getNextProject(slug);

  return (
    <>
      <Header />
      <main id="main-content">
        {/* 1. Monograph Hero */}
        <section className="relative h-[76svh] min-h-[540px] max-h-[760px] w-full overflow-hidden bg-obsidian text-ivory">
          <Image
            src={project.heroImage}
            alt={project.heroAlt}
            fill
            priority
            sizes="100vw"
            className={`object-cover object-center ${project.heroFilterClass ?? ""}`}
          />
          <div
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                "linear-gradient(180deg, rgba(23,23,20,0.52) 0%, rgba(23,23,20,0.16) 40%, rgba(23,23,20,0.62) 76%, rgba(23,23,20,0.9) 100%)",
            }}
            aria-hidden="true"
          />

          <div className="relative z-10 flex h-full flex-col justify-between editorial-container pt-[96px] md:pt-[116px] pb-[clamp(2rem,5vh,4rem)]">
            <div className="flex items-center justify-between gap-4">
              <Link
                href="/#works"
                className="type-nav text-ivory/90 hover:text-ivory transition-colors inline-flex items-center gap-2 min-h-[44px]"
              >
                ← All Works
              </Link>
              <span className="type-label text-ivory border border-stone/70 px-3 py-1.5">
                {project.status}
              </span>
            </div>

            <div className="editorial-grid items-end gap-y-6">
              <div className="col-span-4 md:col-span-8 lg:col-span-9">
                <p className="type-label text-stone mb-4">
                  CONCEPT {project.index} / 03
                </p>
                <h1 className="type-hero text-ivory">{project.title}</h1>
              </div>
              <div className="col-span-4 md:col-span-8 lg:col-span-3 lg:text-right">
                <p className="type-body text-sm text-ivory/85 max-w-[32ch] lg:ml-auto">
                  {project.subtitle}
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* 2. Conceptual Spec Ledger */}
        <section className="bg-ivory text-obsidian border-b rule-light">
          <div className="editorial-container py-8 lg:py-10">
            <dl className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6 lg:gap-8">
              <div>
                <dt className="type-label text-walnut mb-1.5">Status</dt>
                <dd className="type-body text-sm text-obsidian">
                  Conceptual Study
                </dd>
              </div>
              <div>
                <dt className="type-label text-walnut mb-1.5">Location</dt>
                <dd className="type-body text-sm text-obsidian">
                  {project.location}
                </dd>
              </div>
              <div>
                <dt className="type-label text-walnut mb-1.5">Typology</dt>
                <dd className="type-body text-sm text-obsidian">
                  {project.typology}
                </dd>
              </div>
              <div>
                <dt className="type-label text-walnut mb-1.5">Approx. Area</dt>
                <dd className="type-body text-sm text-obsidian tabular-nums">
                  {project.approxArea}
                </dd>
              </div>
              <div className="col-span-2 md:col-span-1">
                <dt className="type-label text-walnut mb-1.5">Palette</dt>
                <dd className="type-body text-sm text-obsidian">
                  {project.primaryPalette}
                </dd>
              </div>
            </dl>
          </div>
        </section>

        {/* 3. Thesis & Narrative Split */}
        <section className="bg-ivory text-obsidian py-[var(--spacing-section-xl)]">
          <div className="editorial-container">
            <div className="editorial-grid gap-y-12 items-start">
              <Reveal className="col-span-4 md:col-span-8 lg:col-span-5">
                <p className="type-label text-walnut mb-5">
                  Architectural Thesis
                </p>
                <blockquote className="type-quote text-obsidian">
                  &ldquo;{project.pullQuote}&rdquo;
                </blockquote>
              </Reveal>

              <div className="col-span-4 md:col-span-8 lg:col-start-7 lg:col-span-6 space-y-8">
                <Reveal delay={0.08}>
                  <h2 className="type-label text-walnut mb-3">
                    Context &amp; Climate Response
                  </h2>
                  <p className="type-body text-obsidian/80 max-w-[58ch]">
                    {project.contextNarrative}
                  </p>
                </Reveal>
                <HairlineDraw tone="light" delay={0.1} />
                <Reveal delay={0.14}>
                  <h2 className="type-label text-walnut mb-3">
                    Spatial Choreography
                  </h2>
                  <p className="type-body text-obsidian/80 max-w-[58ch]">
                    {project.spatialNarrative}
                  </p>
                </Reveal>
              </div>
            </div>
          </div>
        </section>

        {/* 4. Curated Photo Essay */}
        <section className="bg-ivory text-obsidian pb-[var(--spacing-section-xl)]">
          <div className="editorial-container space-y-[clamp(3.5rem,7vw,6.5rem)]">
            <div className="editorial-grid gap-y-10 items-start">
              {project.gallery[0] && (
                <figure className="col-span-4 md:col-span-4 lg:col-span-5">
                  <ImageCurtain>
                    <div
                      className={`relative w-full overflow-hidden bg-stone/20 ${
                        project.gallery[0].aspect === "portrait"
                          ? "aspect-[3/4]"
                          : "aspect-[4/3]"
                      }`}
                    >
                      <Image
                        src={project.gallery[0].src}
                        alt={project.gallery[0].alt}
                        fill
                        sizes="(max-width: 767px) 100vw, 42vw"
                        className="object-cover object-center"
                      />
                    </div>
                  </ImageCurtain>
                  <figcaption className="mt-3 flex flex-col gap-1">
                    <span className="type-label text-walnut">
                      {project.gallery[0].figure}
                    </span>
                    <span className="type-body text-sm text-obsidian/80">
                      {project.gallery[0].caption}
                    </span>
                  </figcaption>
                </figure>
              )}

              {project.gallery[1] && (
                <figure className="col-span-4 md:col-span-4 lg:col-start-7 lg:col-span-6 lg:mt-20">
                  <ImageCurtain delay={0.1}>
                    <div
                      className={`relative w-full overflow-hidden bg-stone/20 ${
                        project.gallery[1].aspect === "portrait"
                          ? "aspect-[4/5]"
                          : "aspect-[4/3]"
                      }`}
                    >
                      <Image
                        src={project.gallery[1].src}
                        alt={project.gallery[1].alt}
                        fill
                        sizes="(max-width: 767px) 100vw, 48vw"
                        className="object-cover object-center"
                      />
                    </div>
                  </ImageCurtain>
                  <figcaption className="mt-3 flex flex-col gap-1">
                    <span className="type-label text-walnut">
                      {project.gallery[1].figure}
                    </span>
                    <span className="type-body text-sm text-obsidian/80">
                      {project.gallery[1].caption}
                    </span>
                  </figcaption>
                </figure>
              )}
            </div>

            {project.gallery[2] && (
              <div className="editorial-grid">
                <figure className="col-span-4 md:col-span-8 lg:col-start-2 lg:col-span-10">
                  <ImageCurtain>
                    <div
                      className={`relative w-full overflow-hidden bg-stone/20 ${
                        project.gallery[2].aspect === "portrait"
                          ? "aspect-[4/5] max-w-[680px] mx-auto"
                          : "aspect-[16/10]"
                      }`}
                    >
                      <Image
                        src={project.gallery[2].src}
                        alt={project.gallery[2].alt}
                        fill
                        sizes="(max-width: 1023px) 100vw, 82vw"
                        className="object-cover object-center"
                      />
                    </div>
                  </ImageCurtain>
                  <figcaption
                    className={`mt-3 flex flex-col sm:flex-row sm:items-baseline justify-between gap-2 ${
                      project.gallery[2].aspect === "portrait"
                        ? "max-w-[680px] mx-auto"
                        : ""
                    }`}
                  >
                    <span className="type-label text-walnut">
                      {project.gallery[2].figure}
                    </span>
                    <span className="type-body text-sm text-obsidian/80">
                      {project.gallery[2].caption}
                    </span>
                  </figcaption>
                </figure>
              </div>
            )}

            <p className="type-label text-walnut border-t rule-light pt-6">
              NOTE: All photography represents conceptual mood and architectural
              study imagery under the Unsplash License, not a built Atelier
              Forme commission.
            </p>
          </div>
        </section>

        {/* 5. Material Palette Strip */}
        <section className="bg-obsidian text-ivory py-[var(--spacing-section-md)]">
          <div className="editorial-container">
            <div className="editorial-grid items-start gap-y-8">
              <div className="col-span-4 md:col-span-3 lg:col-span-3">
                <p className="type-label text-stone">Material Specification</p>
              </div>
              <div className="col-span-4 md:col-span-5 lg:col-span-9 grid grid-cols-1 sm:grid-cols-3 gap-8">
                {project.materials.map((mat) => (
                  <div key={mat.name} className="border-t rule-dark pt-5">
                    <div
                      className="h-10 w-10 mb-4 border border-stone/30"
                      style={{ backgroundColor: mat.swatch }}
                      aria-hidden="true"
                    />
                    <h3 className="type-lead text-ivory font-normal mb-2">
                      {mat.name}
                    </h3>
                    <p className="type-body text-sm text-stone">{mat.role}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* 6. Next Conceptual Study Curtain */}
        <section className="relative bg-obsidian text-ivory border-t rule-dark overflow-hidden">
          <Link
            href={`/projects/${nextProject.slug}`}
            className="group block relative py-[clamp(5rem,11vw,9rem)]"
          >
            <div className="absolute inset-0 opacity-25 transition-opacity duration-700 [@media(hover:hover)]:group-hover:opacity-45">
              <Image
                src={nextProject.heroImage}
                alt={nextProject.heroAlt}
                fill
                sizes="100vw"
                className="object-cover object-center transition-transform duration-1000 ease-[cubic-bezier(0.22,1,0.36,1)] [@media(hover:hover)]:group-hover:scale-[1.03]"
              />
            </div>
            <div
              className="pointer-events-none absolute inset-0 bg-obsidian/55"
              aria-hidden="true"
            />
            <div className="relative z-10 editorial-container flex flex-col sm:flex-row sm:items-end justify-between gap-6">
              <div>
                <p className="type-label text-stone mb-4">
                  Next Conceptual Study · {nextProject.index} / 03
                </p>
                <h2 className="type-display text-ivory">
                  {nextProject.title}
                </h2>
              </div>
              <span className="type-nav text-ivory border-b border-ivory/50 pb-1 [@media(hover:hover)]:group-hover:border-ivory transition-colors shrink-0">
                Explore Monograph →
              </span>
            </div>
          </Link>
        </section>
      </main>
      <Footer />
    </>
  );
}
