import { profile } from "../content/profile";
import { Icon } from "../components/Icon";
import { NetworkBackground } from "../components/NetworkBackground";
import { SmartLink } from "../components/SmartLink";
import "./Hero.css";

export function Hero() {
  const { study, links } = profile;

  return (
    <section className="hero" id="top" aria-labelledby="hero-name">
      <NetworkBackground />
      <div className="hero__inner container">
        <div className="hero__main">
          <p className="hero__availability">
            <span className="hero__dot" aria-hidden="true" />
            {profile.availability}
          </p>

          <h1 className="hero__name" id="hero-name">
            {profile.name}
          </h1>
          <p className="hero__role">{profile.role}</p>

          <ul className="hero__focus" aria-label="Focus">
            {profile.focus.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>

          <p className="hero__intro">{profile.intro}</p>

          <div className="hero__actions">
            <a className="btn btn--primary" href={`mailto:${profile.email}`}>
              <Icon name="mail" />
              Email
            </a>
            <SmartLink className="btn" link={links.github} />
            <SmartLink className="btn" link={links.linkedin} />
            <SmartLink className="btn" link={links.cvEn} aria-label="Download CV in English">
              <Icon name="download" />
              {links.cvEn.label}
            </SmartLink>
            <SmartLink className="btn" link={links.cvDe} aria-label="Download CV in German">
              <Icon name="download" />
              {links.cvDe.label}
            </SmartLink>
          </div>
        </div>

        <aside className="card hero__study" aria-label="Studies">
          <p className="hero__study-uni">{study.university}</p>
          <p className="hero__study-degree">
            {study.degree} <span aria-hidden="true">-</span> {study.semester}
          </p>
          <dl className="hero__study-facts">
            <div>
              <dt>Major</dt>
              <dd>{study.major}</dd>
            </div>
            <div>
              <dt>Minor</dt>
              <dd>{study.minor}</dd>
            </div>
            <div>
              <dt>Expected graduation</dt>
              <dd>{study.expectedGraduation}</dd>
            </div>
          </dl>
        </aside>
      </div>
    </section>
  );
}
