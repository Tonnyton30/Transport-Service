# Decisions Log

Append-only log of project decisions recorded during live interviews and gates.

## 2026-12-18

- **Scope:** Polish the existing 3 sections only (Header, Hero, About Us, and Get in Touch banner). Do not add new sections yet.
- **Official brand name:** **MMMRA Transport Service** across `<title>`, `aria-label`, logo `alt`, and body copy (replaces mixed "Luzon Transport", "MMRA", and "Trans port Service").
- **Visual direction:** Bolder modern logistics look: sharper contrast, deeper dark hero and bottom banner framing, stronger typography hierarchy, and unified button shapes.
- **Navigation and CTAs:** Remove fake dropdown arrows (`has-dropdown`) from nav links, wire primary CTAs to smooth-scroll to `#contact` / `#get-in-touch`, and show a lightweight coming-soon notice when clicking unbuilt section links (`Routes`, `Our fleet`, `Rates`, `FAQs`) so no control feels broken.
- **Technical baseline:** Replace fragile `--u: calc(100vw / 1440)` scaling with fluid `clamp()`/`rem` tokens, fix hero height relative to the sticky header, ensure WCAG 2.2 AA contrast, and verify responsive layout at 360px, 768px, and 1280px.

## 2026-12-18 (Sprint 2 — Complete Redesign Amendment)

- **Pivot:** Full redesign from scratch. Previous UI layout and stylesheets are replaced completely.
- **Brand name (retained):** **MMMRA Transport Service**.
- **Scope:** Full landing page built as a **reusable, easy-to-edit template** (Header + mobile drawer, Asymmetric Editorial Hero, Services, Routes & Coverage, Fleet Specs, Operating Standards, FAQ Accordion, Quote/Booking Inquiry Form + Quick Contact desk, Footer).
- **Visual aesthetic:** **Editorial / Swiss Architectural Light** — off-white paper canvas (`#F7F6F2`), stark white panels (`#FFFFFF`), carbon ink (`#141619`), hairline `1px` rules (`#D8D5CD`), strict 4px/8px spacing grid, sharp architectural edges, tight-tracked display typography, and one restrained signal accent (`#B83B14`). Zero generic AI/vibe-coded cards or bloated pill radii.
- **Primary visitor action:** Working **Quote/Booking Inquiry Form** directly on the page (with validation, loading, success confirmation, and copy-summary helper) plus quick **Messenger / Call / Email** contact actions configured via a single `SITE_CONFIG` block in `assets/js/script.js`.

## 2026-12-18 (Sprint 2 — Transit-Line UI, Marquee & Header Lockup)

- **Design style refinement:** Clean **Swiss / editorial grids with transit-line UI** across the site — route-code badges (`S1`, `R2`, `L1–L4`, `03–05`), hollow/filled station nodes on a vertical transit spine, top header scroll progress line, and scrollspy active nav indicator.
- **Marquee scroll:** Added seamless infinite dark ticker bar right below the Hero (`hover` pauses, respects `prefers-reduced-motion`).
- **Interactive routes:** Clicking any corridor node updates the active transit line state and lets visitors click **Book this line →** to pre-fill the Destination field in the quote form.
- **Header logo & text lockup:** Logo on the left with preserved aspect ratio (`height: 44px; width: auto; object-fit: contain` — zero stretching or cropping; `36px` on small mobile), sufficient horizontal gap (`clamp(10px, 1.2vw, 14px)`), vertically centered beside left-aligned two-line text (`MMMRA` on top, `TRANSPORT SERVICE` below).
