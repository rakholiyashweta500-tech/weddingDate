# Wedding Invitation — reverse-engineered recreation

A pixel-faithful, original-code recreation of the **Invifest demo**
(https://invifest-demo.vercel.app/) — a mobile-first, single-column "digital
invitation". Built from scratch after a full bundle analysis (see
[`ANALYSIS.md`](./ANALYSIS.md)).

## Tech stack

- **Next.js 15** (App Router) + **TypeScript**
- **Tailwind CSS** — tokens transcribed 1:1 from the reference stylesheet
- **Framer Motion** — component motion, reveals, gate/intro choreography
- **GSAP + ScrollTrigger** — the pinned "Our Story" polaroid scrub
- **canvas-confetti** — scratch-reveal + RSVP celebration
- **react-phone-number-input** — international RSVP phone field (as in the original)
- **next/font** — Cormorant Garamond, Tenor Sans, Italianno

## What was matched to the reference

| Aspect | Value |
|---|---|
| Palette | cream `#fdfbf7`, rose `#e2b4b1`→`#8a4f4c`, gold `#d4af37`, WhatsApp green |
| Fonts | body **Cormorant Garamond**, display **Italianno** (recreates paid "Distrela"), labels **Tenor Sans** |
| Radii | cards `2.2rem`, venue `1.5rem`, pills `3rem`, polaroids `4–6px` |
| Shadows | `--shadow*` (rose-tinted), polaroid stacks |
| Easing | `cubic-bezier(.25,.46,.45,.94)`, back-out `(.175,.885,.32,1.275)` |
| Keyframes | float, twinkle, shimmer, cta pulse/shimmer, hint-breathe, wiggle |
| Layout | single narrow column, `clamp()` type, hidden scrollbar, `user-select:none` |

## Sections (matching order)

Entry Gate → cinematic Intro reveal → Hero glass card → Countdown +
scratch-to-reveal date → **GSAP-pinned Our Story polaroids** → Events (dress
code + directions) → Memories → RSVP (intl phone) → Venue + map → Footer, with a
floating WhatsApp CTA, background-music toggle and twinkling particles.

## Recreated assets

The original streams a hosted image **frame sequence** to `<canvas>` for its
intro and ships a paid **Distrela** display font — neither is extractable, so
both are recreated (a CSS/Framer curtain reveal; Italianno/Tangerine display
type), per the brief.

## Getting started

```bash
npm install
npm run dev      # http://localhost:3000
npm run build
npm start
```

All content lives in **`data/wedding.ts`** (original placeholder copy — the
reference's real couple details were **not** copied).

The RSVP handler logs to the console — wire `onSubmit` in
[`components/RSVP.tsx`](./components/RSVP.tsx) to your API/service to persist.
