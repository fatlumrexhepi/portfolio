import { profile } from "../content/profile";
import { SmartLink } from "../components/SmartLink";
import { Section } from "../components/Section";
import "./Contact.css";

export function Contact() {
  const { links } = profile;

  return (
    <Section id="contact" title="Contact">
      <div className="cols">
        <p className="contact__text">
          I’m currently open to <strong className="contact__highlight">internship</strong> and{" "}
          <strong className="contact__highlight">working student opportunities</strong> alongside my studies, with a
          particular interest in <span className="contact__hover">software engineering</span>,{" "}
          <span className="contact__hover">cybersecurity</span>, <span className="contact__hover">networking</span> and{" "}
          <span className="contact__hover">automation</span>. Whether you’d like to
          discuss a potential opportunity, share an interesting project or simply connect, feel free to reach out.
        </p>

        <dl className="rows contact__list">
          <div className="rows__row contact__row">
            <dt className="rows__label">Email</dt>
            <dd>
              <a className="text-link" href={`mailto:${profile.email}`}>
                {profile.email}
              </a>
            </dd>
          </div>
          <div className="rows__row contact__row">
            <dt className="rows__label">GitHub</dt>
            <dd>
              <SmartLink className="text-link" link={links.github}>
                github.com/fatlumrexhepi
              </SmartLink>
            </dd>
          </div>
          <div className="rows__row contact__row">
            <dt className="rows__label">LinkedIn</dt>
            <dd>
              <SmartLink className="text-link" link={links.linkedin}>
                Fatlum Rexhepi
              </SmartLink>
            </dd>
          </div>
          <div className="rows__row contact__row">
            <dt className="rows__label">CV</dt>
            <dd className="contact__cv">
              <SmartLink className="text-link" link={links.cvEn}>
                English (PDF)
              </SmartLink>
              <SmartLink className="text-link" link={links.cvDe}>
                German (PDF)
              </SmartLink>
            </dd>
          </div>
        </dl>
      </div>
    </Section>
  );
}
