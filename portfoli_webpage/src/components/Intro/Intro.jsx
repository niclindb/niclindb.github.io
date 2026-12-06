import './Intro.css';

// Who Nick is in one line, under the bubbles, so a visitor knows what the
// site holds before popping anything. Every fact here is from the resume.
export const INTRO =
  'CS master’s student at Michigan State. Lately: a booking site for a U.P. campsite, and a 3D detector running in under 6 ms for autonomous racing.';

export default function Intro({ hint = true }) {
  return (
    <div className={`intro${hint ? '' : ' intro--static'}`}>
      <p className="intro__line">{INTRO}</p>
      {hint && (
        <p className="intro__hint">
          <span className="intro__hint-pointer">Pop a bubble to explore</span>
          <span className="intro__hint-touch">Tap a bubble to explore</span>
        </p>
      )}
    </div>
  );
}
