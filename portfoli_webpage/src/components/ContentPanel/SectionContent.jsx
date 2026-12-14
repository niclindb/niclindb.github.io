import MergeSortDemo from '../MergeSortDemo/MergeSortDemo';
import { Arrow, Star } from '../Icons';

// Body of one section card, shared by the bubble panel and the fallback page.
export default function SectionContent({ section, headingLevel = 'h2', headingId, linkedProject = null }) {
  const Heading = headingLevel;
  // Projects inside a section get the next heading level down
  const SubHeading = `h${Math.min(Number(headingLevel.slice(1)) + 1, 6)}`;

  return (
    <>
      {/* With an id the heading can take focus, so it's read out when the section opens */}
      <Heading id={headingId} tabIndex={headingId ? -1 : undefined} className="card__title">{section.title}</Heading>
      {section.summary && <p className="card__summary">{section.summary}</p>}

      {section.stack && (
        <ul className="card__chips" aria-label="Tech stack">
          {section.stack.map((item) => <li key={item} className="chip">{item}</li>)}
        </ul>
      )}

      {section.demo === 'parallel-merge-sort' && <MergeSortDemo />}

      {section.highlights && (
        <ul className="card__list">
          {section.highlights.map((item) => <li key={item}>{item}</li>)}
        </ul>
      )}

      {section.jobs && (
        <ul className="card__degrees">
          {section.jobs.map((job) => (
            <li key={job.company} className="card__degree">
              <SubHeading className="card__project-name">{job.company}</SubHeading>
              <p className="card__degree-name">{job.role}</p>
              {job.when && <p className="card__degree-note">{job.when}</p>}
              <ul className="card__chips card__job-stack" aria-label="Tech stack">
                {job.stack.map((item) => <li key={item} className="chip">{item}</li>)}
              </ul>
              <ul className="card__list">
                {job.highlights.map((item) => <li key={item}>{item}</li>)}
              </ul>
              {job.link && (
                <a className="card__link" href={job.link.href}>
                  {job.link.text}
                  <Arrow />
                </a>
              )}
            </li>
          ))}
        </ul>
      )}

      {/* In the open panel, a quick way to jump to any project */}
      {section.projects && headingId && (
        <nav className="card__jump" aria-label="Projects in this section">
          <ul>
            {section.projects.map((project) => (
              <li key={project.slug}>
                <a href={`#${project.slug}`}>{project.name}</a>
              </li>
            ))}
          </ul>
        </nav>
      )}

      {section.projects && (
        <ul className="card__projects">
          {section.projects.map((project) => (
            <li
              key={project.name}
              // headingId is only set in the open panel, so the fallback page
              // doesn't repeat the ids
              id={headingId && project.slug ? `project-${project.slug}` : undefined}
              className={`card__project${project.slug === linkedProject ? ' card__project--linked' : ''}`}
            >
              <SubHeading className="card__project-name" tabIndex={headingId ? -1 : undefined}>{project.name}</SubHeading>
              {project.context && <p className="card__degree-name">{project.context}</p>}
              <ul className="card__chips card__job-stack" aria-label={`${project.name} tech stack`}>
                {project.stack.map((item) => <li key={item} className="chip">{item}</li>)}
              </ul>
              {/* What the project is comes first, then what it looks like */}
              <p className="card__summary">{project.summary}</p>
              {project.shot && (
                <img
                  className="card__shot"
                  src={`${import.meta.env.BASE_URL}${project.shot.src}-1280.webp`}
                  srcSet={`${import.meta.env.BASE_URL}${project.shot.src}-640.webp 640w, ${import.meta.env.BASE_URL}${project.shot.src}-1280.webp 1280w`}
                  sizes="(max-width: 660px) 100vw, 620px"
                  width="1280"
                  height="800"
                  loading="lazy"
                  decoding="async"
                  alt={project.shot.alt}
                />
              )}
              <ul className="card__list">
                {project.highlights.map((item) => <li key={item}>{item}</li>)}
              </ul>
              {project.link && (
                <a className="card__link" href={project.link.href} target="_blank" rel="noopener noreferrer">
                  {project.link.text}
                  <span className="visually-hidden"> for {project.name}</span>
                  <Arrow />
                </a>
              )}
            </li>
          ))}
        </ul>
      )}

      {section.groups && (
        <dl className="card__groups">
          {section.groups.map((group) => (
            <div key={group.name} className="card__group">
              <dt>{group.name}</dt>
              <dd>
                {/* A skill is a plain name, or { name, where } when it says where it was used */}
                {group.items.every((item) => typeof item === 'string') ? (
                  <ul className="card__chips">
                    {group.items.map((item) => <li key={item} className="chip">{item}</li>)}
                  </ul>
                ) : (
                  <ul className="card__skills">
                    {group.items.map((item) => (
                      <li key={item.name} className="card__skill">
                        <span className="card__skill-name">{item.name}</span>
                        <span className="card__skill-where">{item.where}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </dd>
            </div>
          ))}
        </dl>
      )}

      {section.degrees && (
        <ul className="card__degrees">
          {section.degrees.map((item) => (
            <li key={item.school} className="card__degree">
              <SubHeading className="card__project-name">{item.school}</SubHeading>
              <p className="card__degree-name">{item.degree}</p>
              {item.note && <p className="card__degree-note">{item.note}</p>}
              {item.honors && (
                <ul className="card__honors" aria-label="Honors">
                  {item.honors.map((honor) => <li key={honor}><Star />{honor}</li>)}
                </ul>
              )}
              {item.coursework && (
                <>
                  <p className="card__subhead">Relevant coursework</p>
                  <ul className="card__coursework">
                    {item.coursework.map((course) => <li key={course}>{course}</li>)}
                  </ul>
                </>
              )}
            </li>
          ))}
        </ul>
      )}

      {section.link && (
        <a className="card__link" href={section.link.href} target="_blank" rel="noopener noreferrer">
          {section.link.text}
          <Arrow />
        </a>
      )}
    </>
  );
}
