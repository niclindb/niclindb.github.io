import './Intro.css';

// Who Nick is in one line, under the bubbles, so a visitor knows what the
// site holds before popping anything. Every fact here is from the resume.
export const INTRO =
  'Computer Science master’s student at Michigan State. I build web apps for real businesses and work on parallel and real-time systems.';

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
