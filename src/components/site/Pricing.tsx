"use client";

import { motion } from "motion/react";
import { Check, Star } from "lucide-react";

const plans = [
  { name: "Teeth Whitening", price: 299, features: ["In-office laser whitening", "Up to 8 shades brighter", "Same-day results", "Take-home maintenance kit"] },
  { name: "Smile Design Pkg", price: 1499, popular: true, features: ["Digital smile preview", "4 premium veneers", "Custom shade matching", "Lifetime guarantee"] },
  { name: "Invisalign", price: 3499, features: ["Full clear-aligner plan", "3D treatment preview", "Unlimited refinements", "Free retainers"] },
  { name: "Dental Implants", price: 1999, features: ["Titanium implant", "Custom porcelain crown", "Sedation included", "10-year warranty"] },
];

export function Pricing() {
  return (
    <section id="pricing" className="py-24 lg:py-32">
      <div className="container mx-auto px-4">
        <div className="text-center max-w-2xl mx-auto">
          <span className="inline-flex items-center gap-2 rounded-full bg-accent px-4 py-1.5 text-xs font-semibold text-primary">
            Transparent Pricing
          </span>
          <h2 className="mt-4 font-[Poppins] text-4xl md:text-5xl font-bold leading-tight">
            Premium care, <span className="text-gradient">honest pricing</span>
          </h2>
          <p className="mt-4 text-muted-foreground text-lg">Flexible payment plans starting at 0% APR.</p>
        </div>

        <div className="mt-14 grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {plans.map((p, i) => (
            <motion.div
              key={p.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.05 }}
              whileHover={{ y: -6 }}
              className={`relative rounded-3xl p-7 border transition-all ${
                p.popular
                  ? "border-transparent gradient-hero text-white shadow-elegant"
                  : "border-border bg-white shadow-soft hover:shadow-elegant"
              }`}
            >
              {p.popular && (
                <span className="absolute -top-3 left-1/2 -translate-x-1/2 inline-flex items-center gap-1 rounded-full bg-secondary text-white text-xs font-semibold px-3 py-1 shadow-glow">
                  <Star className="h-3 w-3 fill-white" /> Most Popular
                </span>
              )}
              <h3 className={`text-lg font-semibold ${p.popular ? "text-white" : ""}`}>{p.name}</h3>
              <div className="mt-4 flex items-end gap-1">
                <span className={`text-4xl font-bold ${p.popular ? "text-white" : "text-gradient"}`}>${p.price}</span>
                <span className={`text-sm ${p.popular ? "text-white/70" : "text-muted-foreground"}`}>/from</span>
              </div>
              <ul className={`mt-6 space-y-3 ${p.popular ? "text-white/90" : "text-foreground/80"}`}>
                {p.features.map((f) => (
                  <li key={f} className="flex items-start gap-2 text-sm">
                    <Check className={`h-4 w-4 mt-0.5 ${p.popular ? "text-secondary" : "text-secondary"}`} />
                    {f}
                  </li>
                ))}
              </ul>
              <a
                href="#booking"
                className={`mt-7 block text-center rounded-xl px-5 py-3 font-semibold transition ${
                  p.popular
                    ? "bg-white text-primary hover:bg-accent"
                    : "gradient-cta text-white shadow-glow"
                }`}
              >
                Book Now
              </a>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}