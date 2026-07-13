"use client";

import { useLayoutEffect, useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { wedding } from "@/data/wedding";

/**
 * "Our Story" — GSAP-pinned polaroid stack. The section pins while polaroids
 * rise from translateY(120vh), settle into a fanned stack, then release.
 * Mirrors the reference's story-pin-wrapper / sticky-polaroid behaviour.
 */
export default function Story() {
  const { story } = wedding;
  const section = useRef<HTMLDivElement>(null);
  const cardsRef = useRef<(HTMLDivElement | null)[]>([]);

  useLayoutEffect(() => {
    if (typeof window === "undefined") return;
    gsap.registerPlugin(ScrollTrigger);

    const ctx = gsap.context(() => {
      const cards = cardsRef.current.filter(Boolean) as HTMLDivElement[];
      const rotations = [-8, 5, -4, 7, -6];

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: section.current,
          start: "top top",
          end: () => `+=${cards.length * 90}%`,
          scrub: 1,
          pin: true,
          anticipatePin: 1,
        },
      });

      cards.forEach((card, i) => {
        gsap.set(card, { yPercent: 120, rotate: 0, opacity: 0 });
        tl.to(
          card,
          {
            yPercent: 0,
            rotate: rotations[i % rotations.length],
            opacity: 1,
            ease: "power2.out",
            duration: 1,
          },
          i * 0.9
        );
      });
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="story"
      ref={section}
      className="relative flex h-[100svh] flex-col items-center justify-center overflow-hidden px-5"
    >
      <div className="pointer-events-none absolute top-[8%] z-0 flex flex-col items-center">
        <span className="sec-label mb-3">{story.label}</span>
        <h2 className="sec-heading">{story.heading}</h2>
      </div>

      <div className="relative flex h-[70vh] w-full max-w-polaroid items-center justify-center">
        {story.cards.map((card, i) => (
          <div
            key={card.date}
            ref={(el) => {
              cardsRef.current[i] = el;
            }}
            className="absolute flex w-[85vw] max-w-polaroid flex-col rounded-[4px] bg-white p-[15px] pb-[60px] shadow-polaroid-sm"
            style={{ zIndex: i + 1 }}
          >
            <div className="relative aspect-[4/5] w-full overflow-hidden rounded-[2px]">
              <Image
                src={card.image}
                alt={card.caption}
                fill
                sizes="(max-width:640px) 85vw, 400px"
                className="object-cover"
              />
            </div>
            <div className="absolute bottom-0 left-0 flex w-full flex-col items-center pb-4">
              <span className="font-display text-3xl text-rose-dark">
                {card.caption}
              </span>
              <span className="font-sans text-[0.65rem] uppercase tracking-[0.3em] text-ink-light">
                {card.date}
              </span>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
