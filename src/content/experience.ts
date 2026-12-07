import type { Certificate, Language, TimelineEntry } from "../types";
import { asset } from "../lib/asset";

export const education: TimelineEntry[] = [
  {
    period: "2025 – 2028 (expected)",
    title: "BSc Computer Science",
    organisation: "University of Zurich",
    description: ["Major: Software Systems", "Minor: Information Systems", "Currently in the 3rd semester"],
  },
  {
    period: "2021 – 2025",
    title: "Swiss Matura",
    organisation: "Kantonsschule Baden",
    description: [
      "Major subject: Economics and Law",
      "Minor subject: Computer Science",
      "Computer Science (core subject): 6.0 / 6.0",
    ],
  },
];

export const work: TimelineEntry[] = [
  {
    period: "Since Sep 2026",
    title: "Web Developer",
    organisation: "LoliT",
    place: "Freelance",
    description:
      "Client websites from the requirements through to implementation and later changes. " +
      "I use AI-assisted development tools as part of the workflow.",
  },
  {
    period: "Since Sep 2025",
    title: "Mathematics Tutor",
    organisation: "Lernakademie Oase",
    place: "Spreitenbach",
    description: "Tutoring secondary school students. Some of my students have moved up from Sek B to Sek A.",
  },
  {
    period: "2023 – 2024",
    title: "Earlier jobs",
    organisation: "Three part-time positions alongside school",
    roles: [
      {
        title: "Customer Service Associate",
        organisation: "Wonder Waffel",
        place: "Spreitenbach",
        period: "Jul – Dec 2024",
      },
      {
        title: "Teaching Assistant",
        organisation: "Kantonsschule Baden",
        place: "Baden",
        period: "Jan – Jul 2024",
        note: "Chagall support programme",
      },
      {
        title: "Sales Advisor",
        organisation: "Pandora",
        place: "Spreitenbach",
        period: "Nov 2023 – Jul 2024",
        note: "Including one week as acting store manager",
      },
    ],
  },
];

export const certificates: Certificate[] = [
  { name: "Learn Python 3", issuer: "Codecademy", href: asset("assets/certificates/codecademy-learn-python-3.pdf") },
  {
    name: "Object-Oriented Programming with Python",
    issuer: "Codecademy",
    href: asset("assets/certificates/codecademy-oop-python.pdf"),
  },
  { name: "Learn C: Introduction", issuer: "Codecademy", href: asset("assets/certificates/codecademy-learn-c.pdf") },
  { name: "Learn JavaScript", issuer: "Scrimba", href: asset("assets/certificates/scrimba-learn-javascript.pdf") },
  { name: "Learn HTML and CSS", issuer: "Scrimba", href: asset("assets/certificates/scrimba-html-css-advanced.pdf") },
  { name: "Cambridge C2 Proficiency", issuer: "Cambridge English, 2024", href: asset("assets/certificates/cambridge-c2-proficiency.pdf") },
];

export const languages: Language[] = [
  { name: "German", level: "C2" },
  { name: "English", level: "C2" },
  { name: "Albanian", level: "C2" },
  { name: "French", level: "B2" },
  { name: "Arabic", level: "B2" },
];
