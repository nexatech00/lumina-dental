"use client";

import { motion } from "motion/react";
import { Award, BadgeCheck, ShieldCheck } from "lucide-react";
import { Counter } from "./Counter";

const dentistImg = "/assets/dentist-portrait.jpg";

export function About() {
  return (
    <section id="about" className="py-24 lg:py-32 gradient-soft">
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-14 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="relative"
          >
            <div className="relative rounded-3xl overflow-hidden shadow-elegant">
              <img
                src={dentistImg}
                alt="Lead dentist at Lumina Dental"
                width={1024}
                height={1024}
                loading="lazy"
                className="w-full h-[560px] object-cover"
              />
            </div>
            <div className="absolute -bottom-6 -right-6 glass rounded-2xl p-5 shadow-elegant hidden md:flex items-center gap-3">
              <Award className="h-8 w-8 text-secondary" />
              <div>
                <p className="font-semibold text-foreground">Top-Rated Clinic</p>
                <p className="text-xs text-muted-foreground">2024 Excellence Award</p>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <span className="inline-flex items-center gap-2 rounded-full bg-accent px-4 py-1.5 text-xs font-semibold text-primary">
              About Lumina Dental
            </span>
            <h2 className="mt-4 font-[Poppins] text-4xl md:text-5xl font-bold leading-tight">
              Compassionate care, <span className="text-gradient">world-class results.</span>
            </h2>
            <p className="mt-5 text-muted-foreground text-lg leading-relaxed">
              For over two decades our award-winning team has reimagined dentistry around comfort,
              technology, and beautiful, lasting outcomes. From digital smile design to gentle
              family care, every visit is crafted around you.
            </p>

            <div className="mt-8 grid grid-cols-3 gap-4">
              {[
                { v: 22, s: "+", label: "Years Experience" },
                { v: 5000, s: "+", label: "Happy Patients" },
                { v: 12, s: "", label: "Expert Dentists" },
              ].map((c) => (
                <div key={c.label} className="rounded-2xl bg-white p-5 shadow-soft border border-border">
                  <p className="text-3xl font-bold text-gradient">
                    <Counter to={c.v} suffix={c.s} />
                  </p>
                  <p className="mt-1 text-xs text-muted-foreground font-medium">{c.label}</p>
                </div>
              ))}
            </div>

            <div className="mt-8 flex flex-wrap gap-3">
              {["ADA Certified", "ISO 9001", "Invisalign Provider", "Award 2024"].map((b) => (
                <span key={b} className="inline-flex items-center gap-2 rounded-full bg-white border border-border px-4 py-2 text-sm font-medium">
                  <BadgeCheck className="h-4 w-4 text-secondary" /> {b}
                </span>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}