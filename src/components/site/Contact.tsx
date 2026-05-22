"use client";

import { motion } from "motion/react";
import { MapPin, Phone, Mail, Clock, Siren, Instagram, Facebook, Twitter } from "lucide-react";

export function Contact() {
  return (
    <section id="contact" className="py-24 lg:py-32">
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-10 items-stretch">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <span className="inline-flex items-center gap-2 rounded-full bg-accent px-4 py-1.5 text-xs font-semibold text-primary">
              Visit Us
            </span>
            <h2 className="mt-4 font-[Poppins] text-4xl md:text-5xl font-bold leading-tight">
              Come say <span className="text-gradient">hello.</span>
            </h2>
            <p className="mt-4 text-muted-foreground text-lg">
              Our flagship clinic is open seven days a week. Walk-ins welcome.
            </p>

            <div className="mt-8 space-y-4">
              {[
                { icon: MapPin, title: "Address", text: "200 Smile Avenue, Suite 400, New York, NY 10001" },
                { icon: Phone, title: "Phone", text: "+1 (555) 010-2024" },
                { icon: Mail, title: "Email", text: "hello@luminadental.com" },
                { icon: Clock, title: "Hours", text: "Mon–Sat 8am – 8pm · Sun 9am – 4pm" },
              ].map((c) => (
                <div key={c.title} className="flex items-start gap-4 rounded-2xl bg-white border border-border p-4 shadow-soft">
                  <span className="grid h-11 w-11 place-items-center rounded-xl gradient-cta text-white shadow-glow">
                    <c.icon className="h-5 w-5" />
                  </span>
                  <div>
                    <p className="text-xs uppercase tracking-wider text-muted-foreground font-semibold">{c.title}</p>
                    <p className="mt-0.5 font-medium">{c.text}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <a
                href="tel:+15550102024"
                className="inline-flex items-center gap-2 rounded-full bg-destructive text-destructive-foreground px-5 py-3 font-semibold shadow-soft hover:scale-105 transition"
              >
                <Siren className="h-5 w-5" /> Emergency Hotline
              </a>
              <div className="flex gap-2">
                {[Instagram, Facebook, Twitter].map((Icon, i) => (
                  <a key={i} href="#" aria-label="social" className="grid h-11 w-11 place-items-center rounded-xl bg-white border border-border hover:text-secondary transition">
                    <Icon className="h-5 w-5" />
                  </a>
                ))}
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="rounded-3xl overflow-hidden shadow-elegant border border-border min-h-[480px]"
          >
            <iframe
              title="Clinic location"
              src="https://www.openstreetmap.org/export/embed.html?bbox=-74.01%2C40.74%2C-73.97%2C40.76&layer=mapnik"
              className="w-full h-full min-h-[480px]"
              loading="lazy"
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
}