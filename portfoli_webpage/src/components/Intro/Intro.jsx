import './Intro.css';

// Who Nick is in one line. The homepage shows it beside the section list,
// and the plain fallback page shows it above the sections. Every fact here
// is from the resume.
export const INTRO =
  'Michigan State CS master’s student who builds web apps and systems software.';

export default function Intro() {
  return (
    <div className="intro">
      <p className="intro__line">{INTRO}</p>
    </div>
  );
}
