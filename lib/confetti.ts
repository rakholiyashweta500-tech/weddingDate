import confetti from "canvas-confetti";

const COLORS = ["#d4af37", "#e8ce73", "#f7efc8", "#e2b4b1", "#ba7a76"];

/** Celebratory burst from both bottom corners. */
export function celebrate() {
  const end = Date.now() + 1200;

  const frame = () => {
    confetti({
      particleCount: 4,
      angle: 60,
      spread: 60,
      origin: { x: 0, y: 0.9 },
      colors: COLORS,
      scalar: 1.1,
    });
    confetti({
      particleCount: 4,
      angle: 120,
      spread: 60,
      origin: { x: 1, y: 0.9 },
      colors: COLORS,
      scalar: 1.1,
    });
    if (Date.now() < end) requestAnimationFrame(frame);
  };
  frame();

  // Center pop
  confetti({
    particleCount: 120,
    spread: 90,
    startVelocity: 45,
    origin: { y: 0.6 },
    colors: COLORS,
  });
}

/** Gentle falling petals burst used on success. */
export function successBurst() {
  confetti({
    particleCount: 80,
    spread: 100,
    startVelocity: 35,
    origin: { y: 0.4 },
    colors: COLORS,
    ticks: 200,
  });
}

/**
 * Grand multi-stage celebration for the scratch-to-reveal.
 * Layers: an opening double pop, continuous side-cannons + random fireworks,
 * a heart burst, and a slow gold/rose shower from the top.
 */
export function grandCelebration() {
  const duration = 2800;
  const end = Date.now() + duration;

  // 1. Opening pop from the centre
  confetti({
    particleCount: 160,
    spread: 120,
    startVelocity: 48,
    origin: { y: 0.55 },
    colors: COLORS,
    scalar: 1.15,
  });

  // 2. Heart-shaped burst (canvas-confetti built-in shape)
  const heart = confetti.shapeFromText
    ? confetti.shapeFromText({ text: "❤", scalar: 2 })
    : undefined;
  confetti({
    particleCount: 40,
    spread: 100,
    startVelocity: 40,
    origin: { y: 0.5 },
    colors: ["#e2b4b1", "#ba7a76", "#8a4f4c"],
    ...(heart ? { shapes: [heart], scalar: 2 } : {}),
  });

  // 3. Continuous loop: dual side-cannons + a random firework
  const frame = () => {
    confetti({
      particleCount: 5,
      angle: 60,
      spread: 65,
      startVelocity: 55,
      origin: { x: 0, y: 0.9 },
      colors: COLORS,
    });
    confetti({
      particleCount: 5,
      angle: 120,
      spread: 65,
      startVelocity: 55,
      origin: { x: 1, y: 0.9 },
      colors: COLORS,
    });

    // occasional firework somewhere in the upper area
    if (Math.random() < 0.25) {
      confetti({
        particleCount: 60,
        spread: 360,
        startVelocity: 30,
        ticks: 90,
        gravity: 0.9,
        decay: 0.92,
        origin: { x: 0.2 + Math.random() * 0.6, y: 0.2 + Math.random() * 0.3 },
        colors: COLORS,
        scalar: 0.9,
      });
    }

    if (Date.now() < end) requestAnimationFrame(frame);
  };
  frame();

  // 4. Slow gold shower drifting down from the top
  const shower = () => {
    confetti({
      particleCount: 3,
      angle: 90,
      spread: 180,
      startVelocity: 0,
      gravity: 0.45,
      ticks: 260,
      origin: { x: Math.random(), y: -0.1 },
      colors: ["#d4af37", "#e8ce73", "#f7efc8"],
      scalar: 1.1,
    });
    if (Date.now() < end + 600) requestAnimationFrame(shower);
  };
  shower();
}
