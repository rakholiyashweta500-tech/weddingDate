"use client";

import { useEffect, useState } from "react";

interface Particle {
  id: number;
  left: number;
  top: number;
  size: number;
  dur: number;
  delay: number;
}

/** Twinkling gold sparkles — recreates the reference .particle / twinkle layer. */
export default function Particles() {
  const [items, setItems] = useState<Particle[]>([]);

  useEffect(() => {
    const count = window.innerWidth < 640 ? 22 : 40;
    setItems(
      Array.from({ length: count }, (_, i) => ({
        id: i,
        left: Math.random() * 100,
        top: Math.random() * 100,
        size: 2 + Math.random() * 4,
        dur: 2.5 + Math.random() * 3.5,
        delay: Math.random() * 4,
      }))
    );
  }, []);

  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 z-[1] overflow-hidden">
      {items.map((p) => (
        <span
          key={p.id}
          className="animate-twinkle absolute rounded-full bg-gold"
          style={
            {
              left: `${p.left}%`,
              top: `${p.top}%`,
              width: p.size,
              height: p.size,
              boxShadow: "0 0 6px rgba(212,175,55,0.7)",
              "--dur": `${p.dur}s`,
              "--delay": `${p.delay}s`,
            } as React.CSSProperties
          }
        />
      ))}
    </div>
  );
}
