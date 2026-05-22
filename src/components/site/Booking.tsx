"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Calendar, CheckCircle2, Send } from "lucide-react";

export function Booking() {
  const [done, setDone] = useState(false);
  return (
    <section id="booking" className="py-24 lg:py-32 relative overflow-hidden">
      <div className="absolute inset-0 gradient-soft" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-[600px] w-[600px] rounded-full bg-secondary/10 blur-3xl" />

      <div className="relative container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-12 items-center max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <span className="inline-flex items-center gap-2 rounded-full bg-accent px-4 py-1.5 text-xs font-semibold text-primary">
              Book An Appointment
            </span>
            <h2 className="mt-4 font-[Poppins] text-4xl md:text-5xl font-bold leading-tight">
              Reserve your visit in <span className="text-gradient">under a minute.</span>
            </h2>
            <p className="mt-5 text-muted-foreground text-lg leading-relaxed">
              Tell us what you're looking for and our concierge team will confirm your appointment within an hour.
            </p>
            <ul className="mt-8 space-y-3">
              {["Same-day confirmation", "Insurance verified for you", "Gentle, judgment-free care"].map((b) => (
                <li key={b} className="flex items-center gap-3 text-foreground/80">
                  <CheckCircle2 className="h-5 w-5 text-secondary" />
                  {b}
                </li>
              ))}
            </ul>
          </motion.div>

          <motion.form
            onSubmit={(e) => { e.preventDefault(); setDone(true); setTimeout(() => setDone(false), 4000); }}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="glass rounded-3xl p-7 md:p-8 shadow-elegant bg-white/80 border border-white"
          >
            <div className="grid sm:grid-cols-2 gap-4">
              <Field label="Full name" placeholder="Jane Doe" />
              <Field label="Phone" placeholder="(555) 123-4567" type="tel" />
              <Field label="Email" placeholder="you@email.com" type="email" className="sm:col-span-2" />
              <div>
                <label className="text-xs font-semibold text-foreground/70">Service</label>
                <select className="mt-1.5 w-full rounded-xl border border-border bg-white px-4 py-3 focus:outline-none focus:ring-2 focus:ring-secondary">
                  <option>Teeth Whitening</option>
                  <option>Invisalign</option>
                  <option>Veneers</option>
                  <option>Implants</option>
                  <option>Smile Makeover</option>
                </select>
              </div>
              <Field label="Preferred date" type="date" />
              <div className="sm:col-span-2">
                <label className="text-xs font-semibold text-foreground/70">Message</label>
                <textarea
                  rows={3}
                  placeholder="Tell us a bit about your goals…"
                  className="mt-1.5 w-full rounded-xl border border-border bg-white px-4 py-3 focus:outline-none focus:ring-2 focus:ring-secondary"
                />
              </div>
            </div>
            <button
              type="submit"
              className="mt-6 w-full inline-flex items-center justify-center gap-2 rounded-xl gradient-cta px-6 py-4 font-semibold text-white shadow-glow hover:scale-[1.01] transition-transform"
            >
              <Calendar className="h-5 w-5" />
              Confirm Appointment
              <Send className="h-4 w-4" />
            </button>
          </motion.form>
        </div>
      </div>

      <AnimatePresence>
        {done && (
          <motion.div
            initial={{ opacity: 0, y: 30, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 30, scale: 0.95 }}
            className="fixed bottom-8 left-1/2 -translate-x-1/2 z-50 glass rounded-2xl px-6 py-4 shadow-elegant flex items-center gap-3 bg-white"
          >
            <CheckCircle2 className="h-6 w-6 text-secondary" />
            <div>
              <p className="font-semibold">Request received!</p>
              <p className="text-xs text-muted-foreground">We'll call you within the hour.</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}

function Field({ label, className = "", ...rest }: { label: string; className?: string } & React.InputHTMLAttributes<HTMLInputElement>) {
  return (
    <div className={className}>
      <label className="text-xs font-semibold text-foreground/70">{label}</label>
      <input
        {...rest}
        className="mt-1.5 w-full rounded-xl border border-border bg-white px-4 py-3 focus:outline-none focus:ring-2 focus:ring-secondary"
      />
    </div>
  );
}