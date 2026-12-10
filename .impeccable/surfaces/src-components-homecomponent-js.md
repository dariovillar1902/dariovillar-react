---
version: 1
slug: "src-components-homecomponent-js"
primary_target: "src/components/HomeComponent.js"
related_targets: ["src/components/PortfolioComponent.js","src/components/SobreMiComponent.js","src/components/ContactoComponent.js","src/components/CVComponent.js"]
---

# Surface brief: public portfolio (Home, Sobre mí, Portfolio, Contacto, CV)

Scope: the public face at `/`, `/sobremi`, `/portfolio`, `/contacto`, `/cv*`. Visitor mode: Experience.
Audience: recruiters and engineering peers checking seniority, stack and real work, often on a phone.
Job: understand who Darío is in one viewport, open real projects, download the CV or write.
Constraints: all copy, data, links, routes, ES/EN parity, dark/light toggle, print CV kept intact.
Mobile adaptation (cited): below 576px the render becomes a 104px plate in the sign's top-right corner so the foot band's primary action stays inside a 390x844 first viewport; the contract's stacked render pushed it below the fold.
Unattended run: no decision page or interview was possible; the assigned direction was built as dealt.

Roll verdicts (fused against the assigned direction; audience identification / product clarity):
- neubrutalist-award-grade: declined. Raise kept: one border token and one spacing rhythm lock every panel to a single grid.
- art-paul-magazine-program: declined. Raise kept: one spot colour (safety yellow) used once per view, for the live/active state only.
- one-bit-desktop: declined. Raise kept: strict state vocabulary, pressing inverts the panel colours, chosen options carry an explicit mark.
- night-flight-six-pack: declined. Raise kept: every data field reads in a fixed order, label then value, never a value alone.
- daylight-section: competitive (audience axis only). Raise kept: dates, durations and figures set in tabular numerals.
- sneaker-box-stacks: declined. Raise kept: every project sign shares one label grid (obra, fecha, plazo, tecnologías).

## Direction contract

THESIS: The site is a cartel de obra, the signboard every Argentine construction site mounts at its fence: a person who builds both software and buildings announces his works the way a public work does. It refuses the developer-portfolio default of a dark hero with a gradient name, particles and glassy cards.

OWN-WORLD: Obra blue enamel panels (deep blue, white set type) bolted onto a pale concrete ground; a thin celeste band and galvanised grey frame edges; safety yellow only for the live state. Encode Sans (Impallari, Argentina) in condensed black caps for panel headings, regular width for text. Ruled label/value rows, square corners, corner bolts, hazard stripes only on the avance-de-obra bar.

STORY: The visitor reads the name, the two professions and the current works on the sign, sees the render (his portrait), then opens projects, each its own small cartel, downloads the CV or writes a message.

FIRST VIEWPORT: Home is one large cartel filling the viewport width (max ~1200px) on two steel posts: name at display scale top-left, professions under it, a ruled field table (current works, location, stack) left, portrait as the render right, and a bottom band with Portfolio, CV and LinkedIn/GitHub as the primary actions. Mobile stacks render above fields; posts hidden.

FORM: cartel de obra (site signboard), position 7 of my ordered list; seed:8b8c414d2dfc65e5. Signature interaction: buttons and project signs invert blue/white on press; avance-de-obra bars fill once on load, still under reduced motion.

FINISH: unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance
