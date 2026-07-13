"use client";

import { motion } from "framer-motion";
import { wedding } from "@/data/wedding";
import { fadeUp, staggerContainer } from "@/utils/animations";

export default function Footer() {
  const { footer, couple, weddingDate } = wedding;
  const year = new Date(weddingDate).getFullYear();

  return (
    <footer className="relative overflow-hidden px-5 pb-28 pt-16 text-center">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-gold/50 to-transparent" />

      <motion.div
        variants={staggerContainer}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        className="mx-auto max-w-invite"
      >
        <motion.p variants={fadeUp} className="text-3xl text-gold">
          ❦
        </motion.p>

        <motion.h2
          variants={fadeUp}
          className="mt-4 font-display leading-none text-gold-light"
          style={{ fontSize: "clamp(3rem, 12vw, 4.5rem)" }}
        >
          Thank You!
        </motion.h2>

        <motion.p
          variants={fadeUp}
          className="mx-auto mt-6 max-w-md font-body text-lg leading-relaxed text-ink-mid"
        >
          {footer.message}
        </motion.p>

        <motion.div variants={fadeUp} className="mx-auto my-8 h-px w-32 bg-gradient-to-r from-transparent via-rose-light to-transparent" />

        <motion.p variants={fadeUp} className="font-body text-lg italic text-ink-mid">
          {footer.regards}
        </motion.p>
        <motion.p
          variants={fadeUp}
          className="font-display leading-tight text-rose-dark"
          style={{ fontSize: "clamp(3.5rem, 10vw, 5rem)" }}
        >
          {footer.signature}
        </motion.p>

        <motion.p
          variants={fadeUp}
          className="mt-10 font-sans text-[0.65rem] uppercase tracking-[0.25em] text-ink-light"
        >
          © {year} {couple.bride.name} &amp; {couple.groom.name} · Made with love
        </motion.p>
      </motion.div>
    </footer>
  );
}
