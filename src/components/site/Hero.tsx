"use client";

import { motion } from "motion/react";
import { Calendar, Sparkles, Shield, Award, Users, CheckCircle2 } from "lucide-react";

const heroImg = "/assets/hero-clinic.jpg";

export function Hero() {
  return (
    <section id="home" className="relative min-h-screen w-full overflow-hidden">
      <div className="absolute inset-0">
        <img
          src={heroImg}
          alt="Modern luxury dental clinic interior"
          width={1920}
          height={1280}
          className="h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-br from-primary/90 via-primary/70 to-secondary/50" />
        <div className="absolute inset-0 bg-gradient-to-t from-primary/80 via-transparent to-transparent" />
      </div>

      <div className="relative container mx-auto px-4 pt-36 pb-24 lg:pt-44 lg:pb-32">
        <div className="grid lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-7 text-white">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="inline-flex items-center gap-2 rounded-full glass px-4 py-2 text-sm text-white/90 mb-6"
            >
              <Sparkles className="h-4 w-4 text-secondary" />
              Award-winning cosmetic dentistry
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.1 }}
              className="font-[Poppins] text-5xl md:text-6xl lg:text-7xl font-bold leading-[1.05] tracking-tight"
            >
              Your Perfect Smile{" "}
              <span className="block bg-gradient-to-r from-white via-accent to-secondary bg-clip-text text-transparent">
                Starts Here
              </span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.25 }}
              className="mt-6 max-w-xl text-lg text-white/85 leading-relaxed"
            >
              Advanced cosmetic & family dentistry with comfortable, modern care.
              Experience world-class treatments in a tranquil, luxury setting.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="mt-8 flex flex-wrap gap-4"
            >
              <a
                href="#booking"
                className="group inline-flex items-center gap-2 rounded-full gradient-cta px-7 py-4 font-semibold text-white shadow-glow transition-transform hover:scale-[1.03]"
              >
                <Calendar className="h-5 w-5" />
                Book Appointment
              </a>
              <a
                href="#contact"
                className="inline-flex items-center gap-2 rounded-full glass px-7 py-4 font-semibold text-white border border-white/30 hover:bg-white/10 transition"
              >
                Free Consultation
              </a>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.55 }}
              className="mt-12 grid grid-cols-3 gap-4 max-w-xl"
            >
              {[
                { icon: Users, label: "5,000+ Happy Patients" },
                { icon: Shield, label: "Certified Dentists" },
                { icon: Award, label: "Modern Equipment" },
              ].map((b) => (
                <div key={b.label} className="glass rounded-2xl p-4 text-center">
                  <b.icon className="mx-auto h-6 w-6 text-secondary" />
                  <p className="mt-2 text-xs font-medium text-white/90 leading-tight">{b.label}</p>
                </div>
              ))}
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, x: 30, scale: 0.95 }}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="lg:col-span-5"
          >
            <div className="glass rounded-3xl p-6 md:p-8 shadow-elegant">
              <div className="flex items-center gap-3 mb-5">
                <span className="grid h-10 w-10 place-items-center rounded-xl gradient-cta text-white">
                  <Calendar className="h-5 w-5" />
                </span>
                <div>
                  <h3 className="font-semibold text-white">Quick Appointment</h3>
                  <p className="text-xs text-white/70">Book in under 60 seconds</p>
                </div>
              </div>
              <form className="space-y-3" onSubmit={(e) => e.preventDefault()}>
                <input
                  type="text"
                  placeholder="Your full name"
                  className="w-full rounded-xl bg-white/10 border border-white/20 px-4 py-3 text-white placeholder:text-white/60 focus:outline-none focus:ring-2 focus:ring-secondary"
                />
                <input
                  type="tel"
                  placeholder="Phone number"
                  className="w-full rounded-xl bg-white/10 border border-white/20 px-4 py-3 text-white placeholder:text-white/60 focus:outline-none focus:ring-2 focus:ring-secondary"
                />
                <select className="w-full rounded-xl bg-white/10 border border-white/20 px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-secondary">
                  <option className="text-foreground">Select service</option>
                  <option className="text-foreground">Teeth Whitening</option>
                  <option className="text-foreground">Invisalign</option>
                  <option className="text-foreground">Veneers</option>
                  <option className="text-foreground">Dental Implants</option>
                </select>
                <a
                  href="#booking"
                  className="block text-center rounded-xl gradient-cta px-5 py-3 font-semibold text-white shadow-glow"
                >
                  Request Callback
                </a>
                <p className="flex items-center justify-center gap-2 text-xs text-white/70 pt-1">
                  <CheckCircle2 className="h-3.5 w-3.5 text-secondary" />
                  No payment required to book
                </p>
              </form>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}