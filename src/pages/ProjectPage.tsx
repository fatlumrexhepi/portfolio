import { Footer } from "../components/Footer";
import { Icon } from "../components/Icon";
import { Nav } from "../components/Nav";
import { SmartLink } from "../components/SmartLink";
import { asset } from "../lib/asset";
import type { DetailBlock, Project } from "../types";
import "./ProjectPage.css";

function Block({ block }: { block: DetailBlock }) {
  switch (block.kind) {
    case "paragraph":
      return <p>{block.text}</p>;
    case "list": {
      const List = block.ordered ? "ol" : "ul";
      return (
        <List className={`article__list${block.ordered ? " article__list--ordered" : ""}`}>
          {block.items.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </List>
      );
    }
    case "code":
      return (
        <figure className="article__code">
          <pre>
            <code className={`language-${block.language}`}>{block.code}</code>
          </pre>
          <figcaption>{block.caption}</figcaption>
        </figure>
      );
  }
}

export function ProjectPage({ project }: { project: Project }) {
  const detail = project.detail;
  if (!detail) return null;

  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <Nav onHome={false} />
      <main id="main" className="container">
        <a className="article__back arrow-link" href={`${asset("")}#projects`}>
          <span aria-hidden="true">←</span> All projects
        </a>

        <article className="article">
          <header className="article__header">
            <h1 className="article__title">{project.name}</h1>
            <p className="article__lead">{detail.lead}</p>

            <dl className="article__facts">
              <div>
                <dt>Year</dt>
                <dd>
                  {project.year}
                  {project.status && `, ${project.status.toLowerCase()}`}
                </dd>
              </div>
              <div>
                <dt>My role</dt>
                <dd>{detail.role}</dd>
              </div>
              <div>
                <dt>Technologies</dt>
                <dd>{project.stack.join(", ")}</dd>
              </div>
              {project.github && (
                <div>
                  <dt>Source</dt>
                  <dd>
                    <SmartLink className="arrow-link" link={{ label: "GitHub", href: project.github, external: true }}>
                      {project.github.replace("https://", "")}
                      <Icon name="external" className="icon arrow-link__icon" />
                    </SmartLink>
                  </dd>
                </div>
              )}
            </dl>
          </header>

          {detail.sections.map((section) => (
            <section key={section.heading} className="article__section">
              <h2>{section.heading}</h2>
              {section.blocks.map((block, i) => (
                <Block key={i} block={block} />
              ))}
            </section>
          ))}
        </article>
      </main>
      <Footer />
    </>
  );
}
