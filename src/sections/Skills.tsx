import { complementarySkills, learning, usedSkills } from "../content/skills";
import { Section } from "../components/Section";
import "./Skills.css";

export function Skills() {
  return (
    <Section
      id="skills"
      title="Technical skills"
      note="What I have used in projects so far, and what I'm learning now."
      alt
    >
      <div className="cols">
        <div className="skills__used">
          <h3 className="subhead">Technical experience</h3>
          <dl className="rows">
            {usedSkills.map((group) => (
              <div key={group.label} className="rows__row skills__row">
                <dt className="rows__label">{group.label}</dt>
                <dd>
                  <ul className="skills__items">
                    {group.items.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </dd>
              </div>
            ))}
          </dl>
          <p className="skills__note">{complementarySkills}</p>
        </div>

        <div className="card skills__learning">
          <h3 className="subhead">Currently learning</h3>
          <div className="skills__areas">
            {learning.map((group) => (
              <div key={group.area} className="skills__area">
                <h4>{group.area}</h4>
                <ul>
                  {group.items.map((item) => (
                    <li key={item.name}>
                      {item.name}
                      {item.note && <span className="skills__status">{item.note}</span>}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </div>
    </Section>
  );
}
