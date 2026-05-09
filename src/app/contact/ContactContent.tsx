"use client";

import { motion } from "framer-motion";
import { useState } from "react";
import Button from "@/components/Button";
import SectionWrapper from "@/components/SectionWrapper";

type Status = "idle" | "submitting" | "success" | "error";

export default function ContactContent() {
  const [status, setStatus] = useState<Status>("idle");
  const [error, setError] = useState("");

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("submitting");
    setError("");

    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form).entries());

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      if (!res.ok) {
        const json = await res.json().catch(() => ({}));
        throw new Error(json.error || "Something went wrong");
      }
      setStatus("success");
      form.reset();
    } catch (err) {
      setStatus("error");
      setError(err instanceof Error ? err.message : "Something went wrong");
    }
  }

  return (
    <>
      <section className="relative pt-20 pb-8 overflow-hidden">
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-primary/10 rounded-full blur-[120px] -translate-y-1/3 translate-x-1/3" />
        <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-12 lg:px-20 pt-12 md:pt-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="max-w-3xl"
          >
            <span className="text-xs uppercase tracking-[0.3em] text-primary font-semibold">
              Get in touch
            </span>
            <h1 className="mt-3 font-display font-bold text-4xl sm:text-5xl md:text-6xl lg:text-7xl leading-[1.05] tracking-tight">
              Book your detail.{" "}
              <span className="text-primary">We respond fast.</span>
            </h1>
            <p className="mt-5 text-base md:text-lg text-gray-text max-w-2xl">
              Tell us about your ride. We&apos;ll text or call you back the same
              day with a quote and a booking time that works.
            </p>
          </motion.div>
        </div>
      </section>

      <SectionWrapper>
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">
          {/* FORM */}
          <div className="lg:col-span-3 p-8 md:p-10 rounded-2xl bg-dark-card border border-dark-border">
            {status === "success" ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="py-12 text-center"
              >
                <div className="w-16 h-16 mx-auto mb-5 rounded-full bg-primary/20 flex items-center justify-center">
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    className="w-8 h-8 text-primary"
                  >
                    <path d="M5 13l4 4L19 7" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </div>
                <h2 className="font-display font-bold text-2xl mb-2">
                  Got it. We&apos;ll be in touch.
                </h2>
                <p className="text-gray-text max-w-sm mx-auto">
                  Expect a text or call within a few hours. If it&apos;s urgent,
                  give us a ring at{" "}
                  <a href="tel:+16155550100" className="text-primary">
                    (615) 555-0100
                  </a>
                  .
                </p>
                <button
                  type="button"
                  onClick={() => setStatus("idle")}
                  className="mt-6 text-sm text-gray-text hover:text-primary"
                >
                  Send another message
                </button>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  <Field label="Your name *" name="name" required />
                  <Field label="Phone *" name="phone" type="tel" required />
                </div>
                <Field label="Email *" name="email" type="email" required />
                <Field label="Vehicle (year, make, model)" name="vehicle" placeholder="2019 Toyota 4Runner" />

                <div>
                  <label className="block text-xs uppercase tracking-wider text-gray-text mb-2">
                    Service
                  </label>
                  <select
                    name="service"
                    defaultValue=""
                    className="w-full bg-dark-bg border border-dark-border rounded-lg px-4 py-3 text-off-white focus:border-primary focus:outline-none transition-colors"
                  >
                    <option value="" disabled>
                      Pick a service…
                    </option>
                    <option value="express">Express Wash — $45</option>
                    <option value="exterior">Full Exterior — $120</option>
                    <option value="interior">Full Interior — $160</option>
                    <option value="full">Nasty Clean (Full Detail) — $249</option>
                    <option value="ceramic">Ceramic Coating</option>
                    <option value="other">Something else</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs uppercase tracking-wider text-gray-text mb-2">
                    Tell us what you need
                  </label>
                  <textarea
                    name="message"
                    rows={4}
                    placeholder="Pet hair? Stains? Just a wash? Tell us about it."
                    className="w-full bg-dark-bg border border-dark-border rounded-lg px-4 py-3 text-off-white placeholder:text-gray-text/60 focus:border-primary focus:outline-none transition-colors resize-none"
                  />
                </div>

                {error && (
                  <p className="text-sm text-red-400 bg-red-400/10 border border-red-400/30 rounded-lg px-4 py-3">
                    {error}
                  </p>
                )}

                <Button
                  type="submit"
                  disabled={status === "submitting"}
                  className="w-full md:w-auto"
                >
                  {status === "submitting" ? "Sending…" : "Send & Get a Quote"}
                </Button>

                <p className="text-xs text-gray-text">
                  No spam, no pressure. We&apos;ll only use your info to follow up
                  about your detail.
                </p>
              </form>
            )}
          </div>

          {/* SIDEBAR */}
          <div className="lg:col-span-2 space-y-5">
            <div className="p-7 rounded-2xl bg-dark-card border border-dark-border">
              <h3 className="font-display font-semibold text-lg mb-4">
                Or reach us directly
              </h3>
              <ul className="space-y-4">
                <li>
                  <p className="text-xs uppercase tracking-wider text-gray-text mb-1">
                    Phone
                  </p>
                  <a
                    href="tel:+16155550100"
                    className="text-off-white hover:text-primary transition-colors"
                  >
                    (615) 555-0100
                  </a>
                </li>
                <li>
                  <p className="text-xs uppercase tracking-wider text-gray-text mb-1">
                    Email
                  </p>
                  <a
                    href="mailto:hello@nastynatesdetailing.com"
                    className="text-off-white hover:text-primary transition-colors break-all"
                  >
                    hello@nastynatesdetailing.com
                  </a>
                </li>
                <li>
                  <p className="text-xs uppercase tracking-wider text-gray-text mb-1">
                    Service Area
                  </p>
                  <p className="text-off-white">
                    Murfreesboro, Smyrna, La Vergne — and surrounding TN
                  </p>
                </li>
                <li>
                  <p className="text-xs uppercase tracking-wider text-gray-text mb-1">
                    Hours
                  </p>
                  <p className="text-off-white">Mon – Sat &middot; 8am – 6pm</p>
                  <p className="text-gray-text text-sm">Sundays by appointment</p>
                </li>
              </ul>
            </div>

            <div className="p-7 rounded-2xl bg-gradient-to-br from-primary/10 to-transparent border border-primary/30">
              <h3 className="font-display font-semibold text-lg mb-2 text-primary">
                Zero risk. Zero pressure.
              </h3>
              <p className="text-sm text-gray-text leading-relaxed">
                Quotes are always free. If you&apos;re not happy with the work,
                we don&apos;t take your money — simple as that.
              </p>
            </div>
          </div>
        </div>
      </SectionWrapper>
    </>
  );
}

function Field({
  label,
  name,
  type = "text",
  placeholder,
  required,
}: {
  label: string;
  name: string;
  type?: string;
  placeholder?: string;
  required?: boolean;
}) {
  return (
    <div>
      <label className="block text-xs uppercase tracking-wider text-gray-text mb-2">
        {label}
      </label>
      <input
        name={name}
        type={type}
        required={required}
        placeholder={placeholder}
        className="w-full bg-dark-bg border border-dark-border rounded-lg px-4 py-3 text-off-white placeholder:text-gray-text/60 focus:border-primary focus:outline-none transition-colors"
      />
    </div>
  );
}
