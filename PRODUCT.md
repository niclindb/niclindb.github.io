# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Primary: recruiters and hiring managers filling software developer roles (internships now, full-time after Nick's MSU master's in May 2028). They give the site a minute or two to decide whether Nick is worth an interview.

Also: anyone interested in Nick's work, such as clients, collaborators, classmates and other developers, who arrive from a resume, GitHub, LinkedIn or a shared section link.

## Product Purpose

The personal portfolio of Nick Lindberg, software developer and Computer Science master's student at Michigan State University. It presents his work experience, web apps, a C++ systems project, skills and education, and links to his resume and contact details. Success is a visitor who leaves wanting to talk to him.

## Positioning

Nick ships real software for real clients (a direct-booking site for a campsite, custom Shopify point-of-sale tools for a clothing store, municipal WordPress sites) and also has systems depth (a parallel merge sort with an interactive visualizer, ROS 2 and TensorRT work for autonomous racing at MSU). Both halves are true at once, and the site should show both.

## Operating Context

- Live at https://niclindb.github.io/, deployed to GitHub Pages from `portfoli_webpage/` (`npm run deploy`).
- Each section has a shareable link (`#about-me`, `#web-apps`, `#merge-sort`, `#skills`, `#education`, plus project anchors), used when sending a specific piece of work.
- Visitors read it on phones from a shared link as often as on a desktop.
- The resume PDF lives at `portfoli_webpage/public/Resume.pdf`.

## Capabilities and Constraints

- Stack: React 19, Vite, react-three-fiber / three.js, Vitest; CI runs tests and a build on every pull request.
- Current interaction: 3D iridescent bubbles that pop open into content panels, with a plain HTML fallback when 3D can't load. This is the current implementation, not a confirmed commitment; Nick did not make it binding.
- All copy lives in `portfoli_webpage/src/content.js`.

## Brand Commitments

- No made-up claims. Every fact, metric, role, date and project detail comes from `public/Resume.pdf` or from Nick directly. Future work must not invent testimonials, numbers, clients or outcomes.
- Client sites from the Shumaker internship are not named.

## Evidence on Hand

- Work history, education, honors and coursework: `portfoli_webpage/public/Resume.pdf` and `src/content.js`.
- Live projects: Northern Oasis Camping (https://northernoasis-sigma.vercel.app), Bracelet Color Studio (https://bracelet-color-studio.vercel.app), plus Top Ledger and the Getz's Shopify extensions described in `content.js`.
- An interactive parallel merge sort visualizer (`src/components/MergeSortDemo`).
- Absent: testimonials, client quotes, traffic or revenue figures. Do not fabricate them.

## Product Principles

1. Truth over polish: a plain true sentence beats an impressive invented one.
2. Show the work itself: live links and working demos are the strongest proof.
3. Respect a short visit: a recruiter should grasp who Nick is and what he's built within the first minute.
4. Every section is reachable and shareable on its own.
