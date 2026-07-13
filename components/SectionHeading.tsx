"use client";

import { motion } from "framer-motion";
import { fadeUp, staggerContainer } from "@/utils/animations";
import { cn } from "@/lib/utils";

interface Props {
  label: string;
  heading: string;
  className?: string;
}

/** Reproduces .sec-label (gold, .4em tracked, uppercase) + .sec-heading (display, sage-dark). */
export default function SectionHeading({ label, heading, className }: Props) {
  return (
    <motion.div
      variants={staggerContainer}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-60px" }}
      className={cn("flex flex-col items-center", className)}
    >
      <motion.span variants={fadeUp} className="sec-label mb-3">
        {label}
      </motion.span>
      <motion.div
        variants={fadeUp}
        className="mb-4 flex items-center gap-3 text-gold"
      >
        <span className="h-px w-8 bg-gold/50" />
        <span className="text-lg">✦</span>
        <span className="h-px w-8 bg-gold/50" />
      </motion.div>
      <motion.h2 variants={fadeUp} className="sec-heading">
        {heading}
      </motion.h2>
    </motion.div>
  );
}
