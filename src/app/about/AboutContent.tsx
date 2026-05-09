"use client";

import { motion } from "framer-motion";
import Button from "@/components/Button";
import SectionWrapper from "@/components/SectionWrapper";

const values = [
  {
    title: "Obsessive Detail",
    body: "We chase the dirt other detailers ignore — vents, jambs, seat tracks. The stuff you only notice when it&apos;s missed.",
  },
  {
    title: "Honest Pricing",
    body: "What we quote is what you pay. No mystery fees, no upsell trickery. If a job needs more, we ask first.",
  },
  {
    title: "Local & Accountable",
    body: "We live in Murfreesboro. We see you at the gas station. We&apos;re not going to do you wrong.",
  },
  {
    title: "Premium Products Only",
    body: "Chemical Guys, Meguiar&apos;s, Adam&apos;s. The same stuff pro shops use — never gas-station bargain bin.",
  },
];

const whyChoose = [
  {
    n: "1",
    title: "We Don&apos;t Cut Corners",
    body: "No drive-thru wash, no automatic anything. Every step is by hand, by us.",
  },
  {
    n: "2",
    title: "We Show Up On Time",
    body: "If we say 9am, we mean 9am. Your time matters.",
  },
  {
    n: "3",
    title: "We Stand Behind The Work",
    body: "Walk-around with you before payment. Anything missed? Fixed on the spot.",
  },
];

export default function AboutContent() {
  return (
    <>
      <section className="relative pt-20 pb-8 overflow-hidden">
        <div className="absolute top-0 left-0 w-[500px] h-[500px] bg-primary/10 rounded-full blur-[120px] -translate-y-1/3 -translate-x-1/3" />
        <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-12 lg:px-20 pt-12 md:pt-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="max-w-3xl"
          >
            <span className="text-xs uppercase tracking-[0.3em] text-primary font-semibold">
              About
            </span>
            <h1 className="mt-3 font-display font-bold text-4xl sm:text-5xl md:text-6xl lg:text-7xl leading-[1.05] tracking-tight">
              Built in Murfreesboro.{" "}
              <span className="text-primary">Done right.</span>
            </h1>
            <p className="mt-5 text-base md:text-lg text-gray-text max-w-2xl">
              Nasty Nate&apos;s started with one truck, a pressure washer, and a
              promise: every car leaves cleaner than the day it was bought.
            </p>
          </motion.div>
        </div>
      </section>

      <SectionWrapper>
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-10 lg:gap-16 items-center">
          <div className="lg:col-span-2">
            <div className="relative aspect-[4/5] rounded-2xl overflow-hidden bg-gradient-to-br from-dark-card to-[#0d1f12] border border-dark-border">
              <div className="absolute inset-0 flex items-center justify-center">
                <svg
                  viewBox="0 0 100 100"
                  className="w-32 h-32 text-primary/30"
                  fill="currentColor"
                >
                  <circle cx="50" cy="35" r="18" />
                  <path d="M20 90 Q50 60 80 90 Z" />
                </svg>
              </div>
              <div className="absolute bottom-0 left-0 right-0 p-6 bg-gradient-to-t from-dark-bg to-transparent">
                <p className="font-display font-bold text-lg">Nate Williams</p>
                <p className="text-sm text-gray-text">Founder & Lead Detailer</p>
              </div>
            </div>
          </div>
          <div className="lg:col-span-3">
            <span className="text-xs uppercase tracking-[0.3em] text-primary font-semibold">
              The Story
            </span>
            <h2 className="mt-3 font-display font-bold text-3xl md:text-4xl leading-tight">
              From weekend hustle to the cleanest detailing in Rutherford County.
            </h2>
            <div className="mt-5 space-y-4 text-gray-text leading-relaxed">
              <p>
                I started detailing cars in my parents&apos; driveway when I was 16
                — washing buddies&apos; trucks for gas money. Turns out I was the
                weird kid who actually liked it. Liked the smell of leather
                conditioner. Liked watching swirl marks disappear.
              </p>
              <p>
                Fast-forward a few years and a lot of YouTube tutorials, I started
                taking it serious. Picked up real products, real tools, and a real
                process. Word got around Murfreesboro that there was a guy who
                actually cared about doing the job right.
              </p>
              <p>
                That&apos;s how Nasty Nate&apos;s was born. Honest pricing.
                Obsessive standards. And a name that fits — because the dirtier
                your car is when it shows up, the more we love getting it clean.
              </p>
            </div>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button href="/services">See What We Offer</Button>
              <Button href="/contact" variant="secondary">
                Get In Touch
              </Button>
            </div>
          </div>
        </div>
      </SectionWrapper>

      <SectionWrapper>
        <div className="max-w-2xl mb-10">
          <span className="text-xs uppercase tracking-[0.3em] text-primary font-semibold">
            Values
          </span>
          <h2 className="mt-3 font-display font-bold text-3xl md:text-5xl leading-tight">
            What we stand on.
          </h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {values.map((v, i) => (
            <motion.div
              key={v.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.07 }}
              className="p-7 rounded-2xl bg-dark-card border border-dark-border"
            >
              <h3 className="font-display font-semibold text-xl mb-2 text-primary">
                {v.title}
              </h3>
              <p
                className="text-sm text-gray-text leading-relaxed"
                dangerouslySetInnerHTML={{ __html: v.body }}
              />
            </motion.div>
          ))}
        </div>
      </SectionWrapper>

      <SectionWrapper>
        <div className="max-w-2xl mb-10">
          <span className="text-xs uppercase tracking-[0.3em] text-primary font-semibold">
            Why choose us
          </span>
          <h2 className="mt-3 font-display font-bold text-3xl md:text-5xl leading-tight">
            What you actually get.
          </h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {whyChoose.map((w, i) => (
            <motion.div
              key={w.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              className="p-7 rounded-2xl bg-dark-card border border-dark-border"
            >
              <span className="font-display font-bold text-5xl text-primary/30">
                0{w.n}
              </span>
              <h3
                className="font-display font-semibold text-xl mt-2 mb-2"
                dangerouslySetInnerHTML={{ __html: w.title }}
              />
              <p className="text-sm text-gray-text leading-relaxed">{w.body}</p>
            </motion.div>
          ))}
        </div>
      </SectionWrapper>

      <SectionWrapper>
        <div className="relative rounded-3xl overflow-hidden p-10 md:p-14 bg-gradient-to-br from-dark-card to-dark-bg border border-primary/30">
          <div className="absolute -bottom-20 -left-20 w-80 h-80 bg-primary/20 rounded-full blur-[100px]" />
          <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="max-w-xl">
              <h2 className="font-display font-bold text-3xl md:text-4xl leading-tight">
                Let&apos;s get your ride right.
              </h2>
              <p className="mt-3 text-gray-text">
                Quotes are free. Booking takes 30 seconds.
              </p>
            </div>
            <div className="flex flex-wrap gap-3 flex-shrink-0">
              <Button href="/contact">Book a Detail</Button>
              <Button href="/services" variant="secondary">
                See Pricing
              </Button>
            </div>
          </div>
        </div>
      </SectionWrapper>
    </>
  );
}
