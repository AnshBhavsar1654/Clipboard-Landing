# ClipBoardSync Landing Page — Design System

## Product Overview

This repo is the **marketing landing page** for ClipBoardSync, a lightweight clipboard utility that shares text, images and files between a Windows PC and any phone over the local WiFi network.

One offer, one audience, one action: **download the free Windows app**.

---

## Source of truth

The visual and copy rules come from the project skill at
[`.claude/skills/landing-page-design/SKILL.md`](./.claude/skills/landing-page-design/SKILL.md).
Read it before touching the UI. This file only records the project specific decisions.

* **Font:** Geist (Geist Mono only for keys, addresses and step numbers). No italics, nothing bolder than semibold.
* **Icons:** Phosphor (`@phosphor-icons/react/dist/ssr`). Do not add Lucide or Material icons.
* **Text styles:** defined once in `app/globals.css` as utilities (`heading-1` … `caption-5`, plus `body-7` = 18px regular for large subheadings). Never use loose `text-*` plus `font-*` pairs or arbitrary sizes.
* **Spacing:** only 0, 0.5, 1, 2, 3, 4, 6, 8, 10, 12, 16, 20, 24 Tailwind units.
* **Buttons:** `btn btn-primary button-md` (8px by 12px padding). `btn-secondary` exists for rare secondary actions.
* **Motion:** the default transition curve is `cubic-bezier(0.22,1,0.36,1)` at 300ms (set in `@theme`). Scroll reveals rise 32px over 700ms (`components/anim.tsx`).
* **Copy:** sentence case, no hyphens (write "WiFi"), no filler words.
* **Only true claims.** Every number must match the app: 2 GB per file, 1 GB per folder, 200 clip history, five wrong codes lock out, Windows 10 and 11, plain HTTP on the LAN (say so). No testimonials, user counts or license claims until they are real.

---

## Color tokens

Dark backgrounds use only the approved neutrals (`#000000 #181818 #1F1F1F #272727 #313131 #131209`). No background gradients; the only gradient is the hero heading text.

| Token | Light | Dark | Usage |
|-------|-------|------|-------|
| `--bg` | `#fafafa` | `#181818` | Page background |
| `--bg-subtle` | `#f4f4f5` | `#131209` | Privacy section, footer |
| `--surface` | `#ffffff` | `#1f1f1f` | Cards, panels, mockups |
| `--surface-raised` | `#f4f4f5` | `#272727` | Nested panels, hover, icon chips |
| `--surface-overlay` | `#e9e9eb` | `#313131` | Disabled fills |
| `--border` | `#e4e4e7` | `#2e2e2e` | Hairlines |
| `--text` | `#0a0a0a` | `#f5f5f5` | Headings, primary text |
| `--text-secondary` | `#55555e` | `#a8a8ad` | Body copy |
| `--text-faint` | `#85858f` | `#75757b` | Captions |
| `--primary` | `#4a63e7` | `#7d92ff` | Buttons, accents (`--primary-ink` for text on it) |
| `--success` | `#138a5b` | `#4cd698` | Connected, safe |
| `--warn` | `#a15c07` | `#f0b24a` | File tiles |

---

## Page structure

Single route `/` (layout A, classic hero plus sections):

1. **Nav** (`nav.tsx`): floating blurred bar, scroll spy for the current section, animated menu icon, full height mobile panel with staggered links.
2. **Hero** (`hero.tsx`, `devices-mockup.tsx`): gradient headline, subhead, one Download CTA, proof line, animated window and phone mockup.
3. **Problem** (`problem.tsx`): the usual workaround versus ClipBoardSync.
4. **Features** (`features.tsx`): five benefit cards.
5. **Tagline reveal** (`tagline-reveal.tsx`): three line statement, words light up one at a time on scroll.
6. **How it works** (`how-it-works.tsx`): install, scan once, copy and paste.
7. **Two computers** (`two-computers.tsx`): PC to PC linking with the Connect dialog preview.
8. **Privacy** (`privacy.tsx`): pairing, no cloud, private clips skipped, local history, plus the honest "LAN traffic is not encrypted" note.
9. **FAQ** (`faq.tsx`, copy in `lib/faqs.ts`): accordion, also emitted as FAQPage JSON LD.
10. **Download** (`download-cta.tsx`): same CTA as the hero, release details from GitHub, risk reversal.
11. **Footer** (`footer.tsx`): links and Privacy policy / Terms modals (`legal-modal.tsx`).

Also: `app/not-found.tsx` (branded 404), `app/opengraph-image.tsx` (social card), skip to content link in `app/layout.tsx`.
