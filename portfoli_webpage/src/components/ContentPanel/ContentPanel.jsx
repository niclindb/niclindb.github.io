import { useEffect, useRef, useState } from 'react';
import { Arrow } from '../Icons';
import { sections } from '../../content';
import { parseHash } from '../../deepLink';
import { prefersReducedMotion } from '../../motion';
import SectionContent from './SectionContent';
import ContactMenu from '../ContactMenu/ContactMenu';
import './ContentPanel.css';

const HOME_BUBBLE_SIZE = 180;

// Positions are kept in the side margins, clear of the 620px text column
const DRIFT = [
  { left: '7%', top: '22%', size: 120, delay: '0s', duration: '19s' },
  { left: '14%', top: '64%', size: 64, delay: '-6s', duration: '23s' },
  { left: '3%', top: '80%', size: 38, delay: '-11s', duration: '17s' },
  { left: '82%', top: '30%', size: 84, delay: '-3s', duration: '21s' },
  { left: '88%', top: '70%', size: 140, delay: '-9s', duration: '25s' },
];

// What was inside a popped bubble, shown over a frosted backdrop.
// entrance is 'pop' after a bubble bursts, or 'next'/'prev' when moving
// between sections. home is where the bubble lives on screen, so that Back
// can shrink the content into a bubble and float it back there.
export default function ContentPanel({ index, entrance = 'pop', home, linkedProject = null, onClose, onNavigate }) {
  const section = sections[index];
  // The first and last sections have no neighbour on one side, so the list
  // reads as having an end rather than looping
  const prev = index > 0 ? index - 1 : null;
  const next = index < sections.length - 1 ? index + 1 : null;
  const layerRef = useRef(null);
  const panelRef = useRef(null);
  const bubbleRef = useRef(null);
  const prevRef = useRef(null);
  const nextRef = useRef(null);
  const [closing, setClosing] = useState(false);
  // Read the latest values when Back is pressed, without restarting the
  // animation if the parent re-renders mid-flight
  const homeRef = useRef(home);
  const onCloseRef = useRef(onClose);
  homeRef.current = home;
  onCloseRef.current = onClose;

  const close = () => {
    if (closing) return;
    const panel = panelRef.current;
    if (prefersReducedMotion() || !panel?.animate || !home) {
      onClose();
      return;
    }
    setClosing(true);
  };

  useEffect(() => {
    if (!closing) return undefined;
    const panel = panelRef.current;
    const bubble = bubbleRef.current;
    const home = homeRef.current;
    const box = panel.getBoundingClientRect();
    const fromX = box.left + box.width / 2 - HOME_BUBBLE_SIZE / 2;
    const fromY = box.top + box.height / 2 - HOME_BUBBLE_SIZE / 2;
    const toX = home.x - HOME_BUBBLE_SIZE / 2;
    const toY = home.y - HOME_BUBBLE_SIZE / 2;
    const toScale = (home.radius * 2) / HOME_BUBBLE_SIZE;
    const ease = 'cubic-bezier(0.65, 0, 0.35, 1)';

    const animations = [
      panel.animate(
        [{ transform: 'none', opacity: 1 }, { transform: 'scale(0.15)', opacity: 0 }],
        { duration: 320, easing: 'cubic-bezier(0.5, 0, 0.75, 0)', fill: 'forwards' }
      ),
      layerRef.current.animate(
        [{ backgroundColor: 'rgba(248, 245, 255, 0.78)' }, { backgroundColor: 'rgba(248, 245, 255, 0)' }],
        { duration: 700, easing: 'ease-out', fill: 'forwards' }
      ),
      bubble.animate(
        [
          { transform: `translate(${fromX}px, ${fromY}px) scale(0.2)`, opacity: 0, offset: 0 },
          { transform: `translate(${fromX}px, ${fromY}px) scale(1)`, opacity: 1, offset: 0.35 },
          // Bob up a little on the way, like it's floating
          { transform: `translate(${(fromX + toX) / 2}px, ${Math.min(fromY, toY) - 40}px) scale(${(1 + toScale) / 2})`, opacity: 1, offset: 0.7 },
          { transform: `translate(${toX}px, ${toY}px) scale(${toScale})`, opacity: 1, offset: 1 },
        ],
        { duration: 800, easing: ease, fill: 'forwards' }
      ),
    ];
    // Hand over to the real bubble as this one arrives
    animations[2].finished.then(() => onCloseRef.current()).catch(() => {});
    return () => animations.forEach((a) => a.cancel());
  }, [closing]);

  // Move focus into the content as it appears: to the heading after a pop,
  // or back to the arrow that was used when moving between sections. A link
  // to one project (e.g. #bracelet-studio) scrolls to that project instead.
  useEffect(() => {
    const project = linkedProject && panelRef.current?.querySelector(`#project-${linkedProject}`);
    if (project) {
      project.querySelector('.card__project-name')?.focus({ preventScroll: true });
      project.scrollIntoView({ block: 'start', behavior: prefersReducedMotion() ? 'auto' : 'smooth' });
      return;
    }
    const heading = panelRef.current?.querySelector('#panel-title');
    const target = (entrance === 'next' ? nextRef.current
      : entrance === 'prev' ? prevRef.current
      : null) ?? heading;
    target?.focus({ preventScroll: true });
  }, [index, entrance, linkedProject]);

  useEffect(() => {
    const onKey = (e) => {
      if (closing) return;
      if (e.key === 'Tab') {
        // The header stays usable while a section is open, so Tab cycles
        // through it and the section together
        keepFocusInside(e, [document.querySelector('.header'), layerRef.current]);
        return;
      }
      if (e.key === 'Escape') close();
      // Leave arrow keys alone when they belong to a form control, a group of
      // buttons like the merge sort's pickers, or a link the reader is on
      if (e.target.closest?.('a, input, select, textarea, [contenteditable="true"], [role="group"], [role="radiogroup"], .sort-demo')) return;
      if (e.key === 'ArrowLeft' && prev !== null) onNavigate(prev, 'prev');
      if (e.key === 'ArrowRight' && next !== null) onNavigate(next, 'next');
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  });

  // Links between projects (the Web Apps jump list, or Experience pointing at
  // the Shopify extensions) replace the address instead of adding to the
  // history, so Back still closes the section rather than stepping back
  // through every project that was visited
  const followInSiteLink = (e) => {
    const anchor = e.target.closest?.('a[href^="#"]');
    if (!anchor || e.defaultPrevented || e.metaKey || e.ctrlKey || e.shiftKey) return;
    const href = anchor.getAttribute('href');
    const link = parseHash(href);
    if (!link) return;
    e.preventDefault();
    window.history.replaceState(window.history.state, '', href);
    if (link.index === index && link.project) {
      const project = panelRef.current?.querySelector(`#project-${link.project}`);
      project?.querySelector('.card__project-name')?.focus({ preventScroll: true });
      project?.scrollIntoView({ block: 'start', behavior: prefersReducedMotion() ? 'auto' : 'smooth' });
      return;
    }
    window.dispatchEvent(new HashChangeEvent('hashchange'));
  };

  return (
    <div ref={layerRef} className="panel-layer" onClick={followInSiteLink}>
      {/* A few glass bubbles drifting in the space beside the text, so the
          inside of a bubble still feels like part of the bubble world */}
      <div className="panel-layer__drift" aria-hidden="true">
        {DRIFT.map((b, i) => (
          <span
            key={i}
            className="panel-layer__bubble"
            style={{ left: b.left, top: b.top, width: b.size, height: b.size, animationDelay: b.delay, animationDuration: b.duration }}
          />
        ))}
      </div>
      <article
        key={index}
        ref={panelRef}
        className={`panel panel--${entrance}`}
        role="dialog"
        aria-labelledby="panel-title"
      >
        <button type="button" className="panel__back" onClick={close}>
          <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
            <path d="M15.41 7.41L14 6l-6 6 6 6 1.41-1.41L10.83 12z" />
          </svg>
          Back
        </button>

        <div className="panel__body">
          <SectionContent section={section} headingId="panel-title" linkedProject={linkedProject} />

          {/* Every section ends with a way to get in touch, so the last thing a
              reader sees is the next step rather than the end of a list */}
          <aside className="panel__contact" aria-label="Get in touch">
            <p className="panel__contact-text">{section.contactPrompt ?? 'Want to talk?'}</p>
            <div className="panel__contact-actions">
              <a
                className="panel__contact-action"
                href={`${import.meta.env.BASE_URL}Resume.pdf`}
                target="_blank"
                rel="noopener noreferrer"
              >
                <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" focusable="false">
                  <path d="M14 2H6c-1.1 0-2 .9-2 2v16c0 1.1.9 2 2 2h12c1.1 0 2-.9 2-2V8l-6-6zm2 16H8v-2h8v2zm0-4H8v-2h8v2zm-3-5V3.5L18.5 9H13z" />
                </svg>
                Resume<span className="visually-hidden"> (PDF, opens in a new tab)</span>
              </a>
              <ContactMenu inSection />
            </div>
          </aside>
        </div>

        <nav className="panel__nav" aria-label="Sections">
          {prev !== null && (
            <button ref={prevRef} type="button" className="panel__nav-prev" onClick={() => onNavigate(prev, 'prev')}>
              <Arrow direction="left" />{sections[prev].label}
            </button>
          )}
          {next !== null && (
            <button ref={nextRef} type="button" className="panel__nav-next" onClick={() => onNavigate(next, 'next')}>
              {sections[next].label}<Arrow />
            </button>
          )}
        </nav>
      </article>
      {closing && (
        <div
          ref={bubbleRef}
          className="panel__home-bubble"
          style={{ width: HOME_BUBBLE_SIZE, height: HOME_BUBBLE_SIZE }}
          aria-hidden="true"
        />
      )}
    </div>
  );
}

// Tab and Shift+Tab cycle through the open section instead of reaching the
// hidden page behind it
function keepFocusInside(e, containers) {
  const areas = containers.filter(Boolean);
  const focusable = areas.flatMap((area) => [...area.querySelectorAll('a[href], button:not([disabled])')]);
  if (focusable.length === 0) return;
  const first = focusable[0];
  const last = focusable[focusable.length - 1];
  const inside = areas.some((area) => area.contains(document.activeElement));
  if (e.shiftKey && (!inside || document.activeElement === first)) {
    e.preventDefault();
    last.focus();
  } else if (!e.shiftKey && (!inside || document.activeElement === last)) {
    e.preventDefault();
    first.focus();
  }
}
