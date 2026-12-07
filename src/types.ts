/** Shared content types. All site content lives in src/content and follows these shapes. */

export interface Link {
  label: string;
  href: string;
  /** Opens in a new tab with rel="noopener noreferrer". */
  external?: boolean;
  /** Language of the target document, e.g. "de" for the German CV. */
  hrefLang?: string;
}

export interface Profile {
  name: string;
  role: string;
  focus: string[];
  intro: string;
  availability: string;
  location: string;
  email: string;
  study: {
    university: string;
    degree: string;
    semester: string;
    major: string;
    minor: string;
    expectedGraduation: string;
  };
  links: {
    github: Link;
    linkedin: Link;
    cvEn: Link;
    cvDe: Link;
  };
}

export interface FocusLevel {
  level: string;
  value: string;
}

export interface SkillGroup {
  label: string;
  items: string[];
}

export interface LearningItem {
  name: string;
  note?: string;
}

export interface LearningGroup {
  area: string;
  items: LearningItem[];
}

/** One block of a project detail page. */
export type DetailBlock =
  | { kind: "paragraph"; text: string }
  | { kind: "list"; ordered?: boolean; items: string[] }
  | { kind: "code"; language: string; code: string; caption: string };

export interface DetailSection {
  heading: string;
  blocks: DetailBlock[];
}

export interface Project {
  slug: string;
  name: string;
  year: string;
  status?: string;
  summary: string;
  /** What I did and how; omitted for small projects. */
  contribution?: string;
  stack: string[];
  github?: string;
  /** Featured projects get a detail page and more space on the home page. */
  featured: boolean;
  detail?: {
    lead: string;
    role: string;
    sections: DetailSection[];
  };
}

export interface TimelineEntry {
  period: string;
  title: string;
  organisation: string;
  place?: string;
  /** One paragraph, or several short lines shown one below the other. */
  description?: string | string[];
  /** Several smaller positions grouped under one timeline entry. */
  roles?: Role[];
}

export interface Role {
  title: string;
  organisation: string;
  place?: string;
  period: string;
  note?: string;
}

export interface Certificate {
  name: string;
  issuer: string;
  /** Link to the certificate PDF; without it the entry is shown as plain text. */
  href?: string;
}

export interface Language {
  name: string;
  level: string;
}

export interface NavItem {
  id: string;
  label: string;
}
