"use client";

import { motion } from "motion/react";
import {
  Accordion, AccordionContent, AccordionItem, AccordionTrigger,
} from "@/components/ui/accordion";

const faqs = [
  { q: "Do you accept insurance?", a: "Yes — we accept all major insurance plans and verify your benefits before your first visit." },
  { q: "What payment methods are available?", a: "Cash, all major credit cards, HSA/FSA, and 0% APR financing through CareCredit and Affirm." },
  { q: "Can I get an emergency appointment?", a: "Absolutely. We reserve same-day slots every day for urgent care. Call our emergency line 24/7." },
  { q: "How long do treatments take?", a: "Most cosmetic visits last 45–90 minutes. Full smile makeovers are typically completed in 2–3 visits." },
  { q: "Is treatment painful?", a: "We use advanced anesthesia and optional sedation to keep treatments completely comfortable and pain-free." },
];

export function FAQ() {
  return (
    <section className="py-24 lg:py-32 gradient-soft">
      <div className="container mx-auto px-4 max-w-3xl">
        <div className="text-center">
          <span className="inline-flex items-center gap-2 rounded-full bg-white border border-border px-4 py-1.5 text-xs font-semibold text-primary">
            FAQ
          </span>
          <h2 className="mt-4 font-[Poppins] text-4xl md:text-5xl font-bold leading-tight">
            Questions, <span className="text-gradient">answered</span>
          </h2>
        </div>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mt-10"
        >
          <Accordion type="single" collapsible className="space-y-3">
            {faqs.map((f, i) => (
              <AccordionItem
                key={i}
                value={`item-${i}`}
                className="rounded-2xl bg-white border border-border px-5 shadow-soft"
              >
                <AccordionTrigger className="text-left font-semibold hover:no-underline">
                  {f.q}
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground leading-relaxed">
                  {f.a}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </motion.div>
      </div>
    </section>
  );
}