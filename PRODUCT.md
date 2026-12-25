# Product

<!-- impeccable:product-schema 1 -->

> Written without an interview (the revamp ran unattended). Facts below come from the
> repository's own copy, data files and routes. Lines marked **[inferred]** are
> assumptions drawn from that evidence and should be confirmed by Darío.

## Platform

web

## Users

- **Recruiters and hiring managers** (Argentina and abroad) evaluating Darío for software
  roles: they arrive from LinkedIn, the CV or a job application and want to confirm
  seniority, stack and track record quickly, then download the CV or get in touch. **[inferred]**
- **Engineering peers and leads** checking his projects and code (GitHub links). **[inferred]**
- **Darío himself**, who uses the unlisted tools `/jobs`, `/jobs/relocate` and `/interviews`
  (job board aggregation and interview prep). These are private utilities, not the public face.

## Product Purpose

Personal site of Darío Villar, Lead Software Engineer and Civil Engineer (UTN FRBA) based in
Buenos Aires. It presents who he is (Home, About / Sobre mí), what he has built (Portfolio of
14 projects with screenshots, dates, stack and links), his résumé (`/cv`, `/cv/es`, `/cv/en`,
printable A4) and a way to contact him (Contacto: CV preview and download, certificate list,
message form via formsubmit.co). Success: a visitor leaves convinced of his seniority and
either downloads the CV, opens a project, or sends a message. **[inferred success metric]**

## Positioning

A software lead who is also a graduated civil engineer: enterprise platforms for Chevron,
ExxonMobil, Essen and Argentina's national procurement office (COMPR.AR / CONTRAT.AR), plus
award-winning engineering software (1st prize, AIE national app contest, foundation design).
The bridge between software and civil/structural engineering is the thing a neighbouring
developer portfolio cannot claim. The About copy states the goal of combining both fields.

## Operating Context

- Bilingual: Spanish (default) and English, toggled in the navbar and remembered in
  localStorage. Every string has an ES and EN version.
- Dark/light theme toggle, remembered in localStorage (dark is the default today).
- Visitors frequently on mobile (LinkedIn app in-app browser). **[inferred]**
- The CV route doubles as the print source for the PDF résumé; print styles must keep working.

## Capabilities and Constraints

- Create React App (react-scripts 5), React 18, react-router 6, react-bootstrap 2,
  Bootstrap 5 CSS from CDN, Sass, Font Awesome 5 from CDN, Vercel Analytics + GA.
- Routes that must keep working: `/`, `/sobremi`, `/portfolio`, `/cv`, `/cv/es`, `/cv/en`,
  `/contacto`, `/jobs`, `/jobs/relocate`, `/interviews`.
- Content lives in `src/data/sobreMi.json`, `src/data/proyectos.json`,
  `src/assets/certificates/index.js` and inline in components. Content and claims must not be
  changed or invented.
- Deployed on Vercel (dariovillar.vercel.app).

## Brand Commitments

- Name: "Darío Villar" (accented in Spanish copy).
- Existing favicon/logo mark at `public/favicon.png` / `src/assets/favicon.png`.
- No binding palette or typeface: the previous teal-to-violet gradient look is being replaced.

## Evidence on Hand

- Portrait: `src/assets/foto.webp`. Section photos: `fotochevron.jpg`, `fotoconst.jpg`,
  `fotodev.jpg`, `fotoessen.jpg`, `fotoexxon.jpg`, `fotooncjgm.jpg`.
- Project screenshots: `src/assets/screenshots/*` (3–7 per project).
- CV PDFs (ES/EN), certificate PDFs under `public/certificates/`, `public/comprobante.pdf`
  (approved subjects), `public/trabajos.pdf` (university projects).
- Quantified achievements already written in the data (business value, savings, tickets,
  GPA). No testimonials, client logos or press exist; none may be fabricated.

## Product Principles

1. Proof over adjectives: let real numbers, projects and documents carry the case.
2. Two disciplines, one person: software and civil engineering are shown together, not hidden.
3. Bilingual parity: nothing exists in one language only.
4. Fast and readable on a phone in a recruiter's in-app browser.

## Accessibility & Inclusion

WCAG 2.1 AA as the working bar: contrast, keyboard access to every control (theme and
language toggles included), visible focus, reduced-motion support. **[inferred standard]**
