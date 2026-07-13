"use client";

import { useEffect, useState } from "react";
import type { TimeLeft } from "@/types";

function calculate(target: number): TimeLeft {
  const now = Date.now();
  const diff = target - now;

  if (diff <= 0) {
    return { days: 0, hours: 0, minutes: 0, seconds: 0, isPast: true };
  }

  return {
    days: Math.floor(diff / (1000 * 60 * 60 * 24)),
    hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
    minutes: Math.floor((diff / (1000 * 60)) % 60),
    seconds: Math.floor((diff / 1000) % 60),
    isPast: false,
  };
}

export function useCountdown(targetDate: string): TimeLeft {
  const target = new Date(targetDate).getTime();
  // Start null-safe with a deterministic value to avoid hydration mismatch.
  const [timeLeft, setTimeLeft] = useState<TimeLeft>({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
    isPast: false,
  });

  useEffect(() => {
    setTimeLeft(calculate(target));
    const id = setInterval(() => setTimeLeft(calculate(target)), 1000);
    return () => clearInterval(id);
  }, [target]);

  return timeLeft;
}
