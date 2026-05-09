"use client";

import { motion } from "framer-motion";
import Button from "@/components/Button";
import SectionWrapper from "@/components/SectionWrapper";

const services = [
  {
    title: "Exterior Detail",
    description:
      "Hand wash, clay bar, polish, and wax. We pull out the dirt the rain can't reach.",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-7 h-7">
        <path d="M12 2v6m0 0c-3 0-5 2-5 5v7h10v-7c0-3-2-5-5-5z" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M9 13h6" strokeLinecap="round"/>
      </svg>
    ),
  },
  {
    title: "Interior Deep Clean",
    description:
      "Vacuum, shampoo, leather conditioning, and steam — every crumb, stain, and pet hair.",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-7 h-7">
        <rect x="3" y="6" width="18" height="13" rx="2" />
        <path d="M3 12h18M8 6V4M16 6V4" strokeLinecap="round"/>
      </svg>
    ),
  },
  {
    title: "Ceramic Coating",
    description:
      "Long-haul protection that beads water, blocks UV, and keeps your paint looking wet for years.",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-7 h-7">
        <path d="M12 2l3 6 6 .9-4.5 4.3 1 6.3L12 16.8 6.5 19.5l1-6.3L3 8.9 9 8z" strokeLinejoin="round"/>
      </svg>
    ),
  },
  {
    title: "Headlight Restoration",
    description:
      "Foggy, yellow headlights restored to crystal clear — better looks, safer driving.",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-7 h-7">
        <circle cx="12" cy="12" r="4"/>
        <path d="M12 2v3M12 19v3M2 12h3M19 12h3M5 5l2 2M17 17l2 2M5 19l2-2M17 7l2-2" strokeLinecap="round"/>
      </svg>
    ),
  },
];

const steps = [
  {
    n: "01",
    title: "Book Online",
    body: "Tell us about your ride and pick a service. We confirm in under an hour.",
  },
  {
    n: "02",
    title: "We Show Up",
    body: "Mobile or in-shop. We bring water, power, and every product we need.",
  },
  {
    n: "03",
    title: "Drive Out Spotless",
    body: "Walk-around inspection. If it's not perfect, we fix it on the spot.",
  },
];

const whyUs = [
  "Premium products only — Chemical Guys, Meguiar's, Adam's",
  "Two-bucket hand wash — no swirl marks, no scratches",
  "Pet hair, kid stains, work truck grime — bring it on",
  "Mobile service available across Murfreesboro & Smyrna",
  "Fully insured, no surprise upcharges",
];

export default function Home() {
  return (
    <>
      <section className="relative min-h-[85vh] flex items-center overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-dark-bg via-dark-bg to-[#0d1f12]" />
        <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-primary/10 rounded-full blur-[120px] -translate-y-1/2 translate-x-1/2" />
        <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-primary/5 rounded-full blur-[100px] translate-y-1/2 -translate-x-1/2" />

        <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-12 lg:px-20 py-20 md:py-28 w-full">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="max-w-4xl"
          >
            <span className="inline-block text-xs uppercase tracking-[0.3em] text-primary mb-6 font-semibold">
              Murfreesboro, TN &middot; Auto Detailing
            </span>
            <h1 className="font-display font-bold text-3xl sm:text-4xl md:text-6xl lg:text-7xl leading-[1.05] tracking-tight">
              Filthy ride?{" "}
              <span className="text-primary glow-text">We make it nasty clean.</span>
            </h1>
            <p className="mt-6 text-base md:text-lg text-gray-text max-w-2xl leading-relaxed">
              Hand-detailed wash, deep interior cleans, and ceramic coatings done right
              — by Murfreesboro&apos;s most relentless detailing crew. No shortcuts.
              No stickers. Just a car that looks like it just rolled off the lot.
            </p>
            <div className="mt-10 flex flex-wrap gap-4">
              <Button href="/contact">Book a Detail</Button>
              <Button href="/services" variant="secondary">
                See Services
              </Button>
            </div>

            <div className="mt-12 grid grid-cols-3 gap-4 max-w-md">
              <div>
                <p className="font-display font-bold text-2xl md:text-3xl text-primary">100%</p>
                <p className="text-xs text-gray-text uppercase tracking-wider mt-1">Hand Washed</p>
              </div>
              <div>
                <p className="font-display font-bold text-2xl md:text-3xl text-primary">7+</p>
                <p className="text-xs text-gray-text uppercase tracking-wider mt-1">Service Types</p>
              </div>
              <div>
                <p className="font-display font-bold text-2xl md:text-3xl text-primary">Mobile</p>
                <p className="text-xs text-gray-text uppercase tracking-wider mt-1">Or In-Shop</p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      <SectionWrapper>
        <div className="max-w-2xl mb-12">
          <span className="text-xs uppercase tracking-[0.3em] text-primary font-semibold">
            What we do
          </span>
          <h2 className="mt-3 font-display font-bold text-3xl md:text-5xl leading-tight">
            Detailing that actually moves the needle.
          </h2>
          <p className="mt-4 text-gray-text">
            Whether it&apos;s a daily driver caked in pollen or a project car you&apos;re
            getting ready to sell, we have a service that fits.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
          {services.map((service, i) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              className="group p-6 rounded-2xl bg-dark-card border border-dark-border hover:border-primary/40 transition-all duration-300"
            >
              <div className="text-primary mb-4">{service.icon}</div>
              <h3 className="font-display font-semibold text-lg mb-2">
                {service.title}
              </h3>
              <p className="text-sm text-gray-text leading-relaxed">
                {service.description}
              </p>
            </motion.div>
          ))}
        </div>
      </SectionWrapper>

      <SectionWrapper>
        <div className="max-w-2xl mb-12">
          <span className="text-xs uppercase tracking-[0.3em] text-primary font-semibold">
            How it works
          </span>
          <h2 className="mt-3 font-display font-bold text-3xl md:text-5xl leading-tight">
            Painless from booking to handoff.
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {steps.map((step, i) => (
            <motion.div
              key={step.n}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="relative p-8 rounded-2xl bg-dark-card border border-dark-border"
            >
              <span className="font-display font-bold text-5xl text-primary/20">
                {step.n}
              </span>
              <h3 className="font-display font-semibold text-xl mt-2 mb-2">
                {step.title}
              </h3>
              <p className="text-sm text-gray-text leading-relaxed">{step.body}</p>
            </motion.div>
          ))}
        </div>
      </SectionWrapper>

      <SectionWrapper>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
          <div>
            <span className="text-xs uppercase tracking-[0.3em] text-primary font-semibold">
              Why us
            </span>
            <h2 className="mt-3 font-display font-bold text-3xl md:text-5xl leading-tight">
              We treat every car like it&apos;s our own.
            </h2>
            <p className="mt-4 text-gray-text">
              Most detail shops rush you in and out. We don&apos;t. We hand-wash with two
              buckets, vacuum every crevice, and walk it with you before we hand the
              keys back. If you&apos;d be embarrassed to drive it, we&apos;re not done.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <Button href="/contact">Get a Free Quote</Button>
              <Button href="/about" variant="secondary">
                Meet Nate
              </Button>
            </div>
          </div>
          <ul className="space-y-4">
            {whyUs.map((item, i) => (
              <motion.li
                key={i}
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.07 }}
                className="flex items-start gap-3 p-4 rounded-xl bg-dark-card border border-dark-border"
              >
                <span className="text-primary font-bold mt-0.5 flex-shrink-0">
                  →
                </span>
                <span className="text-sm text-off-white">{item}</span>
              </motion.li>
            ))}
          </ul>
        </div>
      </SectionWrapper>

      <SectionWrapper>
        <div className="relative rounded-3xl overflow-hidden p-10 md:p-16 bg-gradient-to-br from-dark-card to-dark-bg border border-primary/30">
          <div className="absolute -top-20 -right-20 w-80 h-80 bg-primary/20 rounded-full blur-[100px]" />
          <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="max-w-xl">
              <h2 className="font-display font-bold text-3xl md:text-4xl leading-tight">
                Ready to stop driving a dirty car?
              </h2>
              <p className="mt-3 text-gray-text">
                Book online in 30 seconds. We&apos;ll text you back today.
              </p>
            </div>
            <div className="flex flex-wrap gap-3 flex-shrink-0">
              <Button href="/contact">Book Now</Button>
              <Button href="tel:+16155550100" variant="secondary">
                Call Us
              </Button>
            </div>
          </div>
        </div>
      </SectionWrapper>
    </>
  );
}
