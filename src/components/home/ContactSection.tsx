"use client";

import { useState, type FormEvent } from "react";
import { HairlineDraw, Reveal } from "@/components/ui/MotionPrimitives";

interface FormState {
  name: string;
  email: string;
  projectType: string;
  location: string;
  brief: string;
}

interface FormErrors {
  name?: string;
  email?: string;
  brief?: string;
}

const INITIAL_STATE: FormState = {
  name: "",
  email: "",
  projectType: "Private Residence",
  location: "",
  brief: "",
};

export function ContactSection() {
  const [form, setForm] = useState<FormState>(INITIAL_STATE);
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitted, setSubmitted] = useState(false);

  const validate = (values: FormState): FormErrors => {
    const next: FormErrors = {};
    if (!values.name.trim()) next.name = "Please enter your name.";
    if (!values.email.trim()) {
      next.email = "Please enter an email address.";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim())) {
      next.email = "Please enter a valid email address.";
    }
    if (values.brief.trim().length < 12) {
      next.brief = "Please share a brief note (at least 12 characters).";
    }
    return next;
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const validation = validate(form);
    setErrors(validation);
    if (Object.keys(validation).length > 0) return;
    setSubmitted(true);
  };

  return (
    <section
      id="contact"
      className="bg-obsidian text-ivory pb-[var(--spacing-section-xl)]"
    >
      <div className="editorial-container">
        <HairlineDraw tone="dark" className="mb-[var(--spacing-section-md)]" />

        <Reveal className="mb-14 lg:mb-20">
          <p className="type-label text-stone mb-6">06 / Inquire</p>
          <h2 className="type-hero text-ivory max-w-[14ch]">
            Begin a conversation
            <br />
            <em className="italic">about space &amp; stillness.</em>
          </h2>
        </Reveal>

        <div className="editorial-grid gap-y-12 items-start">
          <Reveal className="col-span-4 md:col-span-3 lg:col-span-5 space-y-6">
            <p className="type-lead text-ivory/90 max-w-[38ch]">
              For private residential inquiries, interior collaborations, or
              conversations regarding this digital concept.
            </p>
            <div className="space-y-1.5 pt-2">
              <p className="type-label text-stone">Placeholder Email</p>
              <p className="type-body text-ivory">studio@atelierforme.concept</p>
            </div>
            <div className="border-l border-sage pl-4 py-1">
              <p className="type-label text-stone mb-1.5">
                Demo Notice — No Transmission
              </p>
              <p className="type-body text-sm text-stone max-w-[40ch]">
                This contact form uses client-side validation only. Submissions
                are not transmitted, stored, or emailed to any server.
              </p>
            </div>
          </Reveal>

          <Reveal delay={0.08} className="col-span-4 md:col-span-5 lg:col-start-7 lg:col-span-6">
            {submitted ? (
              <div
                role="status"
                aria-live="polite"
                className="border-t rule-dark pt-8 space-y-5"
              >
                <p className="type-label text-stone">
                  Validation Complete · Demo Mode
                </p>
                <h3 className="type-title text-ivory">
                  Thank you, {form.name.trim()}.
                </h3>
                <p className="type-body text-stone max-w-[48ch]">
                  Your inquiry passed client-side validation for demonstration.
                  Because this is a conceptual portfolio showcase, no message
                  was transmitted over the network.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setForm(INITIAL_STATE);
                    setErrors({});
                    setSubmitted(false);
                  }}
                  className="mt-4 inline-flex items-center border border-stone/60 px-6 py-3 type-nav text-ivory hover:bg-ivory hover:text-obsidian transition-colors duration-300 cursor-pointer"
                >
                  Reset Demo Form
                </button>
              </div>
            ) : (
              <form
                onSubmit={handleSubmit}
                noValidate
                className="space-y-8"
                aria-label="Conceptual project inquiry form"
              >
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block type-label text-stone mb-2"
                    >
                      Name *
                    </label>
                    <input
                      id="contact-name"
                      name="name"
                      type="text"
                      required
                      value={form.name}
                      onChange={(e) =>
                        setForm((prev) => ({ ...prev, name: e.target.value }))
                      }
                      aria-invalid={Boolean(errors.name)}
                      aria-describedby={errors.name ? "err-name" : undefined}
                      className="w-full bg-transparent border-b border-stone/45 py-3 type-body text-ivory placeholder:text-stone/50 focus:border-ivory focus:outline-none transition-colors"
                      placeholder="Your name"
                    />
                    {errors.name && (
                      <p
                        id="err-name"
                        role="alert"
                        className="type-label text-ivory mt-2"
                      >
                        {errors.name}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block type-label text-stone mb-2"
                    >
                      Email *
                    </label>
                    <input
                      id="contact-email"
                      name="email"
                      type="email"
                      required
                      value={form.email}
                      onChange={(e) =>
                        setForm((prev) => ({ ...prev, email: e.target.value }))
                      }
                      aria-invalid={Boolean(errors.email)}
                      aria-describedby={errors.email ? "err-email" : undefined}
                      className="w-full bg-transparent border-b border-stone/45 py-3 type-body text-ivory placeholder:text-stone/50 focus:border-ivory focus:outline-none transition-colors"
                      placeholder="name@domain.com"
                    />
                    {errors.email && (
                      <p
                        id="err-email"
                        role="alert"
                        className="type-label text-ivory mt-2"
                      >
                        {errors.email}
                      </p>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
                  <div>
                    <label
                      htmlFor="contact-type"
                      className="block type-label text-stone mb-2"
                    >
                      Inquiry Type
                    </label>
                    <select
                      id="contact-type"
                      name="projectType"
                      value={form.projectType}
                      onChange={(e) =>
                        setForm((prev) => ({
                          ...prev,
                          projectType: e.target.value,
                        }))
                      }
                      className="w-full bg-obsidian border-b border-stone/45 py-3 type-body text-ivory focus:border-ivory focus:outline-none transition-colors cursor-pointer"
                    >
                      <option value="Private Residence">Private Residence</option>
                      <option value="Villa Concept">Villa Concept</option>
                      <option value="Interior Architecture">
                        Interior Architecture
                      </option>
                      <option value="Website / Concept Inquiry">
                        Website / Concept Inquiry
                      </option>
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-location"
                      className="block type-label text-stone mb-2"
                    >
                      Location &amp; Timeline
                    </label>
                    <input
                      id="contact-location"
                      name="location"
                      type="text"
                      value={form.location}
                      onChange={(e) =>
                        setForm((prev) => ({
                          ...prev,
                          location: e.target.value,
                        }))
                      }
                      className="w-full bg-transparent border-b border-stone/45 py-3 type-body text-ivory placeholder:text-stone/50 focus:border-ivory focus:outline-none transition-colors"
                      placeholder="City · approximate year"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-brief"
                    className="block type-label text-stone mb-2"
                  >
                    Spatial Brief *
                  </label>
                  <textarea
                    id="contact-brief"
                    name="brief"
                    rows={4}
                    required
                    value={form.brief}
                    onChange={(e) =>
                      setForm((prev) => ({ ...prev, brief: e.target.value }))
                    }
                    aria-invalid={Boolean(errors.brief)}
                    aria-describedby={errors.brief ? "err-brief" : undefined}
                    className="w-full resize-y bg-transparent border-b border-stone/45 py-3 type-body text-ivory placeholder:text-stone/50 focus:border-ivory focus:outline-none transition-colors"
                    placeholder="Tell us about the site, atmosphere, or project scope..."
                  />
                  {errors.brief && (
                    <p
                      id="err-brief"
                      role="alert"
                      className="type-label text-ivory mt-2"
                    >
                      {errors.brief}
                    </p>
                  )}
                </div>

                <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <button
                    type="submit"
                    className="inline-flex items-center justify-center whitespace-nowrap shrink-0 min-h-[48px] bg-ivory px-8 py-3.5 type-nav text-obsidian border border-ivory transition-colors duration-300 hover:bg-obsidian hover:text-ivory cursor-pointer"
                  >
                    Validate Inquiry (Demo) →
                  </button>
                  <p className="type-label text-stone">
                    Local validation only · No email sent
                  </p>
                </div>
              </form>
            )}
          </Reveal>
        </div>
      </div>
    </section>
  );
}
