# fatlumrexhepi.ch — redesign

Personal website of Fatlum Rexhepi, Computer Science student at the University of Zurich.
Visual basis: the Figma design "Fatlum Rexhepi Portfolio" (dark slate palette, Manrope + DM Mono).

Built with React, TypeScript, Vite and plain CSS. No UI library, no router, no CSS framework.

## Commands

```bash
npm install
npm run dev        # dev server on http://localhost:5173
npm run build      # type-check, then build to dist/
npm run preview    # serve the production build
```

`dist/` is a static site and can be deployed to any static host.

## Structure

```
index.html, projects/*.html   Entry pages (multi-page build; each sets data-page on #root)
public/assets/                CVs, certificates, favicon (copied as-is)
src/
  main.tsx                    Picks the page from #root's data attributes
  types.ts                    Content types
  content/                    All text and data: profile, skills, projects, experience
  components/                 Reusable UI: Nav, Footer, Section, SmartLink, Icon
  sections/                   Home page sections, each with its own CSS file
  pages/                      HomePage, ProjectPage (detail pages for featured projects)
  hooks/useActiveSection.ts   Highlights the nav link for the section in view
  lib/asset.ts                Resolves /public paths against Vite's base URL
  styles/                     tokens.css, base.css, layout.css
```

To change text, edit `src/content/`. Components only render that data.

## Content rules

- Only describe what exists in each project's code. No invented features or numbers.
- Skills separate what is used in projects from what is being learned.
- Unfinished learning paths are marked "in progress", never listed as certificates.
