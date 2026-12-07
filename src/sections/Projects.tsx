import { featuredProjects, otherProjects } from "../content/projects";
import { profile } from "../content/profile";
import { Icon } from "../components/Icon";
import { SmartLink } from "../components/SmartLink";
import { Section } from "../components/Section";
import { asset } from "../lib/asset";
import type { Project } from "../types";
import "./Projects.css";

function StackList({ stack }: { stack: string[] }) {
  return (
    <ul className="stack" aria-label="Technologies">
      {stack.map((tech) => (
        <li key={tech}>{tech}</li>
      ))}
    </ul>
  );
}

function GitHubLink({ href, name }: { href: string; name: string }) {
  return (
    <SmartLink
      className="arrow-link"
      link={{ label: "GitHub", href, external: true }}
      aria-label={`${name} on GitHub (opens in a new tab)`}
    >
      GitHub <Icon name="external" className="icon arrow-link__icon" />
    </SmartLink>
  );
}

function FeaturedProject({ project }: { project: Project }) {
  const headingId = `project-${project.slug}`;

  return (
    <article className="featured" aria-labelledby={headingId}>
      <header className="featured__head">
        <h3 className="featured__name" id={headingId}>
          {project.name}
        </h3>
        <p className="featured__meta mono">
          {project.year}
          {project.status && ` · ${project.status}`}
        </p>
      </header>

      <p className="featured__summary">{project.summary}</p>
      {project.contribution && <p className="featured__contribution">{project.contribution}</p>}

      <footer className="featured__foot">
        <StackList stack={project.stack} />
        <div className="featured__links">
          {project.detail && (
            <a
              className="arrow-link"
              href={asset(`projects/${project.slug}.html`)}
              aria-label={`${project.name} project details`}
            >
              Project details <Icon name="arrowRight" className="icon arrow-link__icon" />
            </a>
          )}
          {project.github && <GitHubLink href={project.github} name={project.name} />}
        </div>
      </footer>
    </article>
  );
}

export function Projects() {
  return (
    <Section
      id="projects"
      title="Selected projects"
      note="Personal projects exploring software development, automation and practical applications of technology."
    >
      <div className="projects__featured">
        {featuredProjects.map((project) => (
          <FeaturedProject key={project.slug} project={project} />
        ))}
      </div>

      <h3 className="projects__more-title">Additional projects</h3>
      <ul className="projects__more">
        {otherProjects.map((project) => (
          <li key={project.slug} className="minor">
            <div className="minor__head">
              <h4 className="minor__name">{project.name}</h4>
              <span className="minor__meta mono">{project.year}</span>
            </div>
            <p className="minor__summary">{project.summary}</p>
            <StackList stack={project.stack} />
            {project.github && (
              <SmartLink
                className="minor__github"
                link={{ label: "GitHub", href: project.github, external: true }}
                aria-label={`${project.name} on GitHub (opens in a new tab)`}
              >
                <Icon name="github" className="icon minor__github-icon" />
              </SmartLink>
            )}
          </li>
        ))}
      </ul>

      <p className="projects__all">
        More on{" "}
        <SmartLink className="text-link" link={profile.links.github}>
          GitHub
        </SmartLink>
        .
      </p>
    </Section>
  );
}
