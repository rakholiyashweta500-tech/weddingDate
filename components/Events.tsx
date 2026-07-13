"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { MapPin, Clock, CalendarDays } from "lucide-react";
import { wedding } from "@/data/wedding";
import type { WeddingEvent } from "@/types";
import SectionHeading from "@/components/SectionHeading";
import { fadeUp, staggerContainer } from "@/utils/animations";

function EventCard({ event }: { event: WeddingEvent }) {
  return (
    <motion.article
      variants={fadeUp}
      whileHover={{ y: -6 }}
      transition={{ duration: 0.4, ease: [0.175, 0.885, 0.32, 1.275] }}
      className="relative mx-auto w-full max-w-card overflow-hidden rounded-card bg-white shadow-md"
    >
      {/* invite frame image */}
      <div className="relative h-56 overflow-hidden">
        <Image
          src={event.image}
          alt={event.name}
          fill
          sizes="(max-width:640px) 90vw, 460px"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-black/10 to-transparent" />
        <div className="absolute inset-x-0 bottom-0 p-5 text-center">
          <span className="font-sans text-[0.65rem] uppercase tracking-[0.35em] text-gold-light">
            {event.day}
          </span>
          <h3 className="font-display text-5xl leading-none text-white drop-shadow">
            {event.name}
          </h3>
        </div>
      </div>

      <div className="px-6 py-6 text-center">
        <p className="mx-auto max-w-[90%] font-body text-lg italic leading-relaxed text-ink-mid">
          {event.tagline}
        </p>

        <div className="mt-5 flex flex-col items-center gap-2 font-body text-ink">
          <span className="flex items-center gap-2">
            <CalendarDays className="h-4 w-4 text-gold" /> {event.date}
          </span>
          <span className="flex items-center gap-2">
            <Clock className="h-4 w-4 text-gold" /> {event.time}
          </span>
          <span className="flex items-center gap-2 font-sans text-sm uppercase tracking-wider text-rose-deep">
            <MapPin className="h-4 w-4 text-gold" /> {event.venue}
          </span>
        </div>

        {/* dress code */}
        <div className="mt-6 border-t border-dashed border-[#c8a06e4d] pt-5">
          <p className="font-sans text-[0.65rem] uppercase tracking-[0.35em] text-gold">
            Dress Code
          </p>
          <div className="mt-3 flex items-center justify-center gap-2">
            {event.dressCode.colors.map((c, i) => (
              <span
                key={i}
                className="h-6 w-6 rounded-full ring-1 ring-black/5"
                style={{ backgroundColor: c }}
              />
            ))}
          </div>
          <p className="mt-3 font-body italic text-ink-mid">
            {event.dressCode.note}
          </p>
        </div>

        <a
          href={event.directionsUrl}
          target="_blank"
          rel="noreferrer"
          className="mt-6 inline-flex items-center gap-2 rounded-pill border border-gold bg-gold-pale px-6 py-3 font-sans text-[0.7rem] uppercase tracking-[0.2em] text-rose-deep transition-transform duration-300 ease-back-out hover:scale-105"
        >
          <MapPin className="h-4 w-4" /> Get Directions
        </a>
      </div>
    </motion.article>
  );
}

export default function Events() {
  const { events } = wedding;

  return (
    <section id="events" className="relative px-5 py-20">
      <SectionHeading label="The Celebrations Unfold" heading="Events" />

      <motion.div
        variants={staggerContainer}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-80px" }}
        className="mt-14 flex flex-col gap-10"
      >
        {events.map((e) => (
          <EventCard key={e.name} event={e} />
        ))}
      </motion.div>
    </section>
  );
}
