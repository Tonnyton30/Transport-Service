# Decisions Log

Append-only log of project decisions recorded during live interviews and gates.

## 2026-12-18

- **Scope:** Polish the existing 3 sections only (Header, Hero, About Us, and Get in Touch banner). Do not add new sections yet.
- **Official brand name:** **MMMRA Transport Service** across `<title>`, `aria-label`, logo `alt`, and body copy (replaces mixed "Luzon Transport", "MMRA", and "Trans port Service").
- **Visual direction:** Bolder modern logistics look: sharper contrast, deeper dark hero and bottom banner framing, stronger typography hierarchy, and unified button shapes.
- **Navigation and CTAs:** Remove fake dropdown arrows (`has-dropdown`) from nav links, wire primary CTAs to smooth-scroll to `#contact` / `#get-in-touch`, and show a lightweight coming-soon notice when clicking unbuilt section links (`Routes`, `Our fleet`, `Rates`, `FAQs`) so no control feels broken.
- **Technical baseline:** Replace fragile `--u: calc(100vw / 1440)` scaling with fluid `clamp()`/`rem` tokens, fix hero height relative to the sticky header, ensure WCAG 2.2 AA contrast, and verify responsive layout at 360px, 768px, and 1280px.
