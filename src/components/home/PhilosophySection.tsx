import Image from "next/image";
import { HairlineDraw, ImageCurtain, Reveal } from "@/components/ui/MotionPrimitives";

export function PhilosophySection() {
  return (
    <section
      id="philosophy"
      className="bg-obsidian text-ivory py-[clamp(6.5rem,14vw,12rem)]"
    >
      <div className="editorial-container">
        <div className="editorial-grid gap-y-12 items-start">
          {/* Left column metadata + quiet vertical accent */}
          <div className="col-span-4 md:col-span-3 lg:col-span-3 flex flex-col gap-10">
            <Reveal>
              <p className="type-label text-stone">02 / Philosophy</p>
            </Reveal>

            <div className="hidden lg:block max-w-[260px]">
              <ImageCurtain delay={0.12}>
                <div className="relative aspect-[3/4] w-full overflow-hidden bg-walnut/20">
                  <Image
                    src="/images/philosophy/plaster-staircase.jpg"
                    alt="Minimalist lime-plastered architectural staircase bathed in quiet diffused daylight"
                    fill
                    sizes="20vw"
                    className="object-cover object-center opacity-90 saturate-[0.82]"
                  />
                </div>
              </ImageCurtain>
              <p className="type-label text-stone mt-3">
                STUDY — Threshold &amp; Daylight
              </p>
            </div>
          </div>

          {/* Right monumental manifesto */}
          <div className="col-span-4 md:col-span-5 lg:col-start-4 lg:col-span-8">
            <Reveal>
              <h2 className="sr-only">Studio Philosophy</h2>
              <blockquote className="font-serif font-light text-[clamp(2rem,4.3vw,3.9rem)] leading-[1.09] tracking-[-0.02em] text-ivory">
                &ldquo;We do not design objects to be photographed from the
                street. We shape quiet thresholds where stone remembers the
                rain, timber ages with the hand, and silence becomes a building
                material.&rdquo;
              </blockquote>
            </Reveal>

            <HairlineDraw tone="dark" className="my-12 lg:my-16" delay={0.1} />

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12">
              <Reveal delay={0.12}>
                <p className="type-body text-stone max-w-[44ch]">
                  Rooted in Hyderabad&apos;s Deccan plateau, our architectural
                  thinking begins with climate: deep overhangs, shaded inward
                  courtyards, thick thermal walls, and carefully moderated
                  daylight. Heritage is treated as intelligence, never costume.
                </p>
              </Reveal>

              <Reveal delay={0.18}>
                <p className="type-body text-stone max-w-[44ch]">
                  In dialogue with international minimalism, every superfluous
                  line is pared back until only proportion, texture, and human
                  experience remain. The result is architecture meant to feel
                  calmer in its twentieth year than its first.
                </p>
              </Reveal>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
