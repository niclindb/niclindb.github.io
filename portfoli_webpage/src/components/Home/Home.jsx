import { forwardRef, useEffect, useRef } from 'react';
import { sections } from '../../content';
import { AVAILABILITY, INTRO } from '../Intro/Intro';
import './Home.css';

// The landing screen around the 3D bubbles: one line about Nick (his name
// is in the header) and an index of the sections. The index is the real menu (keyboard and
// screen readers use it); the bubbles are the playful way in. Pointing at a
// row lifts its bubble, and pointing at a bubble lights its row.
// The stage is an empty box the bubble cluster is fitted into, so the CSS
// decides where the bubbles go on every screen size.
const Home = forwardRef(function Home(
  { homes = [], onSelect, activeIndex = null, onRowHover, restoreFocusTo = null, away = false },
  stageRef
) {
  const rows = useRef([]);

  // After Back, put focus on the row of the section that was open, but only
  // if nothing else has it (keyboard and screen reader users)
  useEffect(() => {
    if (away || restoreFocusTo === null) return;
    const active = document.activeElement;
    if (!active || active === document.body) rows.current[restoreFocusTo]?.focus();
  }, [away, restoreFocusTo]);

  return (
    // Kept in the page while a section is open, so the stage can still be
    // measured, but hidden and out of the tab order
    <div className={`home${away ? ' home--away' : ''}`} inert={away}>
      <div className="home__frame">
        <div className="home__col">
          <div className="home__lead">
            <p className="home__intro">{INTRO}</p>
            <p className="home__status">
              <span className="home__status-dot" aria-hidden="true" />
              {AVAILABILITY}
            </p>
          </div>

          <nav className="home__index" aria-label="Sections">
            <ul>
              {sections.map((section, index) => (
                <li key={section.slug}>
                  <button
                    ref={(el) => { rows.current[index] = el; }}
                    type="button"
                    className={`home__row${activeIndex === index ? ' is-active' : ''}`}
                    onClick={() => onSelect(index, homes[index] ?? centre())}
                    onPointerEnter={(e) => { if (e.pointerType === 'mouse') onRowHover?.(index); }}
                    onPointerLeave={() => onRowHover?.(null)}
                    onFocus={() => onRowHover?.(index)}
                    onBlur={() => onRowHover?.(null)}
                  >
                    <span className="home__row-title">{section.label}</span>
                    <span className="home__row-fact">{section.fact}</span>
                    <svg className="home__row-arrow" viewBox="0 0 20 20" aria-hidden="true">
                      <path d="M4 10h11M11 5.5 15.5 10 11 14.5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </button>
                </li>
              ))}
            </ul>
          </nav>

          <p className="home__hint">
            <span className="home__hint-pointer">Pick a row or pop a bubble</span>
            <span className="home__hint-touch">Tap a row or a bubble</span>
          </p>
        </div>

        <div className="home__stage" ref={stageRef} aria-hidden="true" />
      </div>
    </div>
  );
});

export default Home;

// Where to start the pop if the bubbles haven't been laid out yet
function centre() {
  return { x: window.innerWidth / 2, y: window.innerHeight / 2, radius: 80 };
}
