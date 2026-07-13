# Phase 1 — Reverse-Engineering Analysis

**Reference:** https://invifest-demo.vercel.app/

> Extracted by inspecting the shipped production bundles:
> `index.html` (shell), `assets/index-*.css` (29 KB), `assets/index-*.js` (560 KB).
> The site is a **client-rendered SPA**, so all values below are read from the
> real compiled stylesheet and JS, not approximated.

---

## 0. Tech stack detected

| Concern | Reference uses | Notes |
|---|---|---|
| Framework | **React + Vite** (SPA, `#root`, `type=module`) | Not Next/SSR |
| Scroll animation | **GSAP + ScrollTrigger** (57 / 30 hits) | pinning, scrubbing, sequence |
| Confetti | **canvas-confetti** (8 hits) | success / celebration bursts |
| Phone field | **react-phone-number-input** (`PhoneInput`, 18 hits) | intl flag dropdown |
| No | framer-motion, lenis, embla, swiper | — |
| Fonts | Google Fonts + 1 self-hosted TTF (`/fonts/Distrela.ttf`) | |

> **Phase 2 mapping:** the brief requires Next 15 + Framer Motion. I rebuild the
> same visuals/interactions with Framer Motion for component motion and keep
> **GSAP + ScrollTrigger** for the pinned "Our Story" polaroid scrub (that
> effect is genuinely GSAP-shaped). `Distrela` (a paid display face) cannot be
> extracted, so it is recreated with **Italianno / Tangerine** (near-identical
> elegant script), per the "recreate assets you can't extract" rule.

---

## 1. Format & page hierarchy

This is a **mobile-first, single-column "digital invitation"** (portrait), not a
wide desktop wedding site. Key body rules:

```
body { background:#fdfbf7; color:#2c2a29; font-family:"Cormorant Garamond",serif;
       -webkit-font-smoothing:antialiased; user-select:none; -webkit-touch-callout:none;
       overflow-x:clip; scrollbar-width:none; } /* hidden scrollbar */
```

- **No navbar / no menu** (0 nav/header selectors). Navigation is pure vertical scroll.
- Content is centered in narrow cards; recurring `max-width`s: **380 / 400 / 420 / 460 / 580 / 620 / 900 px**.
- `user-select:none` + hidden scrollbars → feels like a native app.

**Section order (top → bottom):**

1. **Entry Gate** — locked full-screen cover, `z-index:9999`, bg `#0a0506`, `cursor:pointer`, tap to open; adds `no-scroll` to body while locked.
2. **Intro reveal** — `video-intro` `z-index:10000`, bg `#000`; a **frame image sequence** (`frame-001.jpg …`) drawn to `<canvas>` (`getContext`/`drawImage`/`requestAnimationFrame`), with `frame-001.jpg` as static fallback + a `scroll-indicator` that fades in after 1.5 s.
3. **Hero** — glassy `hero-card`.
4. **Countdown** — `cd-card` + a **scratch-to-reveal** date card (`<canvas>` scratch).
5. **Our Story** — GSAP **pinned** polaroid stack (`story-pin-wrapper`, `sticky-*`).
6. **Events** — "The Celebrations Unfold": invite-frame cards w/ dress code + directions.
7. **Memories** — polaroid photo stack (`native-polaroid`, `sticky-polaroid`).
8. **RSVP** — "Join the Celebration": intl phone input + attending.
9. **Venue** — framed venue image + "GET DIRECTIONS".
10. **Footer** — "Thank You!" + couple display name + "Warm regards,".
- **Floating WhatsApp CTA** (fixed bottom-left) + **background music** toggle + twinkling **particles**.

---

## 2. Typography

Google import:
`Cormorant Garamond` (300/400/600 + italics), `Tenor Sans`, `Italianno`,
`Tangerine:700`, `Playfair Display`. Self-hosted `Distrela` (`@font-face`, ttf, weight 400).

| Token | Stack | Used for |
|---|---|---|
| `--font-body` | **"Cormorant Garamond", Georgia, serif** | default text, countdown numbers |
| `--font-display` | **"Distrela","Italianno",cursive** | couple names, section headings |
| `--font-sans` | **"Tenor Sans", sans-serif** | eyebrow labels, buttons (uppercase, tracked) |
| `--font-script` | **"Italianno", cursive** | script accents |

Measured type scale (`clamp(min, vw, max)`):

| Element | Font | Size |
|---|---|---|
| `.couple-name` | display | `clamp(2.5rem, 12vw, 5rem)`, weight 400, lh 1.35, letter-spacing .02em |
| `.sec-heading` | display | `clamp(2.8rem, 9vw, 4.5rem)`, lh 1.1, color `--sage-dark` |
| `.sec-label` | sans | `.75rem`, uppercase, **letter-spacing .4em**, color `--gold` |
| `.cd-num` | body | `clamp(2.6rem, 9vw, 3.4rem)`, weight **300**, lh 1 |
| `.cd-script` | display | `2.2rem`, color `--sage-dark` |
| `.cd-quote` | body | `1.15rem`, italic, lh 1.65, color `--text-mid` |
| `.god-quote` | body | `1.05rem`, italic, lh 1.5, color `--sage-deep`, max-w 90% |
| `.footer-name` | display | `clamp(3.5rem, 10vw, 5rem)`, color `--gold-light` |

---

## 3. Color system (exact)

```
/* creams / surface */
--cream:#fdfbf7  --cream-2:#faf5f0  --cream-3:#f2eae1  --border:#f0e5db  --white:#fff
/* rose (primary) */
--sage:#e2b4b1  --sage-light:#f7dcda  --sage-pale:#fff9f8
--sage-dark:#ba7a76  --sage-deep:#8a4f4c  --sage-border:#eac9c7
--primary-rgb:226,180,177  --primary-dark-rgb:186,122,118  --primary-deep-rgb:138,79,76
/* gold (accent) */
--gold:#d4af37  --gold-light:#e8ce73  --gold-pale:#f7efc8  --accent-rgb:212,175,55
/* text */
--text-dark:#2c2a29  --text-mid:#5a5552  --text-light:#8c8480
/* utility */
whatsapp:#25d366 / #128c7e   gate:#0a0506   intro:#000
```

Note: the palette is **rose-pink + champagne-gold on warm cream** (not the maroon
I used in the first pass). "sage" here is a variable misnomer — the values are dusty rose.

---

## 4. Radii · shadows · gradients

**Radii:** cards `2.2rem` (hero, countdown), `1.5rem` (venue), pills `3rem`/`9999px`,
polaroids `4–6px`, small `2px/4px/6px/16px`.

**Shadows:**
```
--shadow-sm:0 8px 24px #8a4f4c0f
--shadow-md:0 16px 48px -8px #8a4f4c24
--shadow   :0 24px 64px -12px #8a4f4c1f
hero-card  :var(--shadow), 0 0 0 4px rgba(226,180,177,.15) inset
polaroid   :0 20px 40px #00000026, 0 1px 3px #0000001a
story-polaroid:0 15px 35px #0000001a, 0 5px 15px #0000000d
whatsapp   :0 8px 32px #25d36666, inset 0 2px 4px #ffffff80
```

**Gradients:**
```
radial (page top): ellipse 120% 80% at 50% 0%, rgba(226,180,177,·) → transparent
radial (vignette): at 50% 60%, transparent 30% → #0a050666 100%
whatsapp cta     : linear 135deg #25d366,#128c7e,#25d366  (200% bg, animated)
shimmer sweep    : linear 90deg #fff0,#fff9 50%,#fff0
divider          : linear to right, transparent → sage-light → transparent
```

---

## 5. Animation & easing catalogue

**Keyframes (verbatim):**
```
float      : 0/100% translateY(0); 50% translateY(-8px)          /* 4s ease-in-out inf */
floatCard  : (card bob)                                          /* 4s ease-in-out inf */
twinkle    : 0/100% opacity0 scale.5; 50% opacity.8 scale1.2     /* var --dur ease inf */
shimmer    : to { background-position:200% }                     /* 4.5s linear inf */
bounce     : 0/20/50/80% 0; 40% -8px; 60% -4px                   /* 2s inf */
wiggle     : rotate keyframe chain ±3deg→0                        /* 1.8s ease inf */
spin       : 0→360deg
fadeIn / fadeInUp / scaleIn                                       /* entrance */
ctaPulse + ctaShimmer + ctaSheen                                 /* whatsapp button */
drawCheck  : SVG check stroke draw                                /* rsvp success */
hint-breathe: opacity .55→.95, y 0→-3px                          /* 3.6s scratch hint */
```

**Easings used:** `cubic-bezier(.25,.46,.45,.94)` (easeOutQuad, ~.2s micro-interactions),
`cubic-bezier(.175,.885,.32,1.275)` (back-out, .4s on hover lift/press).
**Transition durations:** `.1s / .2s / .3s / .4s / .5s / .8s / 2s`.

**Scroll animations (GSAP ScrollTrigger):**
- "Our Story": section **pinned**, polaroids enter from `translateY(120vh)` and are
  scrubbed into a stack as you scroll.
- Intro: canvas frame index driven by scroll / rAF.
- `.reveal` elements fade/scale in on enter.

**Hover/press micro-interactions:** buttons lift with back-out easing + shadow grow;
`.btn-micro`; WhatsApp CTA pulses + shimmers continuously.

---

## 6. Component specifics

- **Hero card:** `backdrop-filter:blur(18px)`, bg `#fdfbf7ed`, border `1px rgba(212,175,55,.32)`,
  `box-shadow:var(--shadow), inset 0 0 0 4px rgba(226,180,177,.15)`, radius `2.2rem`,
  padding `clamp(1.5–2rem) clamp(1.75–2.5rem)`, max-width **620px**, corner ornaments (`hero-corner`).
- **Countdown card:** white, border `--border`, radius `2.2rem`, padding `3rem 2rem`, max-w **460px**;
  4-col grid gap `.6rem`; numbers Cormorant weight 300. Plus scratch-canvas date reveal
  (hint text "Scratch below to reveal our wedding date", breathing "SCRATCH" label).
- **Story polaroid:** white, radius `4px`, `85vw`/max **400px**, padding `15px 15px 60px` (caption lip),
  shadow `0 15px 35px …`. `polaroid-card`: `340px`, enters `translateY(120vh)`, `will-change:transform`.
- **Event card:** invite frame with bg image + overlay + title + time + venue + **dress code**
  (dashed `1px #c8a06e4d` divider, colour dots + names + note) + **GET DIRECTIONS** button.
- **Venue card:** white, border `--sage-border`, radius `1.5rem`, padding `2.5rem 2rem`, max-w 460px,
  framed image, directions button.
- **Footer:** "Thank You!", display name `--gold-light` clamp 3.5–5rem, message, "Warm regards,".
- **Floating WhatsApp CTA:** fixed `bottom:28px left:28px`, green gradient pill, radius 3rem,
  padding `.85rem 1.7rem`, font Tenor Sans .85rem/700, letter-spacing .1em, pulse+shimmer.
- **Particles:** `.particle` twinkle, randomized `--dur`/`--delay`.

---

## 7. Responsive behaviour

Because layout is `vw`-clamped single-column, it scales fluidly from **mobile → tablet
→ desktop**: cards keep their `max-width` and center; type uses `clamp()` so it never
overflows. Desktop simply shows the same invitation centered on a cream field with the
radial rose glow at the top. No separate desktop layout / no multi-column breakpoints.

---

## 8. Content model (recreated, original copy)

The demo ships a specific real couple's details. For the rebuild I keep the **identical
structure & tone** but author **original placeholder content** (couple, parents, quotes,
events incl. dress codes, venue, memories), all editable from `data/wedding.ts`.
