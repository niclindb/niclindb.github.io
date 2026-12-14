---
version: 1
slug: "portfoli-webpage-src-app-jsx"
primary_target: "portfoli_webpage/src/App.jsx"
related_targets: []
---

# Homepage (bubble landing)

Scope: the landing state of the single-page site (`App.jsx` with no section open). Visitor mode: Experience.
Audience and job: recruiters and hiring managers grasp who Nick is and what he has built within a minute, then open a section; others arrive from shared links.
Constraints: the 3D bubbles keep their motion and feel (Nick, binding); their iridescent colour is liked but not binding. Every fact from content.js / Resume.pdf. Sections stay shareable by hash.
Chosen direction: "Index + cluster, polished" (decision round 3). Memorable moment: pointing at a row lifts its bubble, and pointing at a bubble lights its row.
Unresolved: none.

## Direction contract

THESIS: The homepage is a readable index and a living cluster that answer each other. It refuses the category default of a centred row of identical buttons with a caption under them, and the scavenger hunt of bubbles scattered across the sky.

OWN-WORLD: The existing dawn sky and iridescent 3D bubbles, violet #6d4fd8 as the one accent, Space Grotesk for the name and row titles, Inter for the intro and facts, one Thick Frost glass panel for the index. With content removed it still reads: a frosted list on the left, a foam of soap bubbles of five sizes on the right.

STORY: The visitor reads the name and one true sentence, scans five sections each with a fact (4 projects, 2 live sites; 3 roles; MS at MSU), and opens one by row or by bubble.

FIRST VIEWPORT: Desktop: content aligned to the header's 1200px frame; the name lives in the header (Nick's call). Left column (about 480px): the intro line large in ink, then the glass index of five rows (title left, fact right, arrow on the active row), and a small hint under it. Right: the bubble cluster fitted to the remaining area, Web Apps largest, the other four nestled around it, top and bottom aligned with the left column. Phone portrait: name and intro on top, cluster in the middle, compact index at the bottom, all in one screen. Primary action: the index rows and the bubbles both open sections.

FORM: Surface structure "index beside a bubble cluster", first on my ordered list after the user's steer; seed:ff8594eeb62a2a90.

FINISH: unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance
