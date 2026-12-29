import Image from "next/image";
import { HairlineDraw, ImageCurtain, Reveal } from "@/components/ui/MotionPrimitives";

export function StudioIntro() {
  return (
    <section
      id="studio"
      className="bg-ivory text-obsidian pb-[var(--spacing-section-xl)]"
    >
      <div className="editorial-container">
        <HairlineDraw tone="light" className="mb-[var(--spacing-section-md)]" />

        <div className="editorial-grid items-start gap-y-12">
          <div className="col-span-4 md:col-span-4 lg:col-span-6">
            <ImageCurtain>
              <div className="relative aspect-[4/5] sm:aspect-[5/4] lg:aspect-[4/5] max-h-[680px] w-full overflow-hidden bg-stone/20">
                <Image
                  src="/images/studio/material-samples.jpg"
                  alt="Curated architectural material swatches including dark stone, woven linen, and veined marble"
                  fill
                  sizes="(max-width: 1023px) 100vw, 48vw"
                  className="object-cover object-left-bottom scale-[1.14] origin-bottom-left saturate-[0.88]"
                />
              </div>
            </ImageCurtain>
            <p className="type-label text-walnut mt-3">
              MATERIAL BOARD — Tactile study samples
            </p>
          </div>

          <div className="col-span-4 md:col-span-4 lg:col-start-8 lg:col-span-5 lg:pt-12">
            <Reveal>
              <p className="type-label text-walnut mb-5">04 / The Studio</p>
              <h2 className="type-display text-obsidian mb-8">
                Hyderabad roots.
                <br />
                <em className="italic">Global quietude.</em>
              </h2>
            </Reveal>

            <Reveal delay={0.08} className="space-y-5 mb-12">
              <p className="type-body text-obsidian/80 max-w-[46ch]">
                Atelier Forme is conceived as an intimate, research-led
                residential practice bridging Deccan geological materiality with
                contemporary international restraint. Each inquiry begins with
                physical samples, daylight diagrams, and quiet conversation.
              </p>
              <p className="type-body text-obsidian/80 max-w-[46ch]">
                By intentionally taking on only a select number of residential
                studies each year, the studio treats architecture, interiors,
                and tactile detail as one indivisible craft.
              </p>
            </Reveal>

            <Reveal delay={0.14}>
              <dl className="border-t rule-light divide-y divide-[var(--color-rule-light)]">
                <div className="py-4 flex flex-col sm:flex-row sm:justify-between gap-1 sm:gap-6">
                  <dt className="type-label text-walnut">Discipline</dt>
                  <dd className="type-body text-sm text-obsidian sm:text-right">
                    Architecture, Interiors, Material Direction
                  </dd>
                </div>
                <div className="py-4 flex flex-col sm:flex-row sm:justify-between gap-1 sm:gap-6">
                  <dt className="type-label text-walnut">Practice Base</dt>
                  <dd className="type-body text-sm text-obsidian sm:text-right">
                    Hyderabad, India · International
                  </dd>
                </div>
                <div className="py-4 flex flex-col sm:flex-row sm:justify-between gap-1 sm:gap-6">
                  <dt className="type-label text-walnut">Status</dt>
                  <dd className="type-body text-sm text-obsidian sm:text-right">
                    Conceptual Showcase Studio
                  </dd>
                </div>
              </dl>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
