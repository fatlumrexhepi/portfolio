import { about, focusLevels } from "../content/profile";
import { Section } from "../components/Section";
import "./About.css";

export function About() {
  return (
    <Section id="about" title="About">
      <div className="cols cols--lead">
        <div className="about__text prose">
          {about.map((paragraph) => (
            <p key={paragraph.slice(0, 32)}>{paragraph}</p>
          ))}
        </div>

        <aside className="card about__focus" aria-labelledby="focus-title">
          <h3 className="subhead" id="focus-title">
            Technical focus
          </h3>
          <dl>
            {focusLevels.map(({ level, value }) => (
              <div key={level} className="about__focus-row">
                <dt>{level}</dt>
                <dd>{value}</dd>
              </div>
            ))}
          </dl>
        </aside>
      </div>
    </Section>
  );
}
