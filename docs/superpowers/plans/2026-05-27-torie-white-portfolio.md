# Torie White Portfolio Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Transform the existing `animation-site` Vite + React scaffold into Torie White's personal portfolio: split portrait/title hero, statement, three real project entries, capabilities, resume CTA, and contact — keeping the dark editorial aesthetic intact.

**Architecture:** Single scrolling page. Reuses the existing animation stack (Lenis smooth scroll wired into GSAP's ticker, Three.js ambient hero scene, GSAP/ScrollTrigger reveals, Framer Motion entrance + hover). New content lives in self-contained section components composed top-down in `App.tsx`. Resume and headshot are static files served from `public/`.

**Tech Stack:** Vite 8, React 19, TypeScript, GSAP 3.15 + ScrollTrigger, Lenis 1.3, Three.js 0.184, Framer Motion 12. No new dependencies.

**Visual verification:** This project is a static visual UI. There are no unit tests. Each task ends with a manual verification step in the running dev server (already up at http://localhost:5173/) plus a git commit.

**Working directory:** `/Users/toriewhite/Documents/animation-site` — use absolute paths or `cd` into the project at the start of each task.

---

## File Structure

| File | Status after plan | Responsibility |
|---|---|---|
| `src/App.tsx` | rewritten | Top-level composition of all sections in order. |
| `src/lib/SmoothScroll.tsx` | unchanged | Lenis + GSAP ticker. |
| `src/lib/Scene.tsx` | tuned | Three.js scene — quieter (lower opacity, slower, no inner shape). |
| `src/components/Hero.tsx` | rewritten | Split layout: title left, portrait right. |
| `src/components/Portrait.tsx` | **new** | Headshot with filters and subtle scroll parallax. |
| `src/components/Marquee.tsx` | content swap | New word list. |
| `src/components/Statement.tsx` | **new** | Editorial bio paragraph. |
| `src/components/IndexList.tsx` | content swap | Three real project links with `<a>` tags. |
| `src/components/Cards.tsx` | content swap | Four capabilities. |
| `src/components/Dossier.tsx` | **new** | Resume CTA band. |
| `src/components/Contact.tsx` | **new** | Email + socials. |
| `src/index.css` | additive | New rules for portrait, statement, dossier, contact, hero split, reduced-motion. |
| `.gitignore` | **new** | Standard Vite ignore. |

---

## Task 1: Initialize git and commit current state

**Files:**
- Create: `/Users/toriewhite/Documents/animation-site/.gitignore`
- Modify: none

- [ ] **Step 1: Initialize the repo**

```bash
cd /Users/toriewhite/Documents/animation-site && git init -b main
```

Expected: `Initialized empty Git repository in ...`

- [ ] **Step 2: Write `.gitignore`**

```
node_modules
dist
.DS_Store
*.log
.vite
.env
.env.local
```

- [ ] **Step 3: Stage and commit current scaffold + spec**

```bash
cd /Users/toriewhite/Documents/animation-site && git add -A && git commit -m "chore: initial scaffold with animation demo and design spec"
```

Expected: a commit including all source files, `public/headshot.jpg`, and the spec under `docs/`.

---

## Task 2: Add CSS for the portfolio sections

**Files:**
- Modify: `/Users/toriewhite/Documents/animation-site/src/index.css`

These rules are additive — append to the existing stylesheet, do not rewrite. They support every new component built in later tasks. Verifying renders correctly only happens when paired with the components in later tasks.

- [ ] **Step 1: Append new rules**

Append the following to the end of `src/index.css`:

```css
/* ===== Hero split layout ===== */
.hero__split {
  display: grid;
  grid-template-columns: 1.05fr 0.95fr;
  gap: clamp(2rem, 5vw, 4rem);
  height: 100%;
  align-items: stretch;
}

.hero__left {
  display: grid;
  grid-template-rows: auto 1fr auto;
  height: 100%;
}

.hero__right {
  position: relative;
  height: 100%;
  display: flex;
  align-items: stretch;
  justify-content: center;
  min-height: 0;
}

.hero__tagline {
  font-family: var(--font-display);
  font-style: italic;
  font-weight: 300;
  font-size: clamp(1.1rem, 1.5vw, 1.5rem);
  color: var(--ink-dim);
  margin: 1.25rem 0 0;
  letter-spacing: -0.01em;
  max-width: 28ch;
}

/* ===== Portrait ===== */
.portrait {
  position: relative;
  width: 100%;
  height: 100%;
  overflow: hidden;
  border: 1px solid var(--line);
  will-change: transform;
}

.portrait__img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: center top;
  filter: grayscale(0.3) sepia(0.08) brightness(0.95) contrast(1.05);
  display: block;
}

.portrait__overlay {
  position: absolute;
  inset: 0;
  background:
    linear-gradient(to bottom, transparent 60%, rgba(10, 9, 8, 0.4) 100%),
    radial-gradient(ellipse at top right, rgba(194, 65, 12, 0.08), transparent 60%);
  pointer-events: none;
}

.portrait__caption {
  position: absolute;
  left: 1rem;
  bottom: 1rem;
  font-family: var(--font-mono);
  font-size: 10px;
  letter-spacing: 0.18em;
  text-transform: uppercase;
  color: var(--ink);
  background: rgba(10, 9, 8, 0.4);
  padding: 0.35rem 0.6rem;
  backdrop-filter: blur(8px);
}

/* ===== Statement ===== */
.statement {
  padding: clamp(6rem, 12vw, 10rem) var(--pad);
  max-width: var(--max);
  margin: 0 auto;
  display: grid;
  grid-template-columns: 1fr 2fr;
  gap: clamp(2rem, 6vw, 6rem);
  align-items: start;
}

.statement__body {
  font-family: var(--font-display);
  font-weight: 300;
  font-size: clamp(1.5rem, 2.4vw, 2.25rem);
  line-height: 1.25;
  letter-spacing: -0.01em;
  color: var(--ink);
  max-width: 32ch;
  margin: 0;
  font-variation-settings: "opsz" 144;
}

.statement__body em {
  font-style: italic;
  color: var(--accent);
}

/* ===== Index list as anchor ===== */
a.index__row {
  text-decoration: none;
  color: inherit;
  display: grid;
  grid-template-columns: 90px 1fr auto;
  align-items: baseline;
  gap: 2rem;
  padding: 2.5rem 0;
  border-top: 1px solid var(--line);
  transition: padding 400ms cubic-bezier(0.22, 1, 0.36, 1);
}
a.index__row:last-of-type { border-bottom: 1px solid var(--line); }
a.index__row:hover { padding-left: 1rem; }
a.index__row:hover .index__title em { color: var(--accent); }
a.index__row:hover .index__arrow { transform: translateX(6px); color: var(--accent); }

.index__arrow {
  font-family: var(--font-mono);
  color: var(--ink-dim);
  font-size: 14px;
  transition: transform 400ms ease, color 400ms ease;
  display: inline-block;
  margin-left: 0.5rem;
}

/* ===== Dossier ===== */
.dossier {
  padding: clamp(6rem, 14vw, 12rem) var(--pad);
  max-width: var(--max);
  margin: 0 auto;
  border-top: 1px solid var(--line);
  border-bottom: 1px solid var(--line);
  text-align: center;
}

.dossier__link {
  font-family: var(--font-display);
  font-style: italic;
  font-weight: 300;
  font-size: clamp(2.5rem, 8vw, 6rem);
  letter-spacing: -0.035em;
  line-height: 0.95;
  color: var(--ink);
  text-decoration: none;
  font-variation-settings: "opsz" 144;
  display: inline-flex;
  align-items: baseline;
  gap: 0.5rem;
  transition: color 300ms ease;
}

.dossier__link:hover { color: var(--accent); }

.dossier__arrow {
  display: inline-block;
  transition: transform 400ms cubic-bezier(0.22, 1, 0.36, 1);
}

.dossier__link:hover .dossier__arrow { transform: rotate(45deg); }

.dossier__caption {
  margin-top: 1.5rem;
  font-family: var(--font-mono);
  font-size: 11px;
  letter-spacing: 0.18em;
  text-transform: uppercase;
  color: var(--ink-dim);
}

/* ===== Contact ===== */
.contact {
  padding: clamp(6rem, 12vw, 10rem) var(--pad);
  max-width: var(--max);
  margin: 0 auto;
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 3rem;
  align-items: end;
}

.contact__email {
  font-family: var(--font-display);
  font-style: italic;
  font-weight: 300;
  font-size: clamp(1.75rem, 4vw, 3rem);
  letter-spacing: -0.02em;
  color: var(--ink);
  text-decoration: none;
  display: inline-block;
  border-bottom: 1px solid var(--line);
  padding-bottom: 0.5rem;
  transition: color 300ms ease, border-color 300ms ease;
  font-variation-settings: "opsz" 144;
}

.contact__email:hover {
  color: var(--accent);
  border-color: var(--accent);
}

.contact__socials {
  display: flex;
  flex-direction: column;
  gap: 0.85rem;
  font-family: var(--font-mono);
  font-size: 11px;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  justify-self: end;
}

.contact__socials a {
  color: var(--ink-dim);
  text-decoration: none;
  transition: color 200ms ease;
}

.contact__socials a:hover { color: var(--ink); }

/* ===== Reduced motion ===== */
@media (prefers-reduced-motion: reduce) {
  *,
  *::before,
  *::after {
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0.01ms !important;
  }
  .marquee__track { transform: none !important; }
}

/* ===== Responsive ===== */
@media (max-width: 900px) {
  .hero__split { grid-template-columns: 1fr; }
  .hero__right { display: none; }
  .statement { grid-template-columns: 1fr; }
  .contact { grid-template-columns: 1fr; }
  .contact__socials { justify-self: start; }
}
```

- [ ] **Step 2: Commit**

```bash
cd /Users/toriewhite/Documents/animation-site && git add src/index.css && git commit -m "feat(css): add rules for portfolio sections"
```

---

## Task 3: Create the Portrait component

**Files:**
- Create: `/Users/toriewhite/Documents/animation-site/src/components/Portrait.tsx`

- [ ] **Step 1: Write `Portrait.tsx`**

```tsx
import { useEffect, useRef } from "react";

export function Portrait() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    let raf = 0;
    const onScroll = () => {
      if (raf) return;
      raf = requestAnimationFrame(() => {
        const rect = el.getBoundingClientRect();
        const progress = 1 - rect.top / window.innerHeight;
        const y = Math.max(-20, Math.min(20, progress * 18));
        el.style.transform = `translate3d(0, ${y}px, 0)`;
        raf = 0;
      });
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => {
      window.removeEventListener("scroll", onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <div className="portrait" ref={ref}>
      <img
        className="portrait__img"
        src="/headshot.jpg"
        alt="Portrait of Torie White"
        loading="eager"
      />
      <div className="portrait__overlay" />
      <div className="portrait__caption">Torie White · 2026</div>
    </div>
  );
}
```

- [ ] **Step 2: Visual verify**

Open http://localhost:5173/ — Vite hot-reloads. The component is not yet wired into the page, so nothing visible changes yet. Confirm no console errors (open DevTools, refresh).

- [ ] **Step 3: Commit**

```bash
cd /Users/toriewhite/Documents/animation-site && git add src/components/Portrait.tsx && git commit -m "feat: add Portrait component with scroll parallax"
```

---

## Task 4: Rewrite Hero with split layout + Portrait + real content

**Files:**
- Modify (full rewrite): `/Users/toriewhite/Documents/animation-site/src/components/Hero.tsx`

- [ ] **Step 1: Replace `Hero.tsx`**

```tsx
import { motion } from "framer-motion";
import { Scene } from "../lib/Scene";
import { Portrait } from "./Portrait";

export function Hero() {
  return (
    <section className="hero">
      <Scene />
      <div className="hero__vignette" />
      <div className="hero__inner">
        <header className="topbar">
          <span className="topbar__mark">Torie White</span>
          <nav>
            <a href="#work" style={{ color: "inherit", textDecoration: "none" }}>Work</a>
            <a href="#about" style={{ color: "inherit", textDecoration: "none" }}>About</a>
            <a href="#dossier" style={{ color: "inherit", textDecoration: "none" }}>Dossier</a>
            <a href="#contact" style={{ color: "inherit", textDecoration: "none" }}>Contact</a>
          </nav>
          <span>Portfolio · MMXXVI</span>
        </header>

        <div className="hero__split">
          <div className="hero__left">
            <span />
            <motion.h1
              className="hero__title"
              initial={{ opacity: 0, y: 70 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1.4, ease: [0.22, 1, 0.36, 1], delay: 0.25 }}
            >
              Torie <em>White</em>
            </motion.h1>
            <motion.p
              className="hero__tagline"
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, delay: 0.8, ease: "easeOut" }}
            >
              Designer, developer &amp; maker working at the intersection of code, brand &amp; craft.
            </motion.p>
          </div>

          <motion.div
            className="hero__right"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.2, delay: 0.5, ease: [0.22, 1, 0.36, 1] }}
          >
            <Portrait />
          </motion.div>
        </div>

        <motion.div
          className="hero__meta"
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 1.3, ease: "easeOut" }}
        >
          <div>
            <strong>Early Career</strong>
            Design · Development · UX
          </div>
          <div>
            <strong>Open To</strong>
            On-staff, contract, and freelance opportunities
          </div>
          <div>
            <strong>
              <span className="arrow">↓</span>Scroll
            </strong>
            Begin
          </div>
        </motion.div>
      </div>
    </section>
  );
}
```

- [ ] **Step 2: Visual verify**

Open http://localhost:5173/. Confirm:
- Title now reads "Torie White" with italic burnt-umber on "White".
- Headshot is visible on the right side at full hero height.
- Nav links work as anchor links (won't scroll anywhere yet because targets don't exist — that's expected).
- No console errors.

- [ ] **Step 3: Commit**

```bash
cd /Users/toriewhite/Documents/animation-site && git add src/components/Hero.tsx && git commit -m "feat(hero): split layout with portrait and real content"
```

---

## Task 5: Tune Three.js scene (quieter ambient)

**Files:**
- Modify: `/Users/toriewhite/Documents/animation-site/src/lib/Scene.tsx`

- [ ] **Step 1: Replace `Scene.tsx`**

```tsx
import { useEffect, useRef } from "react";
import * as THREE from "three";

export function Scene() {
  const mountRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const mount = mountRef.current;
    if (!mount) return;

    const scene = new THREE.Scene();
    scene.fog = new THREE.Fog(0x0a0908, 4, 12);

    const camera = new THREE.PerspectiveCamera(
      42,
      mount.clientWidth / mount.clientHeight,
      0.1,
      100,
    );
    camera.position.z = 7;

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(mount.clientWidth, mount.clientHeight);
    renderer.setClearColor(0x000000, 0);
    mount.appendChild(renderer.domElement);

    const outerGeom = new THREE.IcosahedronGeometry(2.1, 1);
    const outerEdges = new THREE.EdgesGeometry(outerGeom);
    const outerWire = new THREE.LineSegments(
      outerEdges,
      new THREE.LineBasicMaterial({
        color: 0xe8e4dc,
        transparent: true,
        opacity: 0.22,
      }),
    );
    scene.add(outerWire);

    const particleCount = 500;
    const positions = new Float32Array(particleCount * 3);
    for (let i = 0; i < particleCount; i++) {
      const r = 3 + Math.random() * 3.5;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      positions[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      positions[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
      positions[i * 3 + 2] = r * Math.cos(phi);
    }
    const pGeom = new THREE.BufferGeometry();
    pGeom.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    const particles = new THREE.Points(
      pGeom,
      new THREE.PointsMaterial({
        color: 0xe8e4dc,
        size: 0.012,
        transparent: true,
        opacity: 0.4,
        sizeAttenuation: true,
      }),
    );
    scene.add(particles);

    const mouse = { x: 0, y: 0 };
    const onMouse = (e: MouseEvent) => {
      mouse.x = (e.clientX / window.innerWidth) * 2 - 1;
      mouse.y = (e.clientY / window.innerHeight) * 2 - 1;
    };
    window.addEventListener("mousemove", onMouse);

    let frame = 0;
    const clock = new THREE.Clock();
    const animate = () => {
      const t = clock.getElapsedTime();
      outerWire.rotation.x = t * 0.06;
      outerWire.rotation.y = t * 0.09;
      particles.rotation.y = t * 0.02;

      camera.position.x += (mouse.x * 0.4 - camera.position.x) * 0.03;
      camera.position.y += (-mouse.y * 0.25 - camera.position.y) * 0.03;
      camera.lookAt(0, 0, 0);

      renderer.render(scene, camera);
      frame = requestAnimationFrame(animate);
    };
    animate();

    const onResize = () => {
      const w = mount.clientWidth;
      const h = mount.clientHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener("resize", onResize);

    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("mousemove", onMouse);
      window.removeEventListener("resize", onResize);
      if (mount.contains(renderer.domElement)) {
        mount.removeChild(renderer.domElement);
      }
      renderer.dispose();
      outerGeom.dispose();
      outerEdges.dispose();
      pGeom.dispose();
    };
  }, []);

  return <div ref={mountRef} className="hero__canvas" />;
}
```

- [ ] **Step 2: Visual verify**

Reload http://localhost:5173/. The Three.js wireframe should now be much fainter (cream lines at ~22% opacity, no orange inner shape) and rotate noticeably slower. Particles are dimmer too. The portrait should be the visual focus.

- [ ] **Step 3: Commit**

```bash
cd /Users/toriewhite/Documents/animation-site && git add src/lib/Scene.tsx && git commit -m "tune(scene): quieter ambient layer, remove inner shape"
```

---

## Task 6: Update Marquee content

**Files:**
- Modify: `/Users/toriewhite/Documents/animation-site/src/components/Marquee.tsx`

- [ ] **Step 1: Replace the `words` constant**

In `src/components/Marquee.tsx`, replace the existing `words` array (line 4) with:

```tsx
const words = ["Designer", "Developer", "Maker", "Brand", "Code", "Craft", "Curious"];
```

Leave everything else in the file unchanged.

- [ ] **Step 2: Visual verify**

Reload http://localhost:5173/. The marquee under the hero should now scroll through Designer / Developer / Maker / Brand / Code / Craft / Curious with orange dot separators, looping continuously.

- [ ] **Step 3: Commit**

```bash
cd /Users/toriewhite/Documents/animation-site && git add src/components/Marquee.tsx && git commit -m "content(marquee): swap to portfolio-relevant words"
```

---

## Task 7: Create the Statement component

**Files:**
- Create: `/Users/toriewhite/Documents/animation-site/src/components/Statement.tsx`

- [ ] **Step 1: Write `Statement.tsx`**

```tsx
import { motion } from "framer-motion";

export function Statement() {
  return (
    <section className="statement" id="about">
      <div className="section-label">Statement</div>
      <motion.p
        className="statement__body"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-120px" }}
        transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
      >
        Torie White is a multi-disciplinary designer and developer building at the intersection of <em>code, brand &amp; craft</em>. Her work spans full-stack applications, client identity systems, and her own small-batch product brand. Currently open to design, front-end, and product roles — on staff or freelance.
      </motion.p>
    </section>
  );
}
```

- [ ] **Step 2: Visual verify** — deferred until Task 12 wires it into `App.tsx`. Confirm `tsc` is happy by waiting for Vite to recompile (check the dev server output in the terminal — should show "page reload" with no errors).

- [ ] **Step 3: Commit**

```bash
cd /Users/toriewhite/Documents/animation-site && git add src/components/Statement.tsx && git commit -m "feat: add Statement component with editorial bio"
```

---

## Task 8: Rewrite IndexList with real projects

**Files:**
- Modify (full rewrite): `/Users/toriewhite/Documents/animation-site/src/components/IndexList.tsx`

- [ ] **Step 1: Replace `IndexList.tsx`**

```tsx
import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const items = [
  {
    num: "01",
    first: "Veterinary Clinic",
    rest: "Management System",
    cat: "Application",
    url: "https://twhite42-pixel.github.io/Veterinary-Clinic-Management-System/index.html",
  },
  {
    num: "02",
    first: "Marshall",
    rest: "Axsom",
    cat: "Identity & Site",
    url: "https://moaxsom.github.io/MarshallAxsom/",
  },
  {
    num: "03",
    first: "Custom Glass",
    rest: "Tumblers",
    cat: "Brand & Storefront",
    url: "https://customglasstumblers.carrd.co/",
  },
];

export function IndexList() {
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const rows = gsap.utils.toArray<HTMLElement>(".index__row");
      rows.forEach((row) => {
        gsap.from(row, {
          y: 80,
          opacity: 0,
          duration: 1.1,
          ease: "power3.out",
          scrollTrigger: {
            trigger: row,
            start: "top 88%",
            toggleActions: "play none none reverse",
          },
        });
      });
    }, root);
    return () => ctx.revert();
  }, []);

  return (
    <section className="index" id="work" ref={root}>
      <div className="section-label">Selected Work</div>
      {items.map((item) => (
        <a
          className="index__row"
          key={item.num}
          href={item.url}
          target="_blank"
          rel="noopener noreferrer"
        >
          <span className="index__num">{item.num} / 03</span>
          <h2 className="index__title">
            {item.first} <em>{item.rest}</em>
          </h2>
          <span className="index__cat">
            {item.cat}
            <span className="index__arrow">↗</span>
          </span>
        </a>
      ))}
    </section>
  );
}
```

- [ ] **Step 2: Visual verify** — deferred until Task 12.

- [ ] **Step 3: Commit**

```bash
cd /Users/toriewhite/Documents/animation-site && git add src/components/IndexList.tsx && git commit -m "content(work): real projects as linked index rows"
```

---

## Task 9: Rewrite Cards with capabilities

**Files:**
- Modify: `/Users/toriewhite/Documents/animation-site/src/components/Cards.tsx`

- [ ] **Step 1: Replace the `cards` array and section label**

In `src/components/Cards.tsx`, replace the `cards` constant (lines 3–24) and the section's surrounding markup. Full file:

```tsx
import { motion } from "framer-motion";
import type { MouseEvent } from "react";

const cards = [
  {
    num: "A.",
    title: "Design",
    copy: "Visual systems, typography, layout, brand identity. Taste with structure behind it.",
  },
  {
    num: "B.",
    title: "Build",
    copy: "Front-end and full-stack — React, TypeScript, and the modern web platform end to end.",
  },
  {
    num: "C.",
    title: "Strategy",
    copy: "UX research, problem-framing, and information architecture. Asking the right questions first.",
  },
  {
    num: "D.",
    title: "Maker",
    copy: "Product, brand, packaging, the in-between work — running a small e-commerce label on the side.",
  },
];

export function Cards() {
  const onMove = (e: MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty("--mx", `${e.clientX - rect.left}px`);
    e.currentTarget.style.setProperty("--my", `${e.clientY - rect.top}px`);
  };

  return (
    <section className="cards">
      <div className="section-label">Capabilities — What I do</div>
      <div className="cards__grid">
        {cards.map((card, i) => (
          <motion.div
            key={card.num}
            className="card"
            onMouseMove={onMove}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{
              duration: 0.8,
              delay: i * 0.08,
              ease: [0.22, 1, 0.36, 1],
            }}
            whileHover={{ y: -4 }}
          >
            <span className="card__num">{card.num}</span>
            <div className="card__body">
              <h3 className="card__title">{card.title}</h3>
              <p className="card__copy">{card.copy}</p>
            </div>
            <span className="card__glow" />
          </motion.div>
        ))}
      </div>
    </section>
  );
}
```

- [ ] **Step 2: Visual verify** — deferred until Task 12.

- [ ] **Step 3: Commit**

```bash
cd /Users/toriewhite/Documents/animation-site && git add src/components/Cards.tsx && git commit -m "content(capabilities): four capability cards"
```

---

## Task 10: Create the Dossier component

**Files:**
- Create: `/Users/toriewhite/Documents/animation-site/src/components/Dossier.tsx`

- [ ] **Step 1: Write `Dossier.tsx`**

```tsx
import { motion } from "framer-motion";

export function Dossier() {
  return (
    <section className="dossier" id="dossier">
      <div className="section-label" style={{ justifyContent: "center" }}>
        Dossier — Resume
      </div>
      <motion.a
        className="dossier__link"
        href="/resume.pdf"
        target="_blank"
        rel="noopener noreferrer"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
      >
        Read the dossier
        <span className="dossier__arrow">↗</span>
      </motion.a>
      <div className="dossier__caption">
        PDF · Updated 2026 · Open in new tab
      </div>
    </section>
  );
}
```

- [ ] **Step 2: Note the fallback**

The link points to `/resume.pdf`. If Torie has only `/resume.docx` available, change the `href` to `/resume.docx` and the caption to `DOCX · Updated 2026`. Decision recorded here so the implementing engineer doesn't have to think about it: **default to `/resume.pdf`. Switch to `.docx` only if the PDF doesn't exist when shipping.**

- [ ] **Step 3: Commit**

```bash
cd /Users/toriewhite/Documents/animation-site && git add src/components/Dossier.tsx && git commit -m "feat: add Dossier resume CTA section"
```

---

## Task 11: Create the Contact component

**Files:**
- Create: `/Users/toriewhite/Documents/animation-site/src/components/Contact.tsx`

The email and social handles below are sensible defaults. Torie must edit the constants in this file before shipping.

- [ ] **Step 1: Write `Contact.tsx`**

```tsx
import { motion } from "framer-motion";

const EMAIL = "hello@toriewhite.studio";
const SOCIALS: { label: string; url: string }[] = [
  { label: "Instagram ↗", url: "https://instagram.com/toriewhitedesigns" },
  { label: "GitHub ↗", url: "https://github.com/twhite42-pixel" },
  { label: "LinkedIn ↗", url: "https://www.linkedin.com/in/torie-white" },
];

export function Contact() {
  return (
    <section className="contact" id="contact">
      <div>
        <div className="section-label">Contact</div>
        <motion.a
          className="contact__email"
          href={`mailto:${EMAIL}`}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
        >
          {EMAIL}
        </motion.a>
      </div>
      <div className="contact__socials">
        {SOCIALS.map((s) => (
          <a key={s.label} href={s.url} target="_blank" rel="noopener noreferrer">
            {s.label}
          </a>
        ))}
      </div>
    </section>
  );
}
```

- [ ] **Step 2: Visual verify** — deferred until Task 12.

- [ ] **Step 3: Commit**

```bash
cd /Users/toriewhite/Documents/animation-site && git add src/components/Contact.tsx && git commit -m "feat: add Contact section with email and socials"
```

---

## Task 12: Compose everything in App.tsx + update footer

**Files:**
- Modify (full rewrite): `/Users/toriewhite/Documents/animation-site/src/App.tsx`

- [ ] **Step 1: Replace `App.tsx`**

```tsx
import { SmoothScroll } from "./lib/SmoothScroll";
import { Hero } from "./components/Hero";
import { Marquee } from "./components/Marquee";
import { Statement } from "./components/Statement";
import { IndexList } from "./components/IndexList";
import { Cards } from "./components/Cards";
import { Dossier } from "./components/Dossier";
import { Contact } from "./components/Contact";

export default function App() {
  return (
    <div className="page">
      <SmoothScroll />
      <Hero />
      <Marquee />
      <Statement />
      <IndexList />
      <Cards />
      <Dossier />
      <Contact />
      <footer className="foot">
        <div className="foot__big">
          Let's build <span>something</span>.
        </div>
        <div>© Torie White — MMXXVI</div>
        <div className="foot__right">Built with Vite, GSAP, Three.js &amp; care</div>
      </footer>
    </div>
  );
}
```

- [ ] **Step 2: Full visual verify**

Open http://localhost:5173/. Scroll the entire page top to bottom. Confirm in order:

1. **Hero:** Split layout. "Torie White" big serif on the left, headshot on the right. Topbar shows the four nav links. Three.js wireframe is faint behind it all. Meta strip at the bottom reads "Early Career · Open To · Scroll Begin".
2. **Marquee:** Designer / Developer / Maker / Brand / Code / Craft / Curious looping.
3. **Statement:** Two-column layout with "Statement" label and a serif bio paragraph.
4. **Selected Work:** Three rows — Veterinary, Marshall Axsom, Custom Glass Tumblers — each fades in on scroll. Hover indents the row and changes the italic word to orange. Clicking opens the live project in a new tab.
5. **Capabilities:** Four cards — Design, Build, Strategy, Maker. Cursor-following glow on hover.
6. **Dossier:** Centered "Read the dossier ↗". Clicking opens `/resume.pdf` (will 404 if PDF not yet placed — expected).
7. **Contact:** Big italic email + three social links stacked on the right.
8. **Footer:** "Let's build something." big italic, with "something" in burnt-umber.

Open DevTools console. Confirm zero errors.

- [ ] **Step 3: Commit**

```bash
cd /Users/toriewhite/Documents/animation-site && git add src/App.tsx && git commit -m "feat(app): compose portfolio sections + footer"
```

---

## Task 13: Run a full type-check and production build

**Files:** none modified — verification only.

- [ ] **Step 1: Typecheck**

```bash
cd /Users/toriewhite/Documents/animation-site && npx tsc --noEmit -p tsconfig.app.json
```

Expected: exits silently with code 0 (no output).

- [ ] **Step 2: Production build**

```bash
cd /Users/toriewhite/Documents/animation-site && npm run build
```

Expected: `✓ built in <time>` and a `dist/` directory. The >500kB chunk warning is expected (Three.js) and not a failure.

- [ ] **Step 3: Preview the production build**

Run in a separate terminal (or stop dev server first):

```bash
cd /Users/toriewhite/Documents/animation-site && npm run preview
```

Open the printed local URL (usually http://localhost:4173/). Re-do the visual walkthrough from Task 12. Confirm zero console errors and that the production bundle behaves identically to dev.

- [ ] **Step 4: Stop preview server with Ctrl-C** and restart dev server if you want HMR back:

```bash
cd /Users/toriewhite/Documents/animation-site && npm run dev
```

---

## Task 14: Final polish + content handoff checklist

**Files:** modified per checklist below.

This is a non-coding wrap-up step that the engineer hands back to Torie.

- [ ] **Step 1: Edit `src/components/Contact.tsx`** to use Torie's real email and verified social URLs. Update the three constants at the top of the file. If she doesn't have one of the platforms, remove that entry from the `SOCIALS` array.

- [ ] **Step 2: Confirm `public/headshot.jpg` exists.**

```bash
ls -la /Users/toriewhite/Documents/animation-site/public/headshot.jpg
```

Expected: file exists, ~1.4MB.

- [ ] **Step 3: Confirm resume file exists.**

```bash
ls -la /Users/toriewhite/Documents/animation-site/public/resume.pdf /Users/toriewhite/Documents/animation-site/public/resume.docx 2>&1
```

If `resume.pdf` is missing but `resume.docx` exists: edit `src/components/Dossier.tsx` and change `href="/resume.pdf"` to `href="/resume.docx"`, plus update the caption from "PDF" to "DOCX".

If both are missing: drop a clean PDF into `public/resume.pdf` (or use the fallback above).

- [ ] **Step 4: Bio sign-off.** Re-read the paragraph in `src/components/Statement.tsx`. If Torie wants different wording, edit the JSX between `<motion.p>` and `</motion.p>`. The `<em>` tag highlights the italic burnt-umber phrase.

- [ ] **Step 5: Commit content changes**

```bash
cd /Users/toriewhite/Documents/animation-site && git add -A && git commit -m "content: finalize email, socials, bio, and resume link"
```

- [ ] **Step 6: Final check**

```bash
cd /Users/toriewhite/Documents/animation-site && npm run build
```

If it builds clean, the portfolio is ready to deploy (e.g., Vercel, Netlify, GitHub Pages — out of scope for this plan).

---

## Self-review checklist (for the implementing engineer or the brainstorming author)

- Spec section 1 (Hero) → Tasks 3, 4, 5.
- Spec section 2 (Marquee) → Task 6.
- Spec section 3 (Statement) → Task 7.
- Spec section 4 (Selected Work) → Task 8.
- Spec section 5 (Capabilities) → Task 9.
- Spec section 6 (Dossier) → Task 10.
- Spec section 7 (Contact) → Task 11.
- Spec section 8 (Footer) → Task 12 (footer JSX).
- Accessibility: semantic landmarks present (`<section>`, `<header>`, `<footer>`, `<h1>`, `<h2>`, `<h3>`); alt text on portrait; `prefers-reduced-motion` rules in CSS Task 2.
- Resume fallback handled in Task 10 + Task 14.
- All external links use `target="_blank"` + `rel="noopener noreferrer"`.
- Type names consistent: `Hero`, `Portrait`, `Marquee`, `Statement`, `IndexList`, `Cards`, `Dossier`, `Contact`. No renames across tasks.
- CSS class names referenced in components are all defined in Task 2 plus the pre-existing `index.css` rules (`.hero`, `.hero__inner`, `.hero__title`, `.hero__meta`, `.topbar`, `.marquee`, `.index`, `.section-label`, `.cards`, `.card`, `.foot`, etc.).
