"use client";

import { motion } from "motion/react";
import { Star, Quote } from "lucide-react";

const reviews = [
  { name: "Sophia R.", role: "Invisalign Patient", text: "Lumina transformed my smile and my confidence. The team is incredibly gentle and the clinic feels like a spa.", avatar: "https://i.pravatar.cc/120?img=47" },
  { name: "Daniel K.", role: "Implants Patient", text: "Best dental experience of my life. Painless, precise, and the results look completely natural.", avatar: "https://i.pravatar.cc/120?img=12" },
  { name: "Amelia T.", role: "Veneers Patient", text: "Dr. Chen designed my smile down to the millimeter. I get compliments every single week.", avatar: "https://i.pravatar.cc/120?img=32" },
  { name: "Marcus L.", role: "Whitening Patient", text: "Booked, treated, and out the door in an hour with a brilliantly white smile. Beautiful clinic.", avatar: "https://i.pravatar.cc/120?img=15" },
  { name: "Olivia M.", role: "Family Dentistry", text: "Even my kids ask to come. Warm, modern, calming — everything dentistry should be.", avatar: "https://i.pravatar.cc/120?img=44" },
];

export function Testimonials() {
  return (
    <section id="testimonials" className="py-24 lg:py-32 overflow-hidden">
      <div className="container mx-auto px-4">
        <div className="text-center max-w-2xl mx-auto">
          <span className="inline-flex items-center gap-2 rounded-full bg-accent px-4 py-1.5 text-xs font-semibold text-primary">
            Testimonials
          </span>
          <h2 className="mt-4 font-[Poppins] text-4xl md:text-5xl font-bold leading-tight">
            Loved by <span className="text-gradient">thousands of smiles</span>
          </h2>
        </div>

        <div className="relative mt-14">
          <motion.div
            className="flex gap-6"
            animate={{ x: ["0%", "-50%"] }}
            transition={{ duration: 40, ease: "linear", repeat: Infinity }}
          >
            {[...reviews, ...reviews].map((r, i) => (
              <div key={i} className="min-w-[340px] md:min-w-[400px] rounded-3xl bg-white border border-border shadow-soft p-7">
                <Quote className="h-7 w-7 text-secondary/60" />
                <div className="mt-3 flex gap-0.5">
                  {[...Array(5)].map((_, j) => (
                    <Star key={j} className="h-4 w-4 fill-secondary text-secondary" />
                  ))}
                </div>
                <p className="mt-4 text-foreground/80 leading-relaxed">{r.text}</p>
                <div className="mt-6 flex items-center gap-3">
                  <img src={r.avatar} alt={r.name} className="h-12 w-12 rounded-full object-cover" loading="lazy" />
                  <div>
                    <p className="font-semibold">{r.name}</p>
                    <p className="text-xs text-muted-foreground">{r.role}</p>
                  </div>
                </div>
              </div>
            ))}
          </motion.div>
          <div className="pointer-events-none absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-background to-transparent" />
          <div className="pointer-events-none absolute inset-y-0 right-0 w-24 bg-gradient-to-l from-background to-transparent" />
        </div>
      </div>
    </section>
  );
}