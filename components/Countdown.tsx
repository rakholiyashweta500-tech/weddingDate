"use client";

import { useCallback, useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { wedding } from "@/data/wedding";
import { useCountdown } from "@/hooks/useCountdown";
import { fadeUp, staggerContainer } from "@/utils/animations";
import { grandCelebration, successBurst } from "@/lib/confetti";
import ScratchCard from "@/components/ScratchCard";

export default function Countdown() {
  const { weddingDate, countdown } = wedding;
  const t = useCountdown(weddingDate);

  const units = [
    { label: "Days", value: t.days },
    { label: "Hours", value: t.hours },
    { label: "Minutes", value: t.minutes },
    { label: "Seconds", value: t.seconds },
  ];

  // Split the date into Day / Month / Year for three scratch cards.
  const d = new Date(weddingDate);
  const dateParts = [
    { label: "Day", value: String(d.getDate()).padStart(2, "0") },
    { label: "Month", value: d.toLocaleString("en-GB", { month: "long" }) },
    { label: "Year", value: String(d.getFullYear()) },
  ];

  const [revealed, setRevealed] = useState(0);
  const allRevealed = revealed >= dateParts.length;

  const onOneRevealed = useCallback(() => {
    successBurst();
    setRevealed((n) => n + 1);
  }, []);

  useEffect(() => {
    if (allRevealed) grandCelebration();
  }, [allRevealed]);

  return (
    <section id="countdown" className="relative px-5 py-16">
      <motion.div
        variants={staggerContainer}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-60px" }}
        className="mx-auto max-w-card rounded-card border border-border bg-white px-8 py-12 text-center shadow-soft"
      >
        <motion.span variants={fadeUp} className="sec-label mb-2">
          {countdown.script}
        </motion.span>
        <motion.p
          variants={fadeUp}
          className="mb-1 font-display text-[2.2rem] leading-tight text-rose-dark"
        >
          Counting Down
        </motion.p>
        <motion.p
          variants={fadeUp}
          className="mx-auto mb-8 max-w-[90%] font-body text-[1.15rem] italic leading-relaxed text-ink-mid"
        >
          {countdown.quote}
        </motion.p>

        {/* Step 1 — scratch the three date cards */}
        <motion.div variants={fadeUp}>
          <p className="mb-4 font-sans text-[0.7rem] uppercase tracking-[0.3em] text-gold">
            {allRevealed
              ? "Our wedding date"
              : "Scratch each card to reveal our wedding date"}
          </p>

          <div className="grid grid-cols-3 gap-3">
            {dateParts.map((part) => (
              <div key={part.label} className="flex flex-col items-center">
                <ScratchCard
                  className="w-full"
                  onRevealed={onOneRevealed}
                  hint="Scratch"
                >
                  <div className="flex min-h-[104px] flex-col items-center justify-center rounded-2xl bg-rose-pale px-2 py-4">
                    <span className="font-display leading-none text-rose-deep text-3xl sm:text-4xl">
                      {part.value}
                    </span>
                  </div>
                </ScratchCard>
                <span className="mt-2 font-sans text-[0.6rem] uppercase tracking-[0.2em] text-ink-light">
                  {part.label}
                </span>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Step 2 — after all three are revealed, unveil the live countdown */}
        <AnimatePresence>
          {allRevealed && (
            <motion.div
              key="live-countdown"
              initial={{ opacity: 0, height: 0, y: 20 }}
              animate={{ opacity: 1, height: "auto", y: 0 }}
              transition={{ duration: 0.7, ease: [0.25, 0.46, 0.45, 0.94] }}
              className="overflow-hidden"
            >
              <div className="mt-8 flex items-center justify-center gap-3">
                <span className="h-px w-8 bg-gold/50" />
                <p className="font-sans text-[0.65rem] uppercase tracking-[0.3em] text-gold">
                  Counting down to the big day
                </p>
                <span className="h-px w-8 bg-gold/50" />
              </div>

              <div className="mt-5 grid grid-cols-4 gap-[0.6rem]">
                {units.map((u, i) => (
                  <motion.div
                    key={u.label}
                    initial={{ opacity: 0, y: 16, scale: 0.9 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    transition={{ delay: 0.15 + i * 0.08, duration: 0.5 }}
                    className="flex flex-col items-center rounded-xl bg-cream-2 py-4"
                  >
                    <span
                      className="font-body font-light leading-none text-ink tabular-nums"
                      style={{ fontSize: "clamp(2.6rem, 9vw, 3.4rem)" }}
                    >
                      {String(u.value).padStart(2, "0")}
                    </span>
                    <span className="mt-2 font-sans text-[0.6rem] uppercase tracking-[0.2em] text-ink-light">
                      {u.label}
                    </span>
                  </motion.div>
                ))}
              </div>

              <p className="mt-6 font-body text-lg italic text-rose-dark">
                Save the date ✦
              </p>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </section>
  );
}
