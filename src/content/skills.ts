import type { LearningGroup, SkillGroup } from "../types";

/** Technologies used in actual projects or work. */
export const usedSkills: SkillGroup[] = [
  { label: "Primary language", items: ["Python"] },
  { label: "Backend & APIs", items: ["Flask", "REST APIs", "Jinja2"] },
  { label: "Databases & data", items: ["SQL", "SQLite", "SQLAlchemy", "NumPy"] },
  { label: "Automation & AI", items: ["Python scripting", "LLM APIs"] },
  { label: "Development tools", items: ["Git", "GitHub", "GitLab", "Pytest"] },
  {
    label: "Additional technologies",
    items: ["JavaScript", "TypeScript", "C", "React", "HTML", "CSS"],
  },
];

/** Current learning priorities. Unfinished paths are marked as in progress. */
export const learning: LearningGroup[] = [
  {
    area: "Software Engineering",
    items: [{ name: "Advanced Python" }, { name: "FastAPI & API Architecture" }, { name: "Software Testing" }],
  },
  {
    area: "Cybersecurity",
    items: [
      { name: "Networking Fundamentals" },
      { name: "Linux & Operating System Fundamentals" },
      { name: "Security Fundamentals" },
      { name: "Web Security Fundamentals" },
    ],
  },
  {
    area: "Practical Training",
    items: [
      { name: "TryHackMe - Pre Security", note: "In progress" },
      { name: "TryHackMe - Cyber Security 101", note: "In progress" },
    ],
  },
];

export const complementarySkills = "Additional experience with Microsoft 365, Adobe Creative Cloud and Figma.";
