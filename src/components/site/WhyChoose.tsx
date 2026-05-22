"use client";

import { motion } from "motion/react";
import { Cpu, Stethoscope, HeartHandshake, CreditCard, Clock4, UserCheck } from "lucide-react";

const items = [
  { icon: Cpu, title: "Advanced Technology", desc: "3D imaging, digital scans, and laser dentistry." },
  { icon: Stethoscope, title: "Experienced Dentists", desc: "Board-certified specialists with 20+ yrs experience." },
  { icon: HeartHandshake, title: "Pain-Free Treatment", desc: "Sedation options and ultra-gentle techniques." },
  { icon: CreditCard, title: "Flexible Payment Plans", desc: "0% financing and most major insurance accepted." },
  { icon: Clock4, title: "Emergency Support", desc: "Same-day appointments, 7 days a week." },
  { icon: UserCheck, title: "Personalized Care", desc: "A dedicated treatment plan crafted just for you." },
];

export function WhyChoose() {
  return (
    <section className="relative py-24 lg:py-32 overflow-hidden">
      <div className="absolute inset-0 gradient-hero" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,white_0%,transparent_40%)] opacity-10" />
      <div className="relative container mx-auto px-4 text-white">
        <div className="text-center max-w-2xl mx-auto">
          <span className="inline-flex items-center gap-2 rounded-full glass px-4 py-1.5 text-xs font-semibold">
            Why Choose Lumina
          </span>
          <h2 className="mt-4 font-[Poppins] text-4xl md:text-5xl font-bold leading-tight">
            Built for trust. Designed for comfort.
          </h2>
          <p className="mt-4 text-white/80 text-lg">
            Every detail of your visit is engineered around results and peace of mind.
          </p>
        </div>

        <div className="mt-14 grid md:grid-cols-2 lg:grid-cols-3 gap-5">
          {items.map((it, i) => (
            <motion.div
              key={it.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.06 }}
              whileHover={{ scale: 1.02 }}
              className="group glass rounded-3xl p-7 transition-all hover:shadow-glow"
            >
              <div className="grid h-12 w-12 place-items-center rounded-2xl bg-white/10 border border-white/20 text-secondary">
                <it.icon className="h-5 w-5" />
              </div>
              <h3 className="mt-5 text-xl font-semibold">{it.title}</h3>
              <p className="mt-2 text-white/75 leading-relaxed">{it.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}