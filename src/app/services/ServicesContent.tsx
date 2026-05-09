"use client";

import { motion } from "framer-motion";
import Button from "@/components/Button";
import SectionWrapper from "@/components/SectionWrapper";

const packages = [
  {
    name: "Express Wash",
    price: "$45",
    cars: "Cars & SUVs",
    badge: null,
    description: "A solid hand wash when your ride is just dusty, not destroyed.",
    includes: [
      "Two-bucket hand wash",
      "Wheels & tires cleaned",
      "Tire shine",
      "Windows in & out",
      "Quick interior vacuum",
      "Trash removed",
    ],
  },
  {
    name: "Full Exterior",
    price: "$120",
    cars: "Cars & SUVs",
    badge: null,
    description: "Show-quality outside. Paint that pops, glass that's spotless.",
    includes: [
      "Hand wash & decontamination",
      "Clay bar treatment",
      "Iron remover on paint & wheels",
      "Tire & trim dressing",
      "Spray sealant or wax",
      "Door jambs cleaned",
    ],
  },
  {
    name: "Full Interior",
    price: "$160",
    cars: "Cars & SUVs",
    badge: "Most Booked",
    description: "Every crumb, hair, and stain — gone. Your seats will smell like a new car again.",
    includes: [
      "Full vacuum (seats, mats, trunk)",
      "Steam-clean cloth or shampoo",
      "Leather clean & condition",
      "Dashboard & door panels detailed",
      "Headliner spot-clean",
      "Air vents & cup holders",
      "Window cleaning inside",
      "Odor neutralizer",
    ],
  },
  {
    name: "Nasty Clean (Full Detail)",
    price: "$249",
    cars: "Cars & SUVs",
    badge: "Best Value",
    description: "Inside and out, top to bottom. The works. Walk away with a brand-new car.",
    includes: [
      "Everything in Full Exterior",
      "Everything in Full Interior",
      "Engine bay clean & dress",
      "Trim restoration",
      "Glass coating",
      "30-day shine guarantee",
    ],
  },
];

const addOns = [
  { name: "Pet Hair Removal", price: "$40+" },
  { name: "Headlight Restoration", price: "$80 / pair" },
  { name: "Engine Bay Detail", price: "$60" },
  { name: "Carpet Shampoo (deep stains)", price: "$50" },
  { name: "Ceramic Coating (1-year)", price: "From $399" },
  { name: "Ceramic Coating (5-year)", price: "From $899" },
  { name: "Truck / Van surcharge", price: "+$30" },
  { name: "Mobile service (within 15 mi)", price: "+$25" },
];

const faqs = [
  {
    q: "How long does a full detail take?",
    a: "Most full details take 3–5 hours depending on size and condition. We'll give you an honest ETA when you book — no surprises.",
  },
  {
    q: "Do you come to me, or do I bring it to you?",
    a: "Both work. We do mobile detailing across Murfreesboro, Smyrna, and La Vergne. We can also schedule you at our shop if you prefer.",
  },
  {
    q: "What if my car is REALLY nasty?",
    a: "That's literally our name. Bring it. Construction trucks, post-road-trip messes, tailgate disasters — we've seen it all. We may quote a small surcharge for severe condition, but we tell you up front.",
  },
  {
    q: "Do you offer ceramic coating?",
    a: "Yes. We're trained to apply 1-year, 3-year, and 5-year ceramic coatings. Coatings make your paint hydrophobic, easier to wash, and protect against UV and minor scratches.",
  },
  {
    q: "What if I'm not happy with the work?",
    a: "We do a walk-around with you before you pay. If something's not right, we fix it on the spot. We don't charge until you're happy.",
  },
  {
    q: "Are you insured?",
    a: "Fully insured. We treat every car with the care we'd give our own.",
  },
];

export default function ServicesContent() {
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
              Services & Pricing
            </span>
            <h1 className="mt-3 font-display font-bold text-4xl sm:text-5xl md:text-6xl lg:text-7xl leading-[1.05] tracking-tight">
              Honest pricing. <span className="text-primary">Real results.</span>
            </h1>
            <p className="mt-5 text-base md:text-lg text-gray-text max-w-2xl">
              Pick a package or call us and we&apos;ll quote your specific situation.
              No upsells, no surprise fees — what we say is what you pay.
            </p>
          </motion.div>
        </div>
      </section>

      <SectionWrapper>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {packages.map((pkg, i) => (
            <motion.div
              key={pkg.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              className={`relative p-8 rounded-2xl border ${
                pkg.badge
                  ? "border-primary/50 bg-gradient-to-br from-dark-card to-dark-bg shadow-glow"
                  : "border-dark-border bg-dark-card"
              }`}
            >
              {pkg.badge && (
                <span className="absolute -top-3 left-8 bg-primary text-dark-bg text-xs font-display font-bold px-3 py-1 rounded-full uppercase tracking-wide">
                  {pkg.badge}
                </span>
              )}
              <div className="flex items-start justify-between mb-2">
                <h3 className="font-display font-bold text-2xl">{pkg.name}</h3>
                <p className="font-display font-bold text-3xl text-primary">
                  {pkg.price}
                </p>
              </div>
              <p className="text-xs uppercase tracking-wider text-gray-text mb-3">
                {pkg.cars}
              </p>
              <p className="text-sm text-gray-text mb-6 leading-relaxed">
                {pkg.description}
              </p>
              <ul className="space-y-2 mb-6">
                {pkg.includes.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2 text-sm text-off-white"
                  >
                    <span className="text-primary flex-shrink-0 mt-0.5">✓</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              <Button href="/contact" className="w-full">
                Book {pkg.name}
              </Button>
            </motion.div>
          ))}
        </div>
      </SectionWrapper>

      <SectionWrapper>
        <div className="max-w-2xl mb-10">
          <span className="text-xs uppercase tracking-[0.3em] text-primary font-semibold">
            Add-ons
          </span>
          <h2 className="mt-3 font-display font-bold text-3xl md:text-5xl leading-tight">
            Need something extra? We got you.
          </h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {addOns.map((addon, i) => (
            <motion.div
              key={addon.name}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.3, delay: i * 0.04 }}
              className="flex items-center justify-between p-5 rounded-xl bg-dark-card border border-dark-border"
            >
              <span className="text-off-white">{addon.name}</span>
              <span className="font-display font-bold text-primary">{addon.price}</span>
            </motion.div>
          ))}
        </div>
      </SectionWrapper>

      <SectionWrapper>
        <div className="max-w-2xl mb-10">
          <span className="text-xs uppercase tracking-[0.3em] text-primary font-semibold">
            FAQ
          </span>
          <h2 className="mt-3 font-display font-bold text-3xl md:text-5xl leading-tight">
            Common questions.
          </h2>
        </div>
        <div className="space-y-3">
          {faqs.map((faq, i) => (
            <motion.details
              key={i}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.05 }}
              className="group p-5 rounded-xl bg-dark-card border border-dark-border hover:border-primary/30 transition-colors"
            >
              <summary className="cursor-pointer flex items-center justify-between text-off-white font-display font-semibold list-none">
                <span>{faq.q}</span>
                <span className="text-primary text-xl group-open:rotate-45 transition-transform">
                  +
                </span>
              </summary>
              <p className="mt-3 text-sm text-gray-text leading-relaxed">{faq.a}</p>
            </motion.details>
          ))}
        </div>
      </SectionWrapper>

      <SectionWrapper>
        <div className="relative rounded-3xl overflow-hidden p-10 md:p-14 bg-gradient-to-br from-dark-card to-dark-bg border border-primary/30 text-center">
          <div className="absolute inset-0 bg-primary/5" />
          <div className="relative z-10 max-w-2xl mx-auto">
            <h2 className="font-display font-bold text-3xl md:text-4xl leading-tight">
              Don&apos;t see what you need?
            </h2>
            <p className="mt-3 text-gray-text">
              Call us or send a quick message — we&apos;ll quote you in plain English.
            </p>
            <div className="mt-7 flex flex-wrap gap-3 justify-center">
              <Button href="/contact">Get a Quote</Button>
              <Button href="tel:+16155550100" variant="secondary">
                Call (615) 555-0100
              </Button>
            </div>
          </div>
        </div>
      </SectionWrapper>
    </>
  );
}
