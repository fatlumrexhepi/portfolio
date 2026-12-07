import { useEffect } from "react";
import { Footer } from "../components/Footer";
import { Nav } from "../components/Nav";
import { About } from "../sections/About";
import { Contact } from "../sections/Contact";
import { Experience } from "../sections/Experience";
import { Hero } from "../sections/Hero";
import { Projects } from "../sections/Projects";
import { Skills } from "../sections/Skills";

/**
 * Links from other pages (e.g. "All projects" -> /#projects) arrive before React has
 * rendered the sections, so the browser cannot find the anchor on its own. Jump to it
 * once the page is rendered and the fonts have loaded (they change the layout height).
 */
function useScrollToHash() {
  useEffect(() => {
    const id = decodeURIComponent(window.location.hash.slice(1));
    if (!id) return;

    const jump = () => document.getElementById(id)?.scrollIntoView({ behavior: "instant", block: "start" });
    jump();
    document.fonts?.ready.then(jump);
  }, []);
}

export function HomePage() {
  useScrollToHash();

  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <Nav onHome />
      <main id="main">
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Experience />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
