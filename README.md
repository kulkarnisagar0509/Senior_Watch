# SeniorWatch® Canada — Website

A modern, premium, responsive React website for SeniorWatch, a Canadian healthcare
and senior care company based in Saint John, New Brunswick.

> **Status:** Home page only — awaiting design review & approval before other pages
> are built (per project requirements).

## Tech Stack

- **React 18** + **Vite**
- **React Router** (routes wired, ready for future pages)
- **Tailwind CSS** (SeniorWatch brand theme)
- **Framer Motion** (subtle fade / slide / zoom reveals)
- **React Icons**
- **Swiper** (available if needed for future carousels)

## Getting Started

```bash
npm install
npm run dev      # start dev server (http://localhost:5173)
npm run build    # production build
npm run preview  # preview production build
```

## Project Structure

```
src/
├── components/
│   ├── layout/      # TopBar, Header, Footer
│   ├── sections/    # Hero, ServicesPreview, About, EducationalVideos,
│   │                # CoursesWorkshops, CareerCTA
│   └── ui/          # Button, Container, SectionHeading, Reveal (animation)
├── data/
│   └── content.js   # All editable copy & structured content
├── pages/
│   └── Home.jsx     # The only page built at this stage
├── App.jsx          # Layout shell + routing
├── main.jsx
└── index.css        # Tailwind layers + base styles
public/
├── favicon.svg
└── images/          # Placeholder SVGs — swap for real SeniorWatch assets
```

## Design System

| Token        | Value      | Usage                                   |
| ------------ | ---------- | --------------------------------------- |
| Primary      | `#e4edb6`  | Soft accents, secondary buttons, top bar |
| Secondary    | `#3d6a5c`  | Brand green, primary buttons, footer    |
| Secondary hover | `#2f5649` | Button hover states                     |
| Background   | `#ffffff` / `#f8f8f8` | Page backgrounds                |
| Text         | `#2d2d2d` / `#555555` | Headings / body copy                |

Typography: **Poppins** (headings), **Manrope / Inter** (body).

## Editing Content

All copy is centralized in [`src/data/content.js`](src/data/content.js) — update text,
links, course dates, and image paths there without touching component code.

## Replacing Images

Placeholder SVGs live in `public/images/`. To use the real SeniorWatch photo assets,
drop the real files into `public/images/` (keep the same filenames, or update the
paths in `src/data/content.js`).

## Notes on Routing

Per requirements, only the **Home** page exists. All navigation links use correct
React Router paths (`/about`, `/services`, `/care-ed`, `/contact`, etc.) so they are
ready for integration. Until those pages are created, unknown routes redirect to `/`
to avoid broken/empty pages.