---
name: Nick Lindberg · Portfolio
description: Iridescent 3D bubbles over a dawn sky that pop open into frosted glass panels.
colors:
  ink: "#23244d"
  ink-soft: "#55577f"
  ink-panel: "#34365f"
  violet: "#6d4fd8"
  violet-deep: "#5236bd"
  violet-wash: "rgba(109, 79, 216, 0.12)"
  glass: "rgba(255, 255, 255, 0.62)"
  glass-strong: "rgba(255, 255, 255, 0.82)"
  glass-border: "rgba(255, 255, 255, 0.75)"
  bubble-interior: "rgba(248, 245, 255, 0.78)"
  dawn-sky-top: "#d4d4ef"
  dawn-sky-mid: "#c9b8d6"
  dawn-sky-low: "#b597a6"
  white: "#ffffff"
typography:
  display:
    fontFamily: "Young Serif, Georgia, serif"
    fontSize: "clamp(1.9rem, 4vw, 2.5rem)"
    fontWeight: 600
    lineHeight: 1.2
  headline:
    fontFamily: "Young Serif, Georgia, serif"
    fontSize: "1.7rem"
    fontWeight: 600
    lineHeight: 1.2
    letterSpacing: "-0.02em"
  title:
    fontFamily: "Young Serif, Georgia, serif"
    fontSize: "1.2rem"
    fontWeight: 600
    lineHeight: 1.3
  lead:
    fontFamily: "Atkinson Hyperlegible Next, system-ui, -apple-system, Segoe UI, sans-serif"
    fontSize: "1.55rem"
    fontWeight: 500
    lineHeight: 1.4
    letterSpacing: "-0.01em"
  body:
    fontFamily: "Atkinson Hyperlegible Next, system-ui, -apple-system, Segoe UI, sans-serif"
    fontSize: "1.075rem"
    fontWeight: 400
    lineHeight: 1.65
  label:
    fontFamily: "Atkinson Hyperlegible Next, system-ui, -apple-system, Segoe UI, sans-serif"
    fontSize: "0.9rem"
    fontWeight: 500
    lineHeight: 1.4
rounded:
  sm: "14px"
  md: "16px"
  lg: "20px"
  pill: "999px"
spacing:
  xs: "4px"
  sm: "8px"
  md: "16px"
  lg: "24px"
  xl: "32px"
components:
  button-primary:
    backgroundColor: "{colors.violet}"
    textColor: "{colors.white}"
    rounded: "{rounded.pill}"
    padding: "10px 16px"
    typography: "{typography.label}"
  button-primary-hover:
    backgroundColor: "{colors.violet-deep}"
    textColor: "{colors.white}"
  button-soft:
    backgroundColor: "{colors.violet-wash}"
    textColor: "{colors.violet}"
    rounded: "{rounded.pill}"
    padding: "8px 14px"
    typography: "{typography.label}"
  button-ghost:
    textColor: "{colors.ink}"
    rounded: "{rounded.pill}"
    padding: "10px 16px"
    typography: "{typography.label}"
  button-ghost-hover:
    backgroundColor: "{colors.violet-wash}"
    textColor: "{colors.violet}"
  chip:
    backgroundColor: "{colors.violet-wash}"
    textColor: "{colors.violet-deep}"
    rounded: "{rounded.pill}"
    padding: "4px 12px"
  card-glass:
    backgroundColor: "{colors.glass-strong}"
    textColor: "{colors.ink}"
    rounded: "{rounded.lg}"
    padding: "28px 32px"
  index-panel:
    backgroundColor: "{colors.glass-strong}"
    rounded: "{rounded.lg}"
    padding: "6px"
  index-row:
    textColor: "{colors.ink}"
    rounded: "{rounded.sm}"
    padding: "7px 12px 7px 16px"
    height: "46px"
    typography: "{typography.title}"
  index-row-active:
    backgroundColor: "{colors.violet-wash}"
    textColor: "{colors.violet-deep}"
  header-bar:
    backgroundColor: "{colors.glass}"
    textColor: "{colors.ink}"
    rounded: "{rounded.lg}"
    padding: "12px 14px 12px 24px"
---

# Design System: Nick Lindberg · Portfolio

## Overview

**Creative North Star: "Soap Bubbles at Dawn"**

The site is a soft, early-morning sky with iridescent soap bubbles floating in it. Each bubble is a section of Nick's work. You pop one, the scene frosts over like you've stepped inside it, and the content rises into place. Everything else (the header, the panels, the buttons) is made of the same frosted glass, so the interface feels like part of the morning rather than something laid on top of it.

The mood is calm, light and a little playful, never loud. Color comes almost entirely from one violet, used sparingly against cool ink text and translucent white glass. Depth comes from blur and soft violet-tinted shadows, not hard edges. Motion is gentle and physical: things rise, slide and float home, and all of it switches off for visitors who ask for reduced motion.

The playfulness lives in the scene and the transitions; the content itself is plain and readable. A recruiter skimming a panel should see clear type, short lines and real links, with nothing decorative competing for attention.

**Key Characteristics:**
- A 3D dawn sky (`dawn.hdr`, blurred) with iridescent, gently distorting bubbles as the playful way into each section.
- A homepage that pairs a frosted section index with a cluster of five bubble sizes; pointing at either lights the other.
- Frosted glass on every surface: translucent white, background blur, a thin white edge, a soft violet shadow.
- One accent, a mid violet, for actions, chips, list markers and focus rings.
- Pills for every button and tag; generous rounded corners on every panel.
- Young Serif for names and headings, Atkinson Hyperlegible Next for everything you read.

## Colors

A cool, low-contrast morning palette: deep indigo ink, translucent white glass and one violet accent, all sitting on a lilac-to-rose dawn gradient.

### Primary
- **Morning Violet** (`violet`): the only accent. Primary buttons, link text, list markers, focus outlines and the scrollbar.
- **Deep Violet** (`violet-deep`): hover state of primary buttons, and chip text (the deeper shade keeps it readable on the wash).
- **Violet Wash** (`violet-wash`): the 12% tint behind chips, soft buttons, hovered ghost buttons and the glow on a linked project.

### Neutral
- **Night Indigo Ink** (`ink`): headings, names and primary text. Also the color of the bubble labels in the 3D scene.
- **Dusk Ink** (`ink-soft`): secondary text, subtitles, summaries outside the panel, quiet controls.
- **Panel Ink** (`ink-panel`): body text inside the opened panel, a step darker than Dusk Ink for readability on the frosted layer.
- **Frosted Glass** (`glass`) and **Thick Frost** (`glass-strong`): translucent white surfaces; the header and hint use the lighter one, cards and popovers the thicker one.
- **Glass Edge** (`glass-border`): the 1px white rim on every glass surface.
- **Bubble Interior** (`bubble-interior`): the pale lavender frost that covers the scene when a bubble is open.
- **Dawn Sky** (`dawn-sky-top` → `dawn-sky-mid` → `dawn-sky-low`): the page background gradient, matching the HDR sky so there's no flash before the 3D scene loads.

### Named Rules
**The One Violet Rule.** Violet is the only hue in the interface. Anything that isn't violet is ink or glass. New features don't introduce a second accent.

**The Iridescence Belongs to Bubbles Rule.** The rainbow sheen (pink, cyan, yellow, lavender) appears only on bubbles: the 3D bubbles and the little bubble that floats home on Back. Flat UI never uses those colors.

## Typography

**Display Font:** Young Serif 400, its only weight (falls back to Georgia)
**Body Font:** Atkinson Hyperlegible Next 400/500 (falls back to system-ui)

**Character:** Young Serif gives names and headings a warm, bookish voice that sets the site apart from the usual tech sans; Atkinson Hyperlegible Next, designed for low-vision readability, keeps the reading text clear and a little more distinctive than the usual neutral sans.

### Hierarchy
- **Display** (600, clamp(1.9rem, 4vw, 2.5rem), 1.2): the section title at the top of an open panel.
- **Headline** (600, 1.7rem, 1.2, -0.02em; 1.15rem on phones and short landscape screens): Nick's name in the header. The name lives only in the header, never repeated on the page.
- **Lead** (Atkinson Hyperlegible Next 500, 1.55rem, 1.4, -0.01em; 1.35rem on short laptop windows, clamp(1.2rem, 4.6vw, 1.5rem) in portrait): the one intro line on the homepage, full ink, 26rem max.
- **Availability** (Atkinson Hyperlegible Next 500, 1rem, 1.4, deep violet #331b78): one plain line 10px under the Lead saying what Nick is looking for. No pill, dot or card; it sits straight on the sky, so it uses a deeper violet than the accent to keep 4.5:1.
- **Title** (600, 1.2rem, 1.3): project and job names inside a section, and the section titles in the homepage index (-0.01em there).
- **Body** (400, 1.075rem, 1.65): panel text, in a column no wider than 620px.
- **Label** (500, 0.85–0.95rem): buttons, chips, subheads, the subtitle, the homepage hint line. Index facts use the same size at 400 in Dusk Ink.

### Named Rules
**The Two Families Rule.** Young Serif is only for names and headings; Atkinson Hyperlegible Next is for everything else. No third font, and no Young Serif in running text.

## Layout

The page is a single full-screen 3D scene with a floating glass header (16px from the edges, 1200px max).

The homepage sits in the header's 1200px frame as two columns: a text column (30rem max, 24px inset to line up with the header name) holding the lead line, the index panel 28px below it and the hint 12px under that; and a stage on the right, an empty box the bubble cluster is fitted into, as tall as the text column with a 42rem floor. On screens wider than the frame the stage spills into the right gutter. Columns are vertically centred with a clamp(24px, 4vw, 64px) gap. Short laptop windows (landscape, ≤780px tall) tighten the padding and lead; short landscape phones (≤500px tall) drop the lead and hint and keep only the index beside the cluster. In portrait everything stacks on one screen: lead on top, cluster in the middle, compact index at the bottom (40rem max); below 360px wide the facts hide. Only the text column takes the pointer, so the sky and bubbles beside it still get clicks and drags. Opening a section lays a frosted layer over the whole scene and centers one column of content (620px max) below the header, with Back at the top and Previous / Next at the bottom.

On phones (≤640px) and short landscape screens (≤500px tall) the whole section scrolls as one below the header, Back sticks to the top, and the text fades out at the bottom edge instead of being cut off. Skills switch from a two-column list (11rem label, then description) to a stacked list at 560px. Touch screens get 44px minimum targets.

Spacing is loose and even, mostly in steps of 4, 8, 16, 24 and 32px. Items within a section are separated by 16–20px gaps with a faint ink divider (`rgba(35, 36, 77, 0.1)`).

## Elevation & Depth

Depth is atmospheric: surfaces float in front of the sky through background blur (18px, saturate 140%), a translucent white fill, a white rim and one soft, violet-tinted shadow. There is a single shadow level, not a scale. Hover lifts are tiny (1px up).

### Shadow Vocabulary
- **Float** (`0 12px 40px rgba(45, 36, 99, 0.16)`): every floating glass surface: header, cards, contact popover.
- **Sticky lift** (`0 2px 10px rgba(45, 36, 99, 0.1)`): the sticky Back button on phones.

### Named Rules
**The Frost Not Shadow Rule.** Separate a surface from the scene with blur and translucency first. Never add a darker or harder shadow to make something stand out.

## Shapes

Everything is soft. Panels and the header use 20px corners (16px on phones and for the contact popover, 14px for small inset areas), and every button, chip and tag is a full pill. Bubbles and focus rings around bubbles are perfect circles. There are no sharp corners in the interface except the bars in the merge sort chart (3px).

## Components

### Buttons
Soft, rounded and quiet until hovered.
- **Shape:** full pill (999px).
- **Primary** (Resume, Email me): solid violet with white text; hover deepens the violet and lifts 1px.
- **Soft** (Previous / Next, Copy): violet wash with violet text; hover thickens the wash to 20% and lifts 1px.
- **Ghost** (header links, Back): ink text, no fill; hover adds the violet wash and turns the text violet.
- **Focus:** a 2px violet outline offset 2px on everything focusable.

### Chips
- **Style:** violet wash, deep violet text, pill, 0.85rem medium. Used only for tech stacks. Dates, grades, coursework and skill names are plain text. Display only, never clickable.

### Intro
- On the homepage the intro is the bare Lead line, no card. The plain fallback page (no 3D) opens with the same line in a glass card.

### Section Index (homepage)
The real menu: keyboard and screen readers use it; the bubbles are the playful way in.
- **Panel:** one Thick Frost glass panel (the standard glass recipe, 20px corners, 6px inner padding; 4px on phones).
- **Rows:** full-width buttons, 46px tall (44px minimum on small screens), 14px corners. Section title (Title, Young Serif) on the left, a short fact (0.85rem Atkinson Hyperlegible Next, Dusk Ink, right-aligned, one line in landscape) on the right, and an 18px stroked SVG arrow in Deep Violet at the end.
- **Dividers:** a faint violet hairline (`rgba(109, 79, 216, 0.1)`) between rows, dropped on both sides of the lit row so the lit row reads as one soft shape.
- **Lit (hover, focus, or its bubble hovered):** violet wash fill, title turns Deep Violet, arrow fades in and slides 6px into place (0.25s, entrance ease). Focus adds the standard 2px violet outline.
- **Touch screens:** no hover, so the arrow shows at rest at 55% opacity to say rows open.
- **Hint:** one 0.88rem medium ink line under the panel, worded for pointer or touch; hidden in portrait and on short landscape screens.

### Cards / Containers
- **Corner Style:** 20px (16px on phones).
- **Background:** Thick Frost with an 18px backdrop blur.
- **Shadow Strategy:** Float (see Elevation).
- **Border:** 1px Glass Edge.
- **Internal Padding:** 28px 32px (22px 20px on phones).

### Navigation
- **Header:** a floating glass bar with the name and "Software Developer" on the left, and pill links on the right. On phones the link text hides and only the icons remain. While the header is hovered, a 2px violet underline draws in under the name from the left (0.6s, entrance ease; pointer devices only, instant with reduced motion).
- **Bubbles:** a second way into each section, hidden from assistive tech; the Section Index carries the accessible menu.

### Signature: the bubble pop
Selecting a bubble pops it, frosts the scene with the Bubble Interior layer, and raises the panel's pieces in a short stagger (0.5s, `cubic-bezier(0.22, 1, 0.36, 1)`, 40ms apart). Previous / Next slide the content 48px sideways instead of popping again. Back shrinks the content into a small iridescent bubble that floats home, and that bubble reinflates first.

### Signature: the bubble cluster
The five bubbles sit as a fixed foam of five sizes, Web Apps the largest with the other four nestled around it, and the whole cluster is scaled to fit the homepage stage. Their drift shrinks with the cluster so small bubbles never bump. Pointing at a row lifts its bubble, and pointing at a bubble lights its row. The homepage column rises in once on load (0.7s after 0.15s, 12px, entrance ease).

### Signature: linked project glow
Arriving from a link like `#web-apps/northern-oasis-camping` scrolls to that project and washes it in violet for a moment (2.6s fade), so the visitor sees where they landed.

## Do's and Don'ts

### Do:
- **Do** build every new surface from the same glass recipe: Thick Frost fill, 18px blur, 1px Glass Edge, Float shadow, 20px corners.
- **Do** keep violet (`#6d4fd8`) the single accent, and use the violet wash for anything secondary.
- **Do** use Young Serif 400 for headings and Atkinson Hyperlegible Next for all reading text, with body line height around 1.65.
- **Do** keep reading columns at or under 620px and touch targets at 44px or more.
- **Do** pair every bubble with a real, focusable row in the Section Index; the bubbles never carry navigation alone.
- **Do** give every animation a `prefers-reduced-motion` off switch, and use the `cubic-bezier(0.22, 1, 0.36, 1)` ease for entrances.

### Don't:
- **Don't** introduce a second accent hue or use the bubble iridescence colors in flat UI.
- **Don't** use sharp corners or square buttons; buttons and tags are always pills.
- **Don't** use dark, hard or stacked shadows; depth comes from frost and one soft shadow.
- **Don't** put a solid opaque background on a floating surface; it should let the sky through.
- **Don't** put a small uppercase label (a kicker) above a heading; the heading carries its own weight.
- **Don't** use chips for anything but tech stacks.
