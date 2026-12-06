import './Intro.css';

// Who Nick is in one line, under the bubbles, so a visitor knows what the
// site holds before popping anything. Every fact here is from the resume.
export const INTRO =
  'Web developer and CS master’s student at Michigan State. Recent work: a campsite booking site with card payments, and a race car detector that runs in under 6 ms.';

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
