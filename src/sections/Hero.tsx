import { useEffect, useRef } from "react";
import { profile } from "../content/profile";
import { Icon } from "../components/Icon";
import { SmartLink } from "../components/SmartLink";
import "./Hero.css";

/**
 * Feeds the pointer position into CSS variables for the grid highlight in Hero.css.
 * Updates the style directly (no React re-render) and at most once per frame.
 * Skipped on touch devices and with reduced motion.
 */
function useGridHighlight() {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const hero = ref.current;
    if (!hero) return;

    const query = window.matchMedia("(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)");
    if (!query.matches) return;

    let frame = 0;

    const onMove = (event: PointerEvent) => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const rect = hero.getBoundingClientRect();
        hero.style.setProperty("--grid-x", `${event.clientX - rect.left}px`);
        hero.style.setProperty("--grid-y", `${event.clientY - rect.top}px`);
      });
      hero.classList.add("hero--lit");
    };

    const onLeave = () => hero.classList.remove("hero--lit");

    hero.addEventListener("pointermove", onMove);
    hero.addEventListener("pointerleave", onLeave);
    return () => {
      cancelAnimationFrame(frame);
      hero.removeEventListener("pointermove", onMove);
      hero.removeEventListener("pointerleave", onLeave);
    };
  }, []);

  return ref;
}

export function Hero() {
  const { study, links } = profile;
  const heroRef = useGridHighlight();

  return (
    <section ref={heroRef} className="hero" id="top" aria-labelledby="hero-name">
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

        <aside className="hero__study" aria-label="Studies">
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
