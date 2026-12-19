---
name: Darío Villar
description: A software lead who is also a civil engineer, announced the way a public work announces itself, on a cartel de obra.
colors:
  panel: "#1c3f94"
  panel-deep: "#14306f"
  panel-night: "#2147a3"
  panel-deep-night: "#18367f"
  panel-ink: "#ffffff"
  panel-ink-soft: "#c7d4f1"
  panel-ink-soft-night: "#d3ddf5"
  panel-rule: "rgba(255, 255, 255, 0.26)"
  celeste: "#74acdf"
  safety: "#ffc61a"
  safety-stripe: "#e0a800"
  steel: "#9aa3ad"
  steel-dark: "#6b7580"
  steel-night: "#5d6773"
  steel-dark-night: "#444d58"
  ground: "#e6e8ea"
  ground-raised: "#f4f5f6"
  ground-night: "#17191c"
  ground-raised-night: "#202327"
  ink: "#0e1a2b"
  ink-soft: "#3b4859"
  ink-night: "#eceeef"
  ink-soft-night: "#b0b5ba"
  rule: "rgba(14, 26, 43, 0.18)"
  rule-night: "rgba(236, 238, 239, 0.16)"
typography:
  display:
    fontFamily: "Encode Sans Condensed, Arial Narrow, sans-serif"
    fontSize: "clamp(3.25rem, 9vw, 7.5rem)"
    fontWeight: 900
    lineHeight: 0.88
    letterSpacing: "-0.01em"
  headline:
    fontFamily: "Encode Sans Condensed, Arial Narrow, sans-serif"
    fontSize: "clamp(2.5rem, 6vw, 4.5rem)"
    fontWeight: 900
    lineHeight: 1.05
    letterSpacing: "0em"
  section:
    fontFamily: "Encode Sans Condensed, Arial Narrow, sans-serif"
    fontSize: "clamp(1.75rem, 3vw, 2.25rem)"
    fontWeight: 900
    lineHeight: 1.05
  title:
    fontFamily: "Encode Sans Condensed, Arial Narrow, sans-serif"
    fontSize: "1.35rem"
    fontWeight: 900
    lineHeight: 1.05
  roles:
    fontFamily: "Encode Sans Condensed, Arial Narrow, sans-serif"
    fontSize: "clamp(1.15rem, 2.2vw, 1.6rem)"
    fontWeight: 800
    letterSpacing: "0.03em"
  body:
    fontFamily: "Encode Sans, system-ui, -apple-system, Segoe UI, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.6
  value:
    fontFamily: "Encode Sans, system-ui, -apple-system, Segoe UI, sans-serif"
    fontSize: "1rem"
    fontWeight: 500
    fontFeature: "tnum"
  button:
    fontFamily: "Encode Sans Condensed, Arial Narrow, sans-serif"
    fontSize: "1rem"
    fontWeight: 800
    letterSpacing: "0.04em"
  label:
    fontFamily: "Encode Sans Condensed, Arial Narrow, sans-serif"
    fontSize: "0.8rem"
    fontWeight: 700
    letterSpacing: "0.08em"
rounded:
  none: "0px"
spacing:
  space-1: "4px"
  space-2: "8px"
  space-3: "16px"
  space-4: "24px"
  space-5: "40px"
  space-6: "64px"
  space-7: "104px"
  frame: "6px"
  page-max: "1200px"
components:
  button-obra:
    backgroundColor: "{colors.panel}"
    textColor: "{colors.panel-ink}"
    typography: "{typography.button}"
    rounded: "{rounded.none}"
    padding: "10px 20px"
    height: "44px"
  button-obra-hover:
    backgroundColor: "{colors.panel-deep}"
    textColor: "{colors.panel-ink}"
  button-obra-active:
    backgroundColor: "{colors.panel-ink}"
    textColor: "{colors.panel}"
  button-ghost:
    backgroundColor: "transparent"
    textColor: "{colors.ink}"
    typography: "{typography.button}"
    rounded: "{rounded.none}"
    padding: "10px 20px"
    height: "44px"
  button-ghost-hover:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.ground}"
  button-on-panel:
    backgroundColor: "{colors.panel-ink}"
    textColor: "{colors.panel}"
    typography: "{typography.button}"
    rounded: "{rounded.none}"
    padding: "10px 20px"
    height: "44px"
  button-on-panel-hover:
    backgroundColor: "{colors.celeste}"
    textColor: "{colors.ink}"
  button-on-panel-active:
    backgroundColor: "{colors.panel}"
    textColor: "{colors.panel-ink}"
  button-plate:
    backgroundColor: "transparent"
    textColor: "{colors.panel-ink}"
    typography: "{typography.button}"
    rounded: "{rounded.none}"
    padding: "10px 20px"
    height: "44px"
  cartel:
    backgroundColor: "{colors.panel}"
    textColor: "{colors.panel-ink}"
    rounded: "{rounded.none}"
    padding: "{spacing.space-5}"
  obra-sign:
    backgroundColor: "{colors.panel}"
    textColor: "{colors.panel-ink}"
    rounded: "{rounded.none}"
  obra-sign-active:
    backgroundColor: "{colors.panel-ink}"
    textColor: "{colors.panel}"
  obra-sign-action:
    backgroundColor: "{colors.panel-ink}"
    textColor: "{colors.panel}"
    typography: "{typography.button}"
    padding: "12px 24px"
  field-input:
    backgroundColor: "{colors.panel-ink}"
    textColor: "{colors.ink}"
    rounded: "{rounded.none}"
    padding: "10px 12px"
    height: "46px"
  bar-control:
    backgroundColor: "transparent"
    textColor: "{colors.ink}"
    rounded: "{rounded.none}"
    padding: "6px 12px"
    height: "40px"
  bar-control-pressed:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.ground}"
  nav-bar:
    backgroundColor: "{colors.ground}"
    textColor: "{colors.ink-soft}"
    height: "64px"
---

# Design System: Darío Villar

## Overview

**Creative North Star: "The Cartel de Obra"**

The site is the signboard an Argentine construction site bolts to its fence: deep obra-blue enamel panels with white set type, framed in galvanised steel, bolted at the corners, standing on a pale concrete ground. A person who builds both software and buildings announces his works the way a public work does: name, professions, works in progress, dates, durations, stack, each as a ruled label/value row on a sign. Every project is its own small cartel; the home page is one large cartel on two steel posts.

The register is civic and plain, not tech-glossy. Density is moderate: big condensed black capitals for the thing being announced, regular-width text for everything read. Depth is physical (frame, bolts, one soft shadow as if the sign stands off the wall), never glassy. Colour is disciplined: blue carries the signs, celeste is the national thin band and the hover, steel is the frame, safety yellow appears only where something is live, in progress, or focused.

The world was built as a replacement for the previous teal-to-violet gradient developer portfolio (dark hero, gradient name, glassy cards), which it rejects.

Scope: this system covers the public portfolio routes `/`, `/sobremi`, `/portfolio`, `/contacto` and `/cv*`. The private tools `/jobs`, `/jobs/relocate` and `/interviews` keep their own older styling (rounded cards, violet shadows in `_jobboard.scss`, `_interview.scss`) and are outside this world; do not port either system into the other without a deliberate decision.

**The Home Truss.** The home page carries one interactive element: a structural truss (`src/components/truss`) behind the page and across the face of the hero cartel. The pointer deforms it, a click drops a load, and stressed bars turn safety yellow (it is live). With reduced motion it is a still drawing.

**Key Characteristics:**
- Obra-blue enamel panels (cartel) on a concrete ground, in both themes.
- Galvanised steel frame (6px) and corner bolts on every sign.
- Ruled label/value rows: label in condensed caps, value in regular text with tabular numerals.
- Square corners everywhere.
- Press inverts blue and white.
- Safety yellow is reserved for live/progress/focus.

## Colors

One saturated blue for the signs, a grey concrete ground, a steel frame, and two small national/safety spot colours.

### Primary
- **Obra Blue Enamel** (`panel`): the sign face. Every cartel, project sign, ficha, contact form and the primary button. In dark theme it lifts slightly (`panel-night`) so it still reads as enamel against a night ground.
- **Deep Enamel** (`panel-deep`): the foot band of the home sign, the avance track, hover on primary buttons, the frame behind the portrait.
- **Set-Type White** (`panel-ink`): all type on panels; also the plate colour of buttons and inputs that sit on a panel. `panel-ink-soft` is the label colour inside rows.

### Secondary
- **Celeste Band** (`celeste`): the thin national band. Used as the 8px rule above the professions on the home sign, as hover for plate buttons and social links on a panel, and as the certificate link colour in dark theme. Never a fill for large areas.

### Tertiary
- **Safety Yellow** (`safety`, striped with `safety-stripe`): the live state. The hazard-striped fill of the avance-de-obra bar, the focus ring on panels and in dark theme, text selection, carousel indicators.

### Neutral
- **Fresh Concrete** (`ground`) / **Night Site** (`ground-night`): page ground. `ground-raised` for documents sitting on the ground (CV iframe, certificate table, modal body).
- **Site Ink** (`ink`, `ink-soft`): text on the ground. `ink` (#0e1a2b) also serves as the fixed dark type on white plates, inputs and celeste hover regardless of theme.
- **Galvanised Steel** (`steel`, `steel-dark`): sign frames, posts, nav bar underline, scrollbar thumb.
- **Rules** (`rule` on ground, `panel-rule` on panels): 1px hairlines between field rows and table rows.

### Named Rules
**The Blue Signs Rule.** Panels stay obra blue in both themes. The theme toggle changes the ground, ink and steel; it never turns a sign grey or black.

**The Safety Yellow Rule.** Yellow marks only what is live, in progress, or focused. It is never a decorative accent, a heading colour, or a button fill.

**The Celeste Band Rule.** Celeste is a band or a hover, never a surface.

## Typography

**Display Font:** Encode Sans Condensed 700/800/900 (fallback Arial Narrow)
**Body Font:** Encode Sans variable 100–900 (fallback system-ui)

Both self-hosted from `public/fonts` (Impallari Type, Argentina, OFL).

**Character:** Condensed black capitals are the painted sign lettering; the regular-width cut is the fine print. One family in two widths, so the sign and its small print belong together.

### Hierarchy
- **Display** (900, clamp 3.25–7.5rem, line-height 0.88, uppercase): the name on the home cartel only.
- **Headline** (900, clamp 2.5–4.5rem, 1.05, uppercase): page h1 in the page head.
- **Section** (900, clamp 1.75–2.75rem, uppercase): section heads such as "Obras recientes", about-sheet h2, contact h2.
- **Title** (900, 1.35rem, 1.05, uppercase, balanced wrap): project sign titles; the featured sign scales to clamp(1.75rem, 2.6vw, 2.4rem).
- **Roles** (800, clamp 1.15–1.6rem, 0.03em, uppercase): the two professions under the name.
- **Body** (400, 1rem, 1.6): running text; descriptions at 1.7 line-height and 60ch max.
- **Value** (500, tabular numerals): the right column of every label/value row.
- **Button** (800, 1rem, 0.04em, uppercase): every plate button and the sign action strip.
- **Label** (700, 0.8rem, 0.08em, uppercase, `panel-ink-soft`): the left column of every row, form labels, table heads, avance labels. Project signs use 0.75rem.

### Named Rules
**The Label Then Value Rule.** Every data field reads label first, value second, on a ruled row. A value never stands alone.

**The Tabular Figures Rule.** Dates, durations, percentages and figures are set in tabular numerals (`font-variant-numeric: tabular-nums`).

**The Two Widths Rule.** Condensed is for announcing (names, headings, labels, buttons); regular width is for reading. Don't set paragraphs in the condensed cut.

## Layout

A single centred column capped at 1200px (`page-max`), padded 64px top / 24px sides / 104px bottom (40/16/64 below 576px). Spacing walks a fixed scale: 4, 8, 16, 24, 40, 64, 104.

- **Home:** one hero cartel spanning the column, grid of body (name, roles, fields) and render (portrait, 240–380px) over a full-width foot band of actions; two steel posts below it. Then "Obras recientes": a ruled section head and three project signs in a row.
- **Portfolio:** a fence of signs, `auto-fill minmax(280px, 1fr)`, gaps 40/24. From 900px the newest work hangs full width with render left (3fr) and fields right (2fr).
- **Sobre mí:** alternating sheets (7fr/5fr, flipped on alternate chapters), each separated by a 2px ink rule, with a ficha cartel bolted underneath spanning both columns.
- **Contacto:** two documents side by side (CV preview, certificate table), then the message form as a cartel with a three-column field grid.
- **Breakpoints:** 860px collapses grids to one column, hides the posts and stacks the hero render above the body; 576px turns the hero render into a 104px plate in the sign's top-right corner and makes the foot band a two-column plate grid (Portfolio full width, CV and Contacto as a pair, socials on their own ruled row); 991.98px collapses the nav.

## Elevation & Depth

Physical, not tonal. Depth comes from the steel frame, the corner bolts and one soft cast shadow that makes the hero sign stand slightly off the wall. Everything else is flat.

### Shadow Vocabulary
- **Sign standoff** (`box-shadow: 0 18px 40px -24px rgba(14, 26, 43, 0.55)`): the cartel component only.

### Named Rules
**The Bolted Not Floating Rule.** Signs are framed and bolted, not lifted. No hover lift, no glow, no glass blur.

## Shapes

Square everywhere (`border-radius: 0` on buttons, inputs, signs, modal, nav toggle). Form comes from frames and rules: a 6px galvanised frame around every sign, 4px white frame around the portrait render, 2px ink borders around documents on the ground, 1px hairlines between rows. Corner bolts are four 3px steel dots inset 8px. The hazard stripe (-45deg, 10px bands of safety and safety-stripe) exists only inside the avance-de-obra bar.

## Components

### Buttons
Blue plates that invert on press.
- **Shape:** square (0), minimum 44px tall, 10px 20px padding, 2px border matching the fill.
- **Primary (on ground):** obra blue plate, white condensed caps; hover deepens to `panel-deep`; active inverts to white plate, blue type.
- **On a panel:** white plate with blue type; hover turns celeste with ink type; active inverts to blue.
- **Plate (outline on a panel):** transparent with a white border and white type, for secondary actions in the same band.
- **Ghost (on ground):** transparent with an ink border; hover fills ink with ground-coloured type.
- **Focus:** 3px outline, 3px offset; blue on the light ground, safety yellow on panels and in dark theme.

### Cards / Containers (cartel)
- **Corner Style:** square.
- **Background:** obra blue, white type.
- **Border:** 6px galvanised steel frame, corner bolts.
- **Shadow Strategy:** sign standoff shadow on the shared cartel; project signs carry the frame without a shadow.
- **Internal Padding:** 40–64px on the hero; 40px on fichas and the form; 24px on project signs and below 860px.

### Project Sign (obra)
Each project is its own small cartel and its whole surface is the button that opens the modal. Render on top (16:10, top-left crop, slightly desaturated until hover), steel rule, condensed title, fields on the shared label grid (fecha, plazo, stack), then a white action strip "Ver este proyecto" with an arrow. Pressing inverts the whole sign to white with blue type and a blue action strip.

### Field Rows
A `dl` of ruled rows: grid of label (8.5–11rem) and value, 12px vertical padding, hairline above each row and below the last. Below 576px the label stacks over the value.

### Avance de Obra
A label line (condensed caps label left, tabular percentage right) over a 14px deep-blue track whose hazard-striped yellow fill grows once on load (1.6s, `--ease-out`) and lands immediately under reduced motion.

### Inputs / Fields
- **Style:** white plate on the blue form cartel, ink type, 2px white border, square, 46px min height, blue caret.
- **Labels:** the label style in `panel-ink-soft`, above the field.
- **Focus:** 3px safety-yellow outline, 2px offset.

### Navigation
The fence band the signs hang on: sticky, ground-coloured, 2px steel rule beneath, 64px tall. Brand in condensed black caps beside the favicon mark. Links in Encode Sans 600 at 0.95rem, `ink-soft`, darkening to ink on hover; the current page gets a 3px obra-blue bar under the link (an underline of the same weight in the collapsed menu). Controls are square outline plates (2px rule border) that fill ink when pressed; the language switch shows ES/EN as condensed caps with the active one on a blue plate.

### Documents on the Ground
The CV preview and the certificate table sit on `ground-raised` inside a 2px ink border; table heads are sticky blue bands in label type, rows divided by hairlines, the download cell a 36px square that fills blue on hover.

### CV (`/cv*`)
The résumé is a print document first: an 860px centred column in Encode Sans with condensed caps for the name and section bands, the CV accent (obra blue; a light blue #8fbcea in dark theme) for job titles and skill labels, dotted leaders between role and date, and A4 print rules that force white paper and obra blue accents. It shares the fonts and blue with the world but not the sign apparatus; keep it that way so the printed PDF stays plain.

## Do's and Don'ts

### Do:
- **Do** put every announced thing on a blue cartel with the 6px steel frame and corner bolts.
- **Do** set every data field as a ruled label/value row, label in condensed caps, value with tabular numerals.
- **Do** invert blue and white on press for every button and project sign.
- **Do** keep panels obra blue in both themes; let the theme change only ground, ink and steel.
- **Do** keep every corner square.
- **Do** use the spacing scale (4, 8, 16, 24, 40, 64, 104) and the 1200px column.

### Don't:
- **Don't** use safety yellow for anything but live state, progress and focus.
- **Don't** use hazard stripes outside the avance-de-obra bar.
- **Don't** round corners, add glass blur, gradients on type, or glowing shadows: the teal-to-violet gradient portfolio is the rejected predecessor.
- **Don't** add lift-on-hover shadows; the only shadow is the sign standoff.
- **Don't** set running text in the condensed cut.
- **Don't** pull the private tools' rounded violet styling into the public routes, or this world into the private tools, without a deliberate decision.
