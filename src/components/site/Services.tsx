"use client";

import { motion } from "motion/react";
import {
  Sparkles, Smile, AlignCenter, Activity, Layers, Wand2, Bluetooth, Siren, ArrowRight,
} from "lucide-react";

const services = [
  { icon: Sparkles, title: "Teeth Whitening", desc: "Brighten your smile up to 8 shades in a single visit." },
  { icon: Layers, title: "Dental Implants", desc: "Permanent tooth replacement with titanium precision." },
  { icon: AlignCenter, title: "Invisalign", desc: "Discreet clear aligners for a confident straight smile." },
  { icon: Activity, title: "Root Canal", desc: "Pain-free advanced endodontic therapy in one visit." },
  { icon: Wand2, title: "Veneers", desc: "Ultra-thin porcelain for a flawless natural look." },
  { icon: Smile, title: "Smile Makeover", desc: "A fully personalized digital smile design plan." },
  { icon: Bluetooth, title: "Orthodontics", desc: "Modern braces and clear aligners for all ages." },
  { icon: Siren, title: "Emergency Care", desc: "Same-day urgent dental care, 7 days a week." },
];

export function Services() {
  return (
    <section id="services" className="py-24 lg:py-32">
      <div className="container mx-auto px-4">
        <div className="text-center max-w-2xl mx-auto">
          <span className="inline-flex items-center gap-2 rounded-full bg-accent px-4 py-1.5 text-xs font-semibold text-primary">
            Our Services
          </span>
          <h2 className="mt-4 font-[Poppins] text-4xl md:text-5xl font-bold leading-tight">
            Comprehensive <span className="text-gradient">dental excellence</span>
          </h2>
          <p className="mt-4 text-muted-foreground text-lg">
            From routine care to total smile transformations — all under one luxurious roof.
          </p>
        </div>

        <div className="mt-14 grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {services.map((s, i) => (
            <motion.div
              key={s.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: i * 0.05 }}
              whileHover={{ y: -6 }}
              className="group relative rounded-3xl border border-border bg-white p-7 shadow-soft hover:shadow-elegant transition-all overflow-hidden"
            >
              <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity bg-gradient-to-br from-accent/40 to-transparent" />
              <div className="relative">
                <div className="grid h-12 w-12 place-items-center rounded-2xl gradient-cta text-white shadow-glow">
                  <s.icon className="h-5 w-5" />
                </div>
                <h3 className="mt-5 text-lg font-semibold">{s.title}</h3>
                <p className="mt-2 text-sm text-muted-foreground leading-relaxed">{s.desc}</p>
                <a href="#booking" className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-secondary group-hover:gap-3 transition-all">
                  Learn more <ArrowRight className="h-4 w-4" />
                </a>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}