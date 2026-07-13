"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { wedding } from "@/data/wedding";
import SectionHeading from "@/components/SectionHeading";
import { staggerContainer } from "@/utils/animations";

const rotations = ["-6deg", "4deg", "-3deg", "5deg", "-4deg", "3deg"];

export default function Memories() {
  const { memories } = wedding;

  return (
    <section id="memories" className="relative px-5 py-20">
      <SectionHeading label={memories.label} heading={memories.heading} />

      <motion.div
        variants={staggerContainer}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-60px" }}
        className="mx-auto mt-14 grid max-w-invite grid-cols-2 gap-5"
      >
        {memories.photos.map((photo, i) => (
          <motion.figure
            key={photo.caption}
            variants={{
              hidden: { opacity: 0, y: 40, rotate: 0 },
              visible: {
                opacity: 1,
                y: 0,
                rotate: rotations[i % rotations.length],
                transition: { duration: 0.7, ease: [0.25, 0.46, 0.45, 0.94] },
              },
            }}
            whileHover={{ rotate: 0, scale: 1.03, zIndex: 10 }}
            className="flex flex-col rounded-[4px] bg-white p-2.5 pb-8 shadow-polaroid-sm"
          >
            <div className="relative aspect-square w-full overflow-hidden rounded-[2px]">
              <Image
                src={photo.image}
                alt={photo.caption}
                fill
                loading="lazy"
                sizes="(max-width:640px) 45vw, 300px"
                className="object-cover"
              />
            </div>
            <figcaption className="mt-2 text-center font-display text-2xl text-rose-dark">
              {photo.caption}
            </figcaption>
          </motion.figure>
        ))}
      </motion.div>
    </section>
  );
}
