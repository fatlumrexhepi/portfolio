import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
// Global styles first, so component styles can refine the shared classes.
import "./styles/tokens.css";
import "./styles/base.css";
import "./styles/layout.css";
import { findProject } from "./content/projects";
import { HomePage } from "./pages/HomePage";
import { ProjectPage } from "./pages/ProjectPage";

/**
 * Each HTML entry (index.html, projects/*.html) mounts the same bundle and declares
 * which page it is via data attributes on #root. No client-side router is needed.
 */
const root = document.getElementById("root");
if (!root) throw new Error("Missing #root element");

const { page, project: slug } = root.dataset;
const project = page === "project" && slug ? findProject(slug) : undefined;

createRoot(root).render(
  <StrictMode>{project ? <ProjectPage project={project} /> : <HomePage />}</StrictMode>,
);
