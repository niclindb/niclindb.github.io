import './Intro.css';

// Who Nick is in one line. The homepage shows it beside the section list,
// and the plain fallback page shows it above the sections. Every fact here
// is from the resume.
export const INTRO =
  'Michigan State CS master’s student who builds web apps and systems software.';

// What Nick is looking for, said up front for recruiters. From Nick (2026-12-13).
export const AVAILABILITY = 'Looking for a summer 2027 internship';

export default function Intro() {
  return (
    <div className="intro">
      <p className="intro__line">{INTRO}</p>
      <p className="intro__status">{AVAILABILITY}</p>
    </div>
  );
}
