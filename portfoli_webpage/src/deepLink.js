import { sections } from './content';

// Links that open a section straight away, so a visitor arriving from one of
// Nick's apps lands on it instead of the bubble menu:
//   #web-apps         opens the Web Apps section
//   #bracelet-studio  opens Web Apps and scrolls to Bracelet Studio
// Slugs live in content.js.

// Older links that should still land on the right section
const RENAMED = { 'about-me': 'experience' };

// The section (and project inside it) a hash points to, or null
export function parseHash(hash) {
  const raw = decodeURIComponent((hash ?? '').replace(/^#/, '')).trim().toLowerCase();
  if (!raw) return null;
  const slug = RENAMED[raw] ?? raw;
  for (let index = 0; index < sections.length; index += 1) {
    const section = sections[index];
    if (section.slug === slug) return { index, project: null };
    const project = section.projects?.find((p) => p.slug === slug);
    if (project) return { index, project: project.slug };
  }
  return null;
}

// Whether opening the current section added a history entry. If it did, the
// phone's back gesture (or the browser's Back) closes the section instead of
// leaving the site, and closing it from the page steps back over that entry.
let pushedEntry = false;

// Keep the address bar pointing at the open section, so it can be copied and
// shared. Opening a section from the bubbles adds one history entry; moving
// between sections replaces it, so Back never steps through every section.
export function syncHash(index) {
  if (typeof window === 'undefined') return;
  const { pathname, search, hash } = window.location;
  if (index === null) {
    if (!hash) {
      pushedEntry = false;
      return;
    }
    if (pushedEntry) {
      pushedEntry = false;
      window.history.back();
    } else {
      window.history.replaceState(null, '', pathname + search);
    }
    return;
  }
  // Already on this section (maybe on one of its projects): leave it be
  if (parseHash(hash)?.index === index) return;
  const url = `${pathname}${search}#${sections[index].slug}`;
  if (hash) {
    window.history.replaceState(null, '', url);
  } else {
    window.history.pushState(null, '', url);
    pushedEntry = true;
  }
}
