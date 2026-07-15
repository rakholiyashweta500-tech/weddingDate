"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { wedding } from "@/data/wedding";
import { EASE_OUT_QUAD, EASE_BACK_OUT } from "@/utils/animations";

type Phase = "locked" | "intro" | "open";

/**
 * Recreates the reference's two-layer opener:
 *  1. .entry-gate  — dark locked cover, "tap to open", body.no-scroll.
 *  2. .video-intro — a cinematic reveal. The original streams a hosted frame
 *     sequence to <canvas>; that asset can't be extracted, so it's recreated
 *     as a CSS/Framer curtain + ken-burns reveal over the hero image.
 */
export default function EntryGate({ onOpen }: { onOpen: () => void }) {
  const [phase, setPhase] = useState<Phase>("locked");
  const { couple, hero } = wedding;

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

  useEffect(() => {
    document.body.classList.add("no-scroll");
    return () => document.body.classList.remove("no-scroll");
  }, []);

  useEffect(() => {
    if (phase !== "intro") return;
    const t = setTimeout(() => {
      setPhase("open");
      document.body.classList.remove("no-scroll");
      onOpen();
    }, 2600);
    return () => clearTimeout(t);
  }, [phase, onOpen]);

  return (
    <AnimatePresence>
      {phase !== "open" && (
        <motion.div
          key="opener"
          className="fixed inset-0 z-[9999] overflow-hidden"
          exit={{ opacity: 0 }}
          transition={{ duration: 0.8, ease: EASE_OUT_QUAD }}
        >
          {/* Locked gate */}
          <AnimatePresence>
            {phase === "locked" && (
              <motion.button
                key="gate"
                onClick={() => setPhase("intro")}
                className="absolute inset-0 flex flex-col items-center justify-center bg-[#0a0506] px-6 text-center"
                exit={{ opacity: 0, scale: 1.04 }}
                transition={{ duration: 0.7, ease: EASE_OUT_QUAD }}
                aria-label="Tap to open the invitation"
              >
                {/* animated gold ring seal */}
                <motion.div
                  initial={{ scale: 0.6, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{ duration: 1, ease: EASE_BACK_OUT }}
                  className="relative mb-8 flex h-32 w-32 items-center justify-center"
                >
                  <span className="animate-spin-slow absolute inset-0 rounded-full border border-gold/40" />
                  <span className="absolute inset-3 rounded-full border border-gold/20" />
                  <span className="font-display text-5xl text-gold-light">
                    {couple.bride.name[0]}
                    <span className="text-gold">&amp;</span>
                    {couple.groom.name[0]}
                  </span>
                </motion.div>

                <motion.p
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.4, duration: 0.8 }}
                  className="font-sans text-[0.7rem] uppercase tracking-[0.4em] text-gold"
                >
                  The Wedding Invitation Of
                </motion.p>
                <motion.h1
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.55, duration: 0.9 }}
                  className="mt-4 font-display text-6xl leading-none text-cream sm:text-7xl"
                >
                  {couple.bride.name} &amp; {couple.groom.name}
                </motion.h1>
                <motion.p
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.8, duration: 0.9 }}
                  className="mt-4 font-body text-lg italic text-cream/70"
                >
                  {today || " "}
                </motion.p>

                <motion.span
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 1.2, duration: 1 }}
                  className="mt-10 inline-flex items-center gap-2 rounded-pill border border-gold/50 px-6 py-3 font-sans text-xs uppercase tracking-[0.25em] text-gold-light"
                >
                  <motion.span
                    animate={{ scale: [1, 1.15, 1] }}
                    transition={{ duration: 2, repeat: Infinity }}
                  >
                    ✦
                  </motion.span>
                  Tap to Open
                </motion.span>
              </motion.button>
            )}
          </AnimatePresence>

          {/* Intro reveal (recreated frame-sequence) */}
          {phase === "intro" && (
            <motion.div
              key="intro"
              className="absolute inset-0 flex items-center justify-center bg-black"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5 }}
            >
              <motion.div
                className="absolute inset-0"
                initial={{ scale: 1.25 }}
                animate={{ scale: 1 }}
                transition={{ duration: 2.6, ease: EASE_OUT_QUAD }}
              >
                <Image
                  src={hero.image}
                  alt="Wedding intro"
                  fill
                  priority
                  sizes="100vw"
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-b from-[#0a0506]/40 via-transparent to-[#0a0506]/70" />
              </motion.div>

              {/* opening curtains */}
              <motion.div
                className="absolute inset-y-0 left-0 w-1/2 origin-left bg-[#0a0506]"
                initial={{ scaleX: 1 }}
                animate={{ scaleX: 0 }}
                transition={{ delay: 0.2, duration: 1.6, ease: EASE_OUT_QUAD }}
              />
              <motion.div
                className="absolute inset-y-0 right-0 w-1/2 origin-right bg-[#0a0506]"
                initial={{ scaleX: 1 }}
                animate={{ scaleX: 0 }}
                transition={{ delay: 0.2, duration: 1.6, ease: EASE_OUT_QUAD }}
              />

              <motion.p
                className="relative z-10 font-display text-5xl text-cream sm:text-6xl"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: [0, 1, 1, 0], y: 0 }}
                transition={{ duration: 2.4, times: [0, 0.25, 0.7, 1] }}
              >
                {couple.bride.name} &amp; {couple.groom.name}
              </motion.p>
            </motion.div>
          )}
        </motion.div>
      )}
    </AnimatePresence>
  );
}
