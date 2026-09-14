---
name: gsap-animations
description: Comprehensive best practices, patterns, and guidelines for using GSAP and ScrollTrigger with Next.js 16 App Router and React 19.
---

# GSAP Animations in Next.js App Router

This skill provides verified patterns and best practices for building high-performance animations with GSAP (`gsap` and `@gsap/react`) in Next.js 16 App Router.

## Core Rules

1. **Client Components Only:** Any component using GSAP or `@gsap/react` MUST have `'use client'` at the top.
2. **Use `useGSAP` hook:** Always use `useGSAP` from `@gsap/react` instead of `useEffect`. It handles automatic cleanup on unmount and prevents double-invoking issues in React 19 Strict Mode.
3. **Always Scope Selectors:** Always pass `{ scope: containerRef }` to `useGSAP` to constrain selector queries to the current component.
4. **Register Plugins Outside Components:** Call `gsap.registerPlugin(ScrollTrigger, useGSAP)` at the top of the file, outside the component function.
5. **Initial Hidden State:** Set the initial hidden state in Tailwind (e.g. `opacity-0`) and animate `to` the visible state to avoid flash of un-animated content (FOUC).
6. **Pre-fers Reduced Motion:** Always wrap animations in `gsap.matchMedia()` with a `(prefers-reduced-motion: reduce)` condition.

## Standard Pattern

```tsx
'use client';

import { useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';

gsap.registerPlugin(ScrollTrigger, useGSAP);

export function AnimatedSection({ children }: { children: React.ReactNode }) {
  const container = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add('(prefers-reduced-motion: no-preference)', () => {
        gsap.to('[data-animate]', {
          opacity: 1,
          y: 0,
          duration: 0.8,
          stagger: 0.1,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: container.current,
            start: 'top 85%',
            once: true,
          },
        });
      });

      mm.add('(prefers-reduced-motion: reduce)', () => {
        gsap.set('[data-animate]', { opacity: 1, y: 0 });
      });

      return () => mm.revert();
    },
    { scope: container }
  );

  return (
    <div ref={container}>
      {children}
    </div>
  );
}
```

## Refreshing on Route Change

```tsx
'use client';

import { useEffect } from 'react';
import { usePathname } from 'next/navigation';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

export function ScrollRefresh() {
  const pathname = usePathname();

  useEffect(() => {
    ScrollTrigger.refresh();
  }, [pathname]);

  return null;
}
```
