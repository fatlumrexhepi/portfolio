import { certificates, education, languages, work } from "../content/experience";
import { Icon } from "../components/Icon";
import { Section } from "../components/Section";
import type { TimelineEntry } from "../types";
import "./Experience.css";

/** Keeps the arrow on the same line as the last word, so it never wraps on its own. */
function NameWithArrow({ name }: { name: string }) {
  const split = name.lastIndexOf(" ");
  const head = split === -1 ? "" : name.slice(0, split + 1);
  const last = name.slice(split + 1);

  return (
    <>
      {head}
      <span className="certs__nowrap">
        {last}
        <Icon name="external" className="icon certs__icon" />
      </span>
    </>
  );
}

function Timeline({ title, entries }: { title: string; entries: TimelineEntry[] }) {
  return (
    <div className="timeline">
      <h3 className="timeline__title">{title}</h3>
      <ol className="timeline__list">
        {entries.map((entry) => (
          <li key={entry.title + entry.period} className="timeline__item">
            <p className="timeline__period mono">{entry.period}</p>
            <h4 className="timeline__role">{entry.title}</h4>
            <p className="timeline__org">
              {entry.organisation}
              {entry.place && <span className="timeline__place"> · {entry.place}</span>}
            </p>
            {typeof entry.description === "string" && <p className="timeline__desc">{entry.description}</p>}
            {Array.isArray(entry.description) && (
              <ul className="timeline__desc timeline__lines">
                {entry.description.map((line) => (
                  <li key={line}>{line}</li>
                ))}
              </ul>
            )}
            {entry.roles && (
              <ul className="roles">
                {entry.roles.map((role) => (
                  <li key={role.title + role.organisation} className="roles__item">
                    <div className="roles__head">
                      <span className="roles__title">{role.title}</span>
                      <span className="roles__period mono">{role.period}</span>
                    </div>
                    <p className="roles__org">
                      {role.organisation}
                      {role.place && <span className="timeline__place"> · {role.place}</span>}
                    </p>
                    {role.note && <p className="roles__note">{role.note}</p>}
                  </li>
                ))}
              </ul>
            )}
          </li>
        ))}
      </ol>
    </div>
  );
}

export function Experience() {
  return (
    <Section id="experience" title="Education & experience" alt>
      <div className="experience">
        <Timeline title="Education" entries={education} />
        <Timeline title="Work" entries={work} />
      </div>

      <div className="credentials">
        <div>
          <h3 className="credentials__title">Certificates</h3>
          <ul className="certs">
            {certificates.map((cert) => (
              <li key={cert.name} className="certs__item">
                {cert.href ? (
                  <a className="certs__name certs__link" href={cert.href} target="_blank" rel="noopener noreferrer">
                    <NameWithArrow name={cert.name} />
                    <span className="visually-hidden"> (PDF, opens in a new tab)</span>
                  </a>
                ) : (
                  <span className="certs__name">{cert.name}</span>
                )}
                <span className="certs__issuer">{cert.issuer}</span>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="credentials__title">Languages</h3>
          <dl className="credentials__languages">
            {languages.map((lang) => (
              <div key={lang.name}>
                <dt>{lang.name}</dt>
                <dd className="mono">{lang.level}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </Section>
  );
}
