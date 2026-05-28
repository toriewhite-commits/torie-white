# Torie White Portfolio — Design Spec

**Date:** 2026-05-27
**Owner:** Torie White
**Project path:** `~/Documents/animation-site`
**Status:** Approved design, ready for implementation plan

---

## Goal

A personal portfolio website that positions Torie White as a multi-disciplinary, early-career designer / developer / UX practitioner. The site must look impressive enough that recruiters and hiring managers — on staff or freelance — want to reach out after seeing it. It builds on the editorial dark-mode animation site already scaffolded in this repo and replaces the existing demo content.

## Non-goals

- A blog or CMS.
- Multi-page routing — this is a single scrolling page.
- A backend, login, or database.
- A contact form. Email link is sufficient.
- Replacing the existing animation stack. Lenis, GSAP/ScrollTrigger, Three.js, and Framer Motion all stay.

## Audience and outcome

- **Audience:** recruiters, hiring managers, and potential freelance clients evaluating Torie for design, front-end, product, or UX work.
- **Primary outcome:** visitor emails Torie or downloads her resume within one session.
- **Secondary outcome:** visitor opens at least one featured project.

## Aesthetic direction (unchanged)

- Dark editorial — deep near-black background (`#0a0908`), cream type (`#e8e4dc`), single burnt-umber accent (`#c2410c`).
- Fraunces (variable serif, high optical size) for display, Geist for body, JetBrains Mono for technical labels and meta strips.
- Faint grain overlay, hairline borders, generous negative space.
- Motion: smooth (Lenis), restrained (slow rotations, long eases), purposeful (scroll-triggered reveals, not decorative jitter).

## Page architecture

Single scrolling page with the following sections in order:

### 1. Hero — split portrait + title

- Layout: 50/50 split. Left half = title + tagline + meta. Right half = headshot.
- Topbar across the top: mark on the left (`Torie White`), nav links center/right (`Index`, `Studio`, `Work`, `Contact`), location/time on the far right.
- Title: "Torie White" in huge Fraunces (variable opsz 144, weight 300, italic accent on a single word). Sized `clamp(3.5rem, 11.5vw, 12rem)`, line-height `0.9`, tight tracking.
- Tagline: short, beneath the title — e.g., *"Designer, developer & maker."*
- Headshot: full-height on the right side. ~30% desaturation, subtle warm tint to harmonize with the burnt-umber palette. No rounded corners, no avatar circle. Hairline border or subtle inner shadow. Very slow parallax drift on scroll (~10–20px range).
- Three.js scene: relegated to a low-opacity ambient layer behind the entire hero. No inner orange wireframe — outer icosahedron only, opacity reduced to ~0.25, rotation slowed. Mouse parallax stays.
- Bottom meta strip (Mono): three columns — issue / focus / scroll cue.
- Motion: hero title and meta fade + rise in on mount using Framer Motion, staggered (title at 0.25s, meta at 1.3s).

### 2. Marquee

- Existing GSAP marquee, repurposed with new words: `Designer · Developer · Maker · Brand · Code · Craft · Curious`.
- Looping infinite horizontal scroll, burnt-umber dot separators, large italic Fraunces.

### 3. Statement (new section)

- Short editorial bio paragraph. Two or three sentences max.
- Draft text (TO BE CONFIRMED with Torie before publish):

  > Torie White is a multi-disciplinary designer and developer building at the intersection of code, brand, and craft. Her work spans full-stack applications, client identity systems, and her own small-batch product brand. Currently open to design, front-end, and product roles — on staff or freelance.

- Set type at body size (1.05rem) with display-style line-height, max 56ch width, generous vertical padding.
- Section label above: `Statement —` (Mono, dim, with the accent hairline).

### 4. Selected Work — Index list

- Reuse the existing `IndexList` component pattern: numbered rows with title and category, GSAP ScrollTrigger reveals (y:80 → 0, opacity, `power3.out`, trigger at `top 88%`).
- Three rows:

  | # | Project | Category | URL |
  |---|---|---|---|
  | 01 | Veterinary Clinic Management System | Application | `https://twhite42-pixel.github.io/Veterinary-Clinic-Management-System/index.html` |
  | 02 | Marshall Axsom | Identity & Site | `https://moaxsom.github.io/MarshallAxsom/` |
  | 03 | Custom Glass Tumblers | Brand & Storefront | `https://customglasstumblers.carrd.co/` |

- Each row becomes a real `<a>` tag, `target="_blank"`, `rel="noopener noreferrer"`. Hover state: row indents 1rem (existing behavior), the italic word in the title shifts to burnt-umber.
- The wordpress.com site is intentionally excluded — this site replaces it.

### 5. Capabilities — Cards

- Reuse the existing `Cards` grid (4 cells, hairline gutters, cursor-following burnt-umber glow on hover).
- New content:

  | Key | Title | Copy |
  |---|---|---|
  | A. | Design | Visual systems, typography, layout, brand identity. Taste with structure behind it. |
  | B. | Build | Front-end and full-stack — React, TypeScript, the modern web platform end to end. |
  | C. | Strategy | UX research, problem-framing, and information architecture. Asking the right questions first. |
  | D. | Maker | Product, brand, packaging, the in-between work — running a small e-commerce label on the side. |

- Section label above: `Capabilities — What I do`.
- Cards animate in with Framer Motion `whileInView`, stagger by index.

### 6. Dossier / Resume CTA (new section)

- Full-width band, dedicated to a single call-to-action.
- Big italic Fraunces line: *"Read the dossier ↗"* (clamp 2.5rem → 6rem). Functions as a link to `/resume.pdf`.
- Subtle Mono caption underneath: file size + last updated date (populated at build time from file stats, or hardcoded).
- Link opens in a new tab (`target="_blank"`). Falls back to `/resume.docx` if `.pdf` is not present yet.
- Hover: arrow rotates 45°; underline draws in.

### 7. Contact (new section)

- Quiet, confident. No form.
- One large `mailto:` link in Fraunces italic (email TBD).
- Below: two or three small Mono links — Instagram, GitHub, LinkedIn (handles TBD).
- Section label above: `Contact — Get in touch`.

### 8. Footer

- Big italic Fraunces tagline: *"Let's build something."*
- Below, two Mono rows: copyright + a small acknowledgment line (e.g., `Built with Vite, GSAP, Three.js, and care · MMXXVI`).
- Existing hairline border on top, generous padding.

---

## Component breakdown

| Component | Status | Responsibility |
|---|---|---|
| `App.tsx` | rewrite | Compose all sections in order. |
| `lib/SmoothScroll.tsx` | keep | Lenis + GSAP ticker wiring. |
| `lib/Scene.tsx` | tune | Three.js — quieter (lower opacity, slower rotation, no inner shape). |
| `components/Hero.tsx` | rewrite | Split layout, portrait, real name + tagline. |
| `components/Portrait.tsx` | new | Encapsulates the headshot treatment (filters, parallax). Mounted inside `Hero`. |
| `components/Marquee.tsx` | content swap | New word list. |
| `components/Statement.tsx` | new | Bio paragraph. |
| `components/IndexList.tsx` | content swap | Three real projects with links. |
| `components/Cards.tsx` | content swap | Four real capabilities. |
| `components/Dossier.tsx` | new | Resume CTA band. |
| `components/Contact.tsx` | new | Email link + socials. |
| `index.css` | additive | Add `.statement`, `.portrait`, `.dossier`, `.contact`, footer changes. No regressions to existing rules. |

## Technical approach

- Stack stays: Vite + React 19 + TypeScript + GSAP + ScrollTrigger + Lenis + Three.js + Framer Motion.
- No new dependencies.
- Headshot lives at `public/headshot.jpg` (already in place).
- Resume lives at `public/resume.pdf` (TO BE PROVIDED — `.docx` is the current fallback). Page links to `/resume.pdf` and gracefully degrades to `/resume.docx` if PDF is missing — implemented as a build-time check or a single canonical link, decided in the implementation plan.
- All external links use `target="_blank"` + `rel="noopener noreferrer"`.
- All accessibility basics: semantic landmarks (`<header>`, `<main>`, `<section>`, `<footer>`), alt text on the portrait, color contrast on cream over near-black meets WCAG AA for body text.
- Animations respect `prefers-reduced-motion` — Lenis disables smooth scroll, GSAP reveals skip the y-translate, Three.js scene either freezes or reduces motion.

## Content still required from Torie

These do not block writing the implementation plan; they're needed before the site is "ready to ship":

1. Bio approval — sign off on the statement draft above, or provide alternate wording.
2. Email address for the contact section.
3. Social handles — Instagram, GitHub, and/or LinkedIn.
4. Clean resume PDF dropped into `public/resume.pdf`.
5. Optional: short one-line "category" or "year" tag for each project if she wants to refine the work table.

## Out of scope (for this build)

- Project case-study sub-pages (the index links out to live sites instead).
- A dark/light theme toggle.
- Internationalization.
- Analytics or visitor tracking.
- A CMS or content-loading layer.
- Spline 3D scene embed — installed but not used until Torie creates a scene in the Spline desktop app.

## Open questions

- Do we add a small "now" or "elsewhere" line in the topbar (location, current focus)? Defer to implementation.
- Should the portrait section have a faint paper-grain texture overlaid for editorial feel? Try in implementation; can drop if it muddies the photo.

## Success criteria

- Page loads in under 2 seconds on broadband (Three.js + fonts are the heaviest assets).
- Lighthouse scores: Performance ≥ 85, Accessibility ≥ 95, Best Practices ≥ 95.
- No console errors or layout shift after first paint.
- Resume download works in one click.
- All three project links open the live site in a new tab.
- Portrait renders crisply on retina displays (source is 1.4MB JPEG, sufficient resolution).
