"use client";

import { useRef, useState } from "react";
import { motion } from "motion/react";

const beforeImg = "/assets/smile-before.jpg";
const afterImg = "/assets/smile-after.jpg";

export function BeforeAfter() {
  const [pos, setPos] = useState(50);
  const ref = useRef<HTMLDivElement>(null);

  const onMove = (clientX: number) => {
    if (!ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const p = ((clientX - rect.left) / rect.width) * 100;
    setPos(Math.max(0, Math.min(100, p)));
  };

  return (
    <section id="gallery" className="py-24 lg:py-32 gradient-soft">
      <div className="container mx-auto px-4">
        <div className="text-center max-w-2xl mx-auto">
          <span className="inline-flex items-center gap-2 rounded-full bg-accent px-4 py-1.5 text-xs font-semibold text-primary">
            Smile Gallery
          </span>
          <h2 className="mt-4 font-[Poppins] text-4xl md:text-5xl font-bold leading-tight">
            Real patients. <span className="text-gradient">Real transformations.</span>
          </h2>
          <p className="mt-4 text-muted-foreground text-lg">Drag the slider to reveal the magic.</p>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mt-12 max-w-4xl mx-auto"
        >
          <div
            ref={ref}
            className="relative aspect-[4/3] rounded-3xl overflow-hidden shadow-elegant select-none cursor-ew-resize"
            onMouseMove={(e) => e.buttons === 1 && onMove(e.clientX)}
            onMouseDown={(e) => onMove(e.clientX)}
            onTouchMove={(e) => onMove(e.touches[0].clientX)}
          >
            <img src={afterImg} alt="After cosmetic dentistry" className="absolute inset-0 w-full h-full object-cover" loading="lazy" />
            <div className="absolute inset-0 overflow-hidden" style={{ width: `${pos}%` }}>
              <img src={beforeImg} alt="Before cosmetic dentistry" className="absolute inset-0 h-full w-[100vw] max-w-none object-cover" style={{ width: `${(100 / pos) * 100}%` }} loading="lazy" />
            </div>
            <span className="absolute top-4 left-4 rounded-full bg-primary/80 text-white text-xs font-semibold px-3 py-1 backdrop-blur">Before</span>
            <span className="absolute top-4 right-4 rounded-full bg-secondary text-white text-xs font-semibold px-3 py-1">After</span>
            <div
              className="absolute top-0 bottom-0 w-1 bg-white shadow-glow"
              style={{ left: `${pos}%`, transform: "translateX(-50%)" }}
            >
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-12 w-12 rounded-full bg-white grid place-items-center shadow-elegant">
                <span className="text-secondary font-bold">⇆</span>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}