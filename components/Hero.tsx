"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { wedding } from "@/data/wedding";
import { fadeUp, scaleIn, staggerContainer } from "@/utils/animations";

function Corner({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 60 60"
      className={className}
      fill="none"
      aria-hidden
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="M2 58 C2 30 30 2 58 2"
        stroke="var(--gold)"
        strokeWidth="1"
        opacity="0.8"
      />
      <path
        d="M10 58 C10 34 34 10 58 10"
        stroke="var(--gold)"
        strokeWidth="0.6"
        opacity="0.5"
      />
      <circle cx="12" cy="48" r="2" fill="var(--gold)" />
    </svg>
  );
}

export default function Hero() {
  const { couple, hero, godQuote } = wedding;

  // Today's date, refreshed daily (client-only to stay hydration-safe).
  const [today, setToday] = useState("");
  useEffect(() => {
    const fmt = () =>
      new Date().toLocaleDateString("en-GB", {
        weekday: "long",
        day: "2-digit",
        month: "long",
        year: "numeric",
      });
    setToday(fmt());
    const tick = setInterval(() => setToday(fmt()), 60 * 1000);
    return () => clearInterval(tick);
  }, []);

  return (
    <section
      id="hero"
      className="relative flex min-h-[100svh] items-center justify-center px-5 py-24"
    >
      <motion.div
        variants={staggerContainer}
        initial="hidden"
        animate="visible"
        className="relative z-[3] w-full max-w-invite rounded-card border border-gold/30 bg-[#fdfbf7ed] px-7 py-10 text-center shadow-soft backdrop-blur-[18px] sm:px-10"
        style={{ boxShadow: "0 24px 64px -12px #8a4f4c1f, inset 0 0 0 4px rgba(226,180,177,0.15)" }}
      >
        {/* corner ornaments */}
        <Corner className="absolute -left-1 -top-1 h-10 w-10" />
        <Corner className="absolute -right-1 -top-1 h-10 w-10 -scale-x-100" />
        <Corner className="absolute -bottom-1 -left-1 h-10 w-10 -scale-y-100" />
        <Corner className="absolute -bottom-1 -right-1 h-10 w-10 -scale-100" />

        <motion.span
          variants={fadeUp}
          className="sec-label"
        >
          {hero.inviteLine}
        </motion.span>

        <motion.div
          variants={scaleIn}
          className="mx-auto my-5 flex h-16 w-16 items-center justify-center rounded-full border border-gold/40 text-gold"
        >
          <motion.span
            className="text-2xl"
            animate={{ scale: [1, 1.12, 1] }}
            transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
          >
            ❦
          </motion.span>
        </motion.div>

        <motion.h1
          variants={fadeUp}
          className="couple-name font-display leading-[1.35] text-rose-deep"
          style={{ fontSize: "clamp(2.5rem, 12vw, 5rem)", letterSpacing: "0.02em" }}
        >
          {couple.bride.name}
          <span className="mx-1 text-gold">&amp;</span>
          {couple.groom.name}
        </motion.h1>

        <motion.div variants={fadeUp} className="mx-auto my-5 flex items-center justify-center gap-3">
          <span className="h-px w-12 bg-gradient-to-r from-transparent to-rose-light" />
          <span className="font-body text-lg italic text-rose-dark">
            {today || " "}
          </span>
          <span className="h-px w-12 bg-gradient-to-l from-transparent to-rose-light" />
        </motion.div>

        <motion.p
          variants={fadeUp}
          className="mx-auto max-w-[90%] font-body text-lg leading-relaxed text-ink-mid"
        >
          {hero.subLine}
        </motion.p>

        <motion.div
          variants={fadeUp}
          className="mt-6 space-y-1 font-body text-base text-ink-mid"
        >
          <p>{couple.bride.parents}</p>
          <p className="text-gold">✦</p>
          <p>{couple.groom.parents}</p>
        </motion.div>

        <motion.p
          variants={fadeUp}
          className="mx-auto mt-7 max-w-[90%] font-body text-[1.05rem] italic leading-relaxed text-rose-deep"
        >
          “{godQuote}”
        </motion.p>
      </motion.div>

      {/* scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 1 }}
        className="absolute bottom-8 left-1/2 flex -translate-x-1/2 flex-col items-center gap-1.5 text-rose-dark"
      >
        <span className="font-sans text-[0.6rem] uppercase tracking-[0.3em]">
          Scroll
        </span>
        <motion.span
          animate={{ y: [0, 6, 0] }}
          transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
          className="text-lg"
        >
          ⌄
        </motion.span>
      </motion.div>
    </section>
  );
}
