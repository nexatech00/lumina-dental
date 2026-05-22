"use client";

import { MessageCircle, Calendar } from "lucide-react";
import { motion } from "motion/react";

export function FloatingActions() {
  return (
    <>
      <motion.a
        href="https://wa.me/15550102024"
        target="_blank"
        rel="noreferrer"
        aria-label="WhatsApp"
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ delay: 1, type: "spring" }}
        className="fixed bottom-6 right-6 z-40 grid h-14 w-14 place-items-center rounded-full bg-[#25D366] text-white shadow-elegant hover:scale-110 transition"
      >
        <MessageCircle className="h-6 w-6" />
      </motion.a>
      <motion.a
        href="#booking"
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ delay: 1.2, type: "spring" }}
        className="fixed bottom-6 left-6 z-40 hidden md:inline-flex items-center gap-2 rounded-full gradient-cta px-5 py-3 font-semibold text-white shadow-glow hover:scale-105 transition"
      >
        <Calendar className="h-4 w-4" /> Book Now
      </motion.a>
      {/* Mobile sticky CTA */}
      <div className="md:hidden fixed bottom-0 inset-x-0 z-30 p-3 bg-gradient-to-t from-background to-transparent">
        <a href="#booking" className="block w-full text-center rounded-2xl gradient-cta px-5 py-4 font-semibold text-white shadow-glow">
          Book Appointment
        </a>
      </div>
    </>
  );
}