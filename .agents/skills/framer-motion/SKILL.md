---
name: framer-motion
description: Guidelines, patterns, and best practices for using Framer Motion with Next.js 16 App Router and React 19.
---

# Framer Motion in Next.js App Router

This skill provides patterns for declarative animations, gesture handling, and slide transitions using `framer-motion` in Next.js 16 App Router.

## Core Rules

1. **Client Boundary:** Any component using `motion.*` or `AnimatePresence` must declare `'use client'` at the top.
2. **AnimatePresence with Keys:** Ensure children inside `<AnimatePresence mode="wait">` have unique `key` props (e.g. `key={activeSlideId}`).
3. **Coexistence with GSAP:**
   - Use **Framer Motion** for interactive state toggles, carousels/sliders, hover physics, sheet/drawer modals, and gestures.
   - Use **GSAP** for scroll triggers, entrance sequences, and multi-timeline choreographies.
   - Do NOT apply both GSAP and Framer Motion transforms to the exact same DOM node simultaneously.

## Slide Transition Pattern (Directional Carousel)

```tsx
'use client';

import { motion, AnimatePresence } from 'framer-motion';

const slideVariants = {
  enter: (direction: number) => ({
    x: direction > 0 ? '100%' : '-100%',
    opacity: 0,
  }),
  center: {
    x: 0,
    opacity: 1,
    transition: {
      x: { type: 'spring', stiffness: 300, damping: 30 },
      opacity: { duration: 0.4 },
    },
  },
  exit: (direction: number) => ({
    x: direction < 0 ? '100%' : '-100%',
    opacity: 0,
    transition: {
      x: { type: 'spring', stiffness: 300, damping: 30 },
      opacity: { duration: 0.3 },
    },
  }),
};

export function Slider({ activeIndex, direction, currentSlide }: Props) {
  return (
    <div className="relative overflow-hidden">
      <AnimatePresence initial={false} custom={direction} mode="wait">
        <motion.div
          key={currentSlide.id}
          custom={direction}
          variants={slideVariants}
          initial="enter"
          animate="center"
          exit="exit"
        >
          {/* Slide Content */}
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
```

## Micro-Interactions & Hover Physics

```tsx
<motion.button
  whileHover={{ scale: 1.02, y: -1 }}
  whileTap={{ scale: 0.98 }}
  transition={{ type: 'spring', stiffness: 400, damping: 25 }}
>
  Action
</motion.button>
```
