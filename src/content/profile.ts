import type { FocusLevel, NavItem, Profile } from "../types";
import { asset } from "../lib/asset";

export const profile: Profile = {
  name: "Fatlum Rexhepi",
  role: "Computer Science Student · Aspiring Software Engineer",
  focus: ["Software Engineering", "Python", "Automation"],
  intro:
    "I’m a Computer Science student with a strong interest in software engineering, computer systems and cybersecurity. " +
    "Through personal and academic projects, I’ve gained practical experience in software development, " +
    "particularly with Python and automation. Alongside my studies, I’m expanding my knowledge of networking, " +
    "Linux and security, driven by a curiosity about how systems work and how they can be made more secure.",
  availability: "Open to internships and working-student positions",
  location: "Zurich, Switzerland",
  email: "refatlum@gmail.com",
  study: {
    university: "University of Zurich",
    degree: "BSc Computer Science",
    semester: "3rd semester",
    major: "Software Systems",
    minor: "Information Systems",
    expectedGraduation: "2028",
  },
  links: {
    github: { label: "GitHub", href: "https://github.com/fatlumrexhepi", external: true },
    linkedin: {
      label: "LinkedIn",
      href: "https://www.linkedin.com/in/fatlum-rexhepi-7b823528a/",
      external: true,
    },
    cvEn: { label: "CV (EN)", href: asset("assets/cv/fatlum-rexhepi-cv-en.pdf") },
    cvDe: { label: "CV (DE)", href: asset("assets/cv/fatlum-rexhepi-cv-de.pdf"), hrefLang: "de" },
  },
};

/** How the professional identity is weighted, from current to long-term. */
export const focusLevels: FocusLevel[] = [
  { level: "Core discipline", value: "Software Engineering" },
  { level: "Practical experience", value: "Python, Software Development & Automation" },
  { level: "Current interests", value: "Computer Systems, Networking & Applied AI" },
  { level: "Long-term direction", value: "Cybersecurity" },
];

export const about: string[] = [
  "I’m currently in my third semester of a BSc in Computer Science at the University of Zurich, majoring in " +
    "Software Systems with a minor in Information Systems. Before that, I completed my Swiss Matura at " +
    "Kantonsschule Baden, with computer science as a minor subject.",
  "What interests me most about computer science is understanding how things work beneath the surface. " +
    "Through academic and personal projects, I’ve gained practical experience in software development, " +
    "automation, databases and API integration. I enjoy solving technical problems, exploring new technologies " +
    "and finding ways to make systems more efficient and reliable.",
  "Beyond software engineering, I’m particularly interested in computer systems, networking and cybersecurity. " +
    "I’m actively developing my knowledge in these areas through independent learning and hands-on training on " +
    "platforms such as TryHackMe. I’m looking for opportunities to apply my existing skills, contribute to " +
    "meaningful technical projects and continue growing in a professional environment.",
];

export const navItems: NavItem[] = [
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "projects", label: "Projects" },
  { id: "experience", label: "Experience & Qualifications" },
  { id: "contact", label: "Contact" },
];
