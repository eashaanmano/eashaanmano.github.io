---
name: Eashaan Manohar
description: A portfolio that plays like a mid-century opening title sequence, where the cut-paper shapes are live demos.
colors:
  orange: "#D85A26"
  ink: "#141210"
  bone: "#EFE6D2"
  olive: "#5E5A3E"
  midnight: "#2E4A5C"
  ochre: "#C27A1F"
  ground: "#EFE6D2"
  sheet: "#F7F1E4"
  fg-2: "#544C42"
  ink-3: "#6A6052"
  line: "#CDBFA2"
  accent: "#A63A12"
  data-warm: "#C24E1C"
  ground-dark: "#151310"
  sheet-dark: "#1D1A16"
  fg-2-dark: "#BDB19C"
  ink-3-dark: "#A89C86"
  line-dark: "#3B342C"
  accent-dark: "#EE8150"
  data-cool-dark: "#86A9C2"
  data-warm-dark: "#E8743F"
  end-black-dark: "#0B0A08"
typography:
  display:
    fontFamily: "League Gothic, Arial Narrow, sans-serif"
    fontSize: "clamp(5.2rem, 11vw, 9.6rem)"
    fontWeight: 400
    lineHeight: 0.84
    letterSpacing: "0.008em"
  act-title:
    fontFamily: "League Gothic, Arial Narrow, sans-serif"
    fontSize: "clamp(4.6rem, 13vw, 11rem)"
    fontWeight: 400
    lineHeight: 0.82
    letterSpacing: "0.006em"
  headline:
    fontFamily: "League Gothic, Arial Narrow, sans-serif"
    fontSize: "clamp(3.4rem, 6.6vw, 5.6rem)"
    fontWeight: 400
    lineHeight: 0.84
    letterSpacing: "0.008em"
  title:
    fontFamily: "League Gothic, Arial Narrow, sans-serif"
    fontSize: "2rem"
    fontWeight: 400
    lineHeight: 0.95
    letterSpacing: "0.01em"
  figure:
    fontFamily: "League Gothic, Arial Narrow, sans-serif"
    fontSize: "2.1rem"
    fontWeight: 400
    lineHeight: 1
    letterSpacing: "0.01em"
    fontFeature: "tnum"
  label:
    fontFamily: "League Gothic, Arial Narrow, sans-serif"
    fontSize: "1.12rem"
    fontWeight: 400
    lineHeight: 1
    letterSpacing: "0.07em"
  body:
    fontFamily: "Libre Franklin, system-ui, sans-serif"
    fontSize: "1.0625rem"
    fontWeight: 400
    lineHeight: 1.6
  lead:
    fontFamily: "Libre Franklin, system-ui, sans-serif"
    fontSize: "1.15rem"
    fontWeight: 500
    lineHeight: 1.55
  data:
    fontFamily: "JetBrains Mono, ui-monospace, Consolas, monospace"
    fontSize: "0.76rem"
    fontWeight: 400
    lineHeight: 1.55
    fontFeature: "tnum"
rounded:
  none: "0px"
spacing:
  gutter: "20px"
  head: "64px"
  wrap: "1240px"
  section-top: "clamp(48px, 6vw, 88px)"
  section-bottom: "clamp(64px, 8vw, 112px)"
  act-top: "clamp(64px, 9vw, 128px)"
components:
  button-outline:
    backgroundColor: "transparent"
    textColor: "{colors.ink}"
    typography: "{typography.label}"
    rounded: "{rounded.none}"
    padding: "0.52em 1.05em 0.4em"
    height: "44px"
  button-outline-hover:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.ground}"
  button-primary:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.ground}"
    typography: "{typography.label}"
    rounded: "{rounded.none}"
    padding: "0.52em 1.05em 0.4em"
    height: "44px"
  button-primary-hover:
    backgroundColor: "{colors.orange}"
    textColor: "{colors.ink}"
  button-primary-on-field:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.bone}"
  button-primary-on-field-hover:
    backgroundColor: "{colors.bone}"
    textColor: "{colors.ink}"
  segment-selected:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.ground}"
    typography: "{typography.label}"
    rounded: "{rounded.none}"
    padding: "0.55em 0.95em 0.42em"
    height: "44px"
  demo-sheet:
    backgroundColor: "{colors.sheet}"
    textColor: "{colors.ink}"
    rounded: "{rounded.none}"
    padding: "18px 22px 20px"
  toast:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.bone}"
    typography: "{typography.label}"
    rounded: "{rounded.none}"
    padding: "12px 18px 9px"
---

# Design System: Eashaan Manohar

## Overview

**Creative North Star: "Title Sequence"**

The page plays like a mid-century opening title sequence. Each act opens on one flat colour field, carries one idea, and cuts to the next; the cut-paper shapes on those fields are not decoration but the live demos themselves (the Raft cluster is five ink discs on orange, the tala is eight paper hands). Between the acts, reading happens on bone stock under ink rules, set like screen credits: right-aligned role, left-aligned names, a centred end-credits roll.

Density is cinematic at the openers and documentary inside them. Titles are enormous skinny caps set slightly off their baseline, as if each letter were cut and pasted; reading text is a sober grotesque at a comfortable measure; numbers that prove something are set in the title face, large and tabular, on measured spec sheets. Everything is square-edged and flat. Depth comes from colour fields, ink rules and a faint silk-screen grain, never from shadow. Motion is staccato: stepped timing, one authored entrance, nothing animated under reduced motion.

The world refuses the developer-portfolio default: rounded cards, pill chips and a dark neon hero.

**Key Characteristics:**
- One flat colour field per act (orange, ochre, midnight, olive), with a cut-paper silhouette bleeding off the edge.
- League Gothic skinny caps for every title, label and button; Libre Franklin for reading; JetBrains Mono for data only.
- Square corners everywhere; 2px ink rules carry structure, 1px hairlines divide inside.
- A jittery hand-drawn line marks whatever is live.
- Stepped motion; no easing curves on state change.

## Colors

A screen-printed poster palette: one burnt-orange signal on bone stock and ink, with three muted act fields.

### Primary
- **Burnt Title Orange** (#D85A26): the hero field, the contact field, the header while it sits over the hero, focus rings, selection, the jittery line on bone, ledger flash, range accents. It is a field colour and a signal, not a text colour on bone.

### Secondary
- **Kiln Ochre** (#C27A1F): the Work act field. Carries ink type.
- **Projector Midnight** (#2E4A5C): the Projects act field and the tala band. Carries bone type. Doubles as the cool data series in light mode.
- **Field Olive** (#5E5A3E): the Research act field. Carries bone type.

### Tertiary
- **Ledger Rust** (#A63A12, dark #EE8150): the accent for links' underline, state tags, the second line of a pull quote, and the "down" or "rejected" state in demos. This is the orange family's text-safe voice on bone.
- **Data Warm** (#C24E1C, dark #E8743F): the warm data series (asks, forecasts, presentations) against midnight's cool series.

### Neutral
- **Print Ink** (#141210): type on bone and on the orange and ochre fields, every structural rule, primary buttons, the Now and End Credits bands, the footer.
- **Bone Stock** (#EFE6D2; dark ground #151310): the page ground and the type colour on dark fields.
- **Sheet** (#F7F1E4; dark #1D1A16): the demo frame surface, one step off the ground.
- **Ink Two** (#544C42; dark #BDB19C): secondary reading text, captions, spec labels.
- **Ink Three** (#6A6052; dark #A89C86): separators and the least-wanted tokens in credits.
- **Hairline** (#CDBFA2; dark #3B342C): 1px inner dividers in spec sheets, tables and credit rows.

### Named Rules
**The Field Keeps Its Ink Rule.** Orange fields (hero, contact, header over the hero) pin ink type, ink buttons and ink focus rings in both themes. The dark theme changes the ground, never the fields.

**The One Field Per Act Rule.** Each act opener is a single flat field with a single silhouette. Fields never gradient, never split, never stack two colours.

## Typography

**Display Font:** League Gothic (with Arial Narrow, sans-serif)
**Body Font:** Libre Franklin, variable 100 to 900 with italic (with system-ui)
**Label/Mono Font:** JetBrains Mono (with ui-monospace, Consolas), data only

**Character:** Condensed poster caps against a plain, warm American grotesque. The caps shout the title of the act; Franklin explains it in a normal voice.

### Hierarchy
- **Display** (400, clamp(5.2rem, 11vw, 9.6rem), 0.84): the name on the hero, in bone on orange. The second line is indented 0.42em and tilted -1.4deg.
- **Act Title** (400, clamp(4.6rem, 13vw, 11rem), 0.82): the one word on each act field.
- **Headline** (400, clamp(3.4rem, 6.6vw, 5.6rem), 0.84): project title cards; role titles in Work run at clamp(3rem, 5vw, 4.2rem); quiet section heads at clamp(4rem, 10vw, 8.4rem).
- **Title** (400, 1.9 to 2.6rem, 0.9 to 1): demo heads, community and facet entries, in-the-works entries.
- **Figure** (400, 2.1rem, 1, tabular): measured values in spec sheets and demo metrics; the headline metric in a demo rises to 3.4rem. Units drop to 0.55em.
- **Body** (400, 1.0625rem, 1.6): reading text, held to 60 to 74ch.
- **Lead** (500, 1.15 to 1.22rem, 1.45 to 1.55): the first paragraph of a section, the thesis, act subtitles (max 38ch).
- **Label** (400, 1.04 to 1.3rem, letter-spacing 0.06 to 0.1em, uppercase): buttons, nav, segment options, stack lists, credit roles, status credits, dates.
- **Data** (400, 0.72 to 0.84rem, tabular): logs, ladders, tapes, timestamps, keyboard hints, code.

### Named Rules
**The Cut Letter Rule.** Act titles and the hero name are set letter by letter off the baseline: each letter is translated by up to ±0.035em and rotated by up to ±1.3deg, from a deterministic seed so the cut is the same on every load. Never more; the title must still read at a glance.

**The Mono Is Data Rule.** JetBrains Mono appears only where a value is machine output: logs, prices, timestamps, terminal. Never for headings, labels or decoration.

**The Caps Are Condensed Rule.** Every uppercase string is League Gothic. Franklin is never set in caps.

## Layout

A single 1240px column with a minimum 20px gutter (safe-area aware) inside full-bleed bands. The page alternates full-bleed act fields with bone sections; each act field is at least clamp(280px, 36vw, 440px) tall, its title bottom-aligned, its silhouette anchored bottom-right and bleeding past the edge. Sections pad clamp(48px, 6vw, 88px) above and clamp(64px, 8vw, 112px) below.

Inside sections the grid is asymmetric two-column: the hero at 1.28fr / 1fr (copy, then live cluster), project title cards at 1.3fr / 1fr (story, then spec sheet), work at 200px / 1fr (date, then role), credits at 0.8fr / 1.4fr (right-aligned role, then names). Demo frames span the full row beneath their title card. Every two-column grid collapses to one column between 720 and 980px; credit roles flip from right- to left-aligned when they stack. The header is a sticky 64px bar; section nav hides below 1060px.

**The Credits Alignment Rule.** Lists of roles and names (toolkit, awards, education) are set as screen credits: role right-aligned in the left column, names left-aligned in the right, meeting at a shared gutter.

## Elevation & Depth

Flat. Depth is conveyed by field colour, ink rules and a silk-screen grain (an SVG fractal-noise tile at 0.24 opacity laid over every orange, ochre, midnight and olive field). Surfaces sit one tonal step apart (ground, then sheet for demo frames) and are separated by a 2px ink border, not lifted. Nothing casts a shadow.

### Named Rules
**The Paper Has No Shadow Rule.** Cut paper lies flat on the field. Separation is a rule, a field change or a tonal step; never a drop shadow, glow or blur.

## Shapes

Square corners throughout (0px). The only curves are content: the Raft nodes and research dots are circles because they are discs of paper, and a patent dot is a square rotated 9deg. Bullets are small ink squares rotated 9deg. Silhouettes are hard-edged flat SVG shapes in ink, bone and orange, slightly rotated (2 to 4deg) as if pasted by hand. Disclosure markers are CSS triangles that rotate 90deg when open. Borders are 2px in ink (structure, buttons, frames) or 1px hairline (inner divisions); dashed borders mean "candidate", "retry" or "work in progress".

## Components

### Buttons
Ink-outlined boxes with condensed caps; tactile through stepped jumps, not easing.
- **Shape:** square (0px), 2px border in currentColor, minimum 44px tall (40px inside demos).
- **Outline (default):** transparent, label type at 1.18rem, 0.07em tracking. Hover fills with the foreground and inverts the text.
- **Primary:** an ink slab with ground-coloured caps. Hover turns it orange with ink caps. On orange fields the primary is ink with bone caps and inverts to bone on hover.
- **Active:** a press tilts the button -1.2deg and drops it 1px, stepped.
- **Pressed toggle:** fills with the down colour (rust) and bone caps.
- **Ghost:** borderless, underlined 2px; hover turns the text accent.
- **Disabled:** 42% opacity, no hover change.

### Segmented Control
Adjacent ink boxes sharing borders (negative 2px margin). The chosen option is cut from ink (filled, inverted text) and carries the jittery line beneath it. Used for the role lens, demo modes and research filters. On narrow hero widths it becomes a three-column grid with 52px targets.

### Navigation
A sticky 64px header with a 2px ink bottom rule on the ground. While the hero is in view it takes the orange field with grain and drops the rule. Section links are condensed caps; hover underlines, and the active link carries the jittery line. A boxed "Jump to" key button opens the command palette (Ctrl K); the theme toggle is a 40px square box.

### Demo Sheet
The frame every live demo sits in: a sheet surface, 2px ink border, square corners, a head with a title-face name and a one-line description over a hairline. Controls are compact outline buttons; footnotes in Ink Two state what is synthetic. Inside, tables use a 2px ink header rule and hairline rows; metrics use the figure style; logs use data type.

### Signature: The Jittery Line
A hand-drawn SVG stroke (2.5px, round caps, non-scaling) under whatever is live: the active nav link, the chosen lens, and as a ring around the Raft leader. Its path is redrawn from random offsets every 120ms, stepping rather than tweening; under reduced motion it holds still. Orange on bone, bone on orange.

### Signature: Act Opener
A full-bleed field band with grain, one act word in cut letters, a one-line subtitle, and a flat cut-paper silhouette (ink, bone, orange shapes) anchored bottom-right and bleeding off the edge. Ochre and orange fields carry ink type; midnight and olive carry bone.

### Signature: Title-Card Project Entry
Each project is a title card: headline-sized name, a semibold one-line kind with a rust state tag, a description, a slash-separated stack in condensed caps, and text links. Beside it a spec sheet: 2px ink top rule, label left in Ink Two, measured value right in the figure style, hairlines between, a small provenance note beneath. Entries outside the chosen lens drop to 50% opacity and return on hover or focus.

### Signature: Credits and Roll
Toolkit rows read as screen credits (right-aligned role, dot-separated names; working-knowledge items in italic Ink Two; lens matches bold with a 3px orange underline). Awards and education roll on an ink band under an orange centred title, award right, issuer left, years in orange data type.

### Signature: Cut-Paper Figures
Live content drawn as flat paper: Raft nodes as ink discs (leader in bone, candidate dashed in bone, down as a dashed empty ring), tala beats as bone hand silhouettes that turn orange and hop -4px with a -3deg tilt on the beat.

### Toast and Palette
The toast is an ink box with a 2px bone border and label caps, centred at the bottom. The command palette is a ground box with a 2px ink border; the selected row fills orange with ink text.

## Do's and Don'ts

### Do:
- **Do** open every major act on one flat field (orange #D85A26, ochre #C27A1F, midnight #2E4A5C or olive #5E5A3E) with grain and a single cut-paper silhouette.
- **Do** set every title, label, button and status credit in League Gothic uppercase, and run act titles through the cut-letter treatment (±0.035em, ±1.3deg, seeded).
- **Do** keep ink type, ink buttons and ink focus rings on the orange fields in both themes.
- **Do** carry structure with 2px ink rules and divide inside with 1px hairlines (#CDBFA2 light, #3B342C dark).
- **Do** set proving numbers in the figure style on a spec sheet, with the source or hardware caveat beneath.
- **Do** mark the live thing with the jittery line, and only the live thing.
- **Do** time state changes with `steps()`: 0.12s steps(2) for hover and toggles, steps(3) to steps(5) for flashes and bars.
- **Do** show existing photographs and thumbnails grayscale at rest, colour on hover.

### Don't:
- **Don't** round a corner. Circles are allowed only where the content is a disc.
- **Don't** use pill chips, rounded cards or a dark neon hero.
- **Don't** add drop shadows, glows or blurs to lift a surface.
- **Don't** use JetBrains Mono for anything that is not data.
- **Don't** gradient or split a field, or put two silhouettes on one act.
- **Don't** add a second authored entrance; the hero title and cluster cut in once (steps(3), 34ms per letter), and nothing animates under reduced motion.
- **Don't** set Orange #D85A26 as text on bone; use Ledger Rust #A63A12 for text-weight accents.
