"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

interface Props {
  children: React.ReactNode;
  onRevealed?: () => void;
  className?: string;
  hint?: string;
}

/**
 * Canvas scratch-to-reveal, matching the reference's date card.
 * A gold foil covers the content; the user rubs it away to reveal what's below.
 */
export default function ScratchCard({
  children,
  onRevealed,
  className,
  hint = "Scratch to reveal",
}: Props) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const wrapRef = useRef<HTMLDivElement>(null);
  const drawing = useRef(false);
  const [revealed, setRevealed] = useState(false);

  const paintFoil = useCallback((ctx: CanvasRenderingContext2D, w: number, h: number) => {
    const grad = ctx.createLinearGradient(0, 0, w, h);
    grad.addColorStop(0, "#d4af37");
    grad.addColorStop(0.5, "#f7efc8");
    grad.addColorStop(1, "#e8ce73");
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, w, h);
    ctx.globalCompositeOperation = "destination-out";
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    const wrap = wrapRef.current;
    if (!canvas || !wrap) return;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const rect = wrap.getBoundingClientRect();
    canvas.width = rect.width * dpr;
    canvas.height = rect.height * dpr;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    ctx.scale(dpr, dpr);
    paintFoil(ctx, rect.width, rect.height);
  }, [paintFoil]);

  const scratchAt = (clientX: number, clientY: number) => {
    const canvas = canvasRef.current;
    if (!canvas || revealed) return;
    const ctx = canvas.getContext("2d");
    const rect = canvas.getBoundingClientRect();
    if (!ctx) return;
    const x = clientX - rect.left;
    const y = clientY - rect.top;
    ctx.beginPath();
    ctx.arc(x, y, 26, 0, Math.PI * 2);
    ctx.fill();
    checkCleared(ctx, rect.width, rect.height);
  };

  const checkCleared = (
    ctx: CanvasRenderingContext2D,
    w: number,
    h: number
  ) => {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const { data } = ctx.getImageData(0, 0, w * dpr, h * dpr);
    let clear = 0;
    for (let i = 3; i < data.length; i += 40) if (data[i] === 0) clear++;
    const ratio = clear / (data.length / 40);
    if (ratio > 0.55 && !revealed) {
      setRevealed(true);
      onRevealed?.();
    }
  };

  const pointer = (e: React.PointerEvent) => {
    if (!drawing.current) return;
    scratchAt(e.clientX, e.clientY);
  };

  return (
    <div
      ref={wrapRef}
      className={cn(
        "relative select-none overflow-hidden rounded-2xl",
        className
      )}
    >
      <div className="relative z-0">{children}</div>
      {!revealed && (
        <>
          <canvas
            ref={canvasRef}
            className="absolute inset-0 z-10 h-full w-full cursor-grab touch-none"
            onPointerDown={(e) => {
              drawing.current = true;
              (e.target as Element).setPointerCapture(e.pointerId);
              scratchAt(e.clientX, e.clientY);
            }}
            onPointerMove={pointer}
            onPointerUp={() => (drawing.current = false)}
            onPointerLeave={() => (drawing.current = false)}
          />
          <div className="pointer-events-none absolute inset-x-0 bottom-2 z-20 flex justify-center px-1">
            <motion.span
              className="font-sans text-[0.6rem] uppercase tracking-[0.25em] text-rose-deep/80"
              animate={{ opacity: [0.55, 0.95, 0.55], y: [0, -3, 0] }}
              transition={{ duration: 3.6, repeat: Infinity, ease: "easeInOut" }}
            >
              {hint}
            </motion.span>
          </div>
        </>
      )}
    </div>
  );
}
