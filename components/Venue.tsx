"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Navigation } from "lucide-react";
import { wedding } from "@/data/wedding";
import SectionHeading from "@/components/SectionHeading";
import { fadeUp, staggerContainer } from "@/utils/animations";

export default function Venue() {
  const { venue } = wedding;

  return (
    <section id="venue" className="relative px-5 py-20">
      <SectionHeading label="Where To Find Us" heading="The Venue" />

      <motion.div
        variants={staggerContainer}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-60px" }}
        className="mx-auto mt-12 max-w-card rounded-venue border border-rose-border bg-white p-4 pb-8 text-center shadow-md"
      >
        {/* framed image */}
        <motion.div
          variants={fadeUp}
          className="relative mx-auto overflow-hidden rounded-[1rem] p-2"
          style={{ boxShadow: "inset 0 0 0 2px rgba(212,175,55,0.35)" }}
        >
          <div className="relative aspect-[4/3] w-full overflow-hidden rounded-[0.75rem]">
            <Image
              src={venue.image}
              alt={venue.name}
              fill
              sizes="(max-width:640px) 90vw, 460px"
              className="object-cover"
            />
          </div>
        </motion.div>

        <motion.h3
          variants={fadeUp}
          className="mt-6 font-display text-4xl text-rose-dark"
        >
          {venue.name}
        </motion.h3>
        <motion.p
          variants={fadeUp}
          className="mx-auto mt-2 max-w-[85%] font-body text-lg text-ink-mid"
        >
          {venue.address}
        </motion.p>

        {/* embedded map */}
        <motion.div
          variants={fadeUp}
          className="mt-6 overflow-hidden rounded-[1rem] border border-border"
        >
          <iframe
            title={`Map to ${venue.name}`}
            src={venue.mapEmbed}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            className="h-56 w-full grayscale-[0.15]"
            allowFullScreen
          />
        </motion.div>

        <motion.a
          variants={fadeUp}
          href={venue.directionsUrl}
          target="_blank"
          rel="noreferrer"
          className="mt-6 inline-flex items-center gap-2 rounded-pill bg-rose-deep px-8 py-3.5 font-sans text-[0.7rem] uppercase tracking-[0.2em] text-white shadow-md transition-transform duration-300 ease-back-out hover:scale-105"
        >
          <Navigation className="h-4 w-4" /> Get Directions
        </motion.a>
      </motion.div>
    </section>
  );
}
