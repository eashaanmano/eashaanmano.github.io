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
  platform-leetcode: "#D85A26"
  platform-codeforces: "#2A6A9C"
  platform-codechef: "#B8860B"
  platform-other: "#6A6052"
  ground-dark: "#151310"
  sheet-dark: "#1D1A16"
  fg-2-dark: "#BDB19C"
  ink-3-dark: "#A89C86"
  line-dark: "#3B342C"
  accent-dark: "#EE8150"
  data-cool-dark: "#86A9C2"
  data-warm-dark: "#E8743F"
  platform-codeforces-dark: "#3F7FB2"
  platform-codechef-dark: "#C27A1F"
  platform-other-dark: "#A89C86"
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
  role:
    fontFamily: "League Gothic, Arial Narrow, sans-serif"
    fontSize: "clamp(1.5rem, 2.4vw, 2.05rem)"
    fontWeight: 400
    lineHeight: 1.08
    letterSpacing: "0.06em"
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
  signature:
    fontFamily: "Mrs Saint Delafield, Segoe Script, cursive"
    fontSize: "clamp(2.7rem, 9vw, 3.7rem)"
    fontWeight: 400
    lineHeight: 1.15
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
  name-tag:
    backgroundColor: "{colors.bone}"
    textColor: "{colors.ink}"
    typography: "{typography.label}"
    rounded: "{rounded.none}"
    padding: "0.48em 0.62em 0.36em"
  name-tag-hover:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.bone}"
  brief:
    backgroundColor: "{colors.bone}"
    textColor: "{colors.ink}"
    rounded: "{rounded.none}"
    padding: "clamp(12px, 1.3vw, 18px) clamp(16px, 2vw, 28px) clamp(10px, 1.1vw, 14px)"
  contact-card:
    backgroundColor: "{colors.bone}"
    textColor: "{colors.ink}"
    rounded: "{rounded.none}"
    width: "min(560px, calc(100% - 24px))"
  contact-card-top:
    backgroundColor: "{colors.orange}"
    textColor: "{colors.ink}"
    padding: "22px 70px 18px 24px"
  index-link:
    backgroundColor: "{colors.sheet}"
    textColor: "{colors.ink}"
    rounded: "{rounded.none}"
    padding: "9px 30px 7px 10px"
  index-link-current:
    backgroundColor: "{colors.orange}"
    textColor: "{colors.ink}"
  demo-sheet:
    backgroundColor: "{colors.sheet}"
    textColor: "{colors.ink}"
    rounded: "{rounded.none}"
    padding: "18px 22px 20px"
  demo-field:
    backgroundColor: "{colors.orange}"
    textColor: "{colors.ink}"
    rounded: "{rounded.none}"
    padding: "clamp(16px, 2.2vw, 26px) clamp(16px, 2.2vw, 28px)"
  chart-tooltip:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.ground}"
    rounded: "{rounded.none}"
    padding: "6px 9px 5px"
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

The page plays like a mid-century opening title sequence. Each act opens on a flat colour field. The seven cutouts in the opening map lead to the main sections. The Raft cluster uses five ink discs on an orange sheet inside its project. Between the acts, reading happens on bone stock under ink rules, set like screen credits: right-aligned role, left-aligned names, a centred end-credits roll.

Density is cinematic at the openers and documentary inside them. Titles are enormous skinny caps set slightly off their baseline, as if each letter were cut and pasted; reading text is a sober grotesque at a comfortable measure; numbers that prove something are set in the title face, large and tabular, on measured spec sheets. Everything is square-edged and flat. Depth comes from colour fields, ink rules and a faint silk-screen grain, never from shadow. Motion is staccato: stepped timing, one authored entrance, nothing animated under reduced motion.

The world refuses the developer-portfolio default: rounded cards, pill chips and a dark neon hero.

**Key Characteristics:**
- One flat colour field per act (orange, ochre, midnight, olive), with a cut-paper silhouette bleeding off the edge.
- League Gothic skinny caps for every title, label and button; Libre Franklin for reading; JetBrains Mono for data only; one handwritten signature on the contact card.
- Square corners everywhere; 2px ink rules carry structure, 1px hairlines divide inside. The one cut corner is a snip, not a radius.
- A jittery hand-drawn line marks whatever is live.
- Stepped motion; no easing curves on state change, except the projects explorer, where switching projects glides (see Projects Explorer).

## Colors

A screen-printed poster palette: one burnt-orange signal on bone stock and ink, with three muted act fields.

### Primary
- **Burnt Title Orange** (#D85A26): the hero field, the contact field, the contact card's top, the Raft demo sheet, the header while it sits over the hero, focus rings, selection, the jittery line on bone, ledger flash, rating-chart markers, the heatmap ramp. It is a field colour and a signal, not a text colour on bone.

### Secondary
- **Kiln Ochre** (#C27A1F): the Experience act field. Carries ink type.
- **Projector Midnight** (#2E4A5C): the Projects act field. Carries bone type. Doubles as the cool data series in light mode.
- **Field Olive** (#5E5A3E): the Research act field. Carries bone type.

### Tertiary
- **Ledger Rust** (#A63A12, dark #EE8150): the accent for links' underline, state tags, the projects index's category heads and status marks, the top step of the heatmap, and the "down" or "rejected" state in demos. This is the orange family's text-safe voice on bone.
- **Data Warm** (#C24E1C, dark #E8743F): the warm data series (asks, forecasts, presentations) against midnight's cool series.
- **Platform slots** (LeetCode #D85A26, Codeforces #2A6A9C, CodeChef #B8860B, Other #6A6052; dark: Codeforces #3F7FB2, CodeChef #C27A1F, Other #A89C86): categorical colours for the competitive-programming block only, validated with the dataviz palette validator in both themes. "Other" folds into the neutral Ink Three. Each slot has a paired label colour (ink on LeetCode and CodeChef; bone on Codeforces and Other in light, ink in dark) so a figure printed inside a segment stays legible.

### Neutral
- **Print Ink** (#141210): type on bone and on the orange and ochre fields, every structural rule, primary buttons, the current index entry, chart tooltips, the Now and End Credits bands, the footer.
- **Bone Stock** (#EFE6D2; dark ground #151310): the page ground, the type colour on dark fields, and the stock of the cards pasted on the hero (map labels, the name tag) and the contact card, which stay bone in both themes.
- **Sheet** (#F7F1E4; dark #1D1A16): the demo frame surface, one step off the ground.
- **Ink Two** (#544C42; dark #BDB19C): secondary reading text, captions, spec labels, credit keys on the contact card.
- **Ink Three** (#6A6052; dark #A89C86): separators and the least-wanted tokens in credits.
- **Hairline** (#CDBFA2; dark #3B342C): 1px inner dividers in spec sheets, tables, KPI rows and credit rows.

### Named Rules
**The Field Keeps Its Ink Rule.** Orange fields (hero, contact, header over the hero, the Raft demo sheet, the contact card) pin ink type, ink buttons and ink focus rings in both themes. The dark theme changes the ground, never the fields, and never the bone cards pasted on them.

**The One Field Per Act Rule.** Each act opener is a single flat field with a single silhouette. Fields never gradient, never split, never stack two colours.

**The Platform Keeps Its Colour Rule.** A competitive-programming platform owns one slot everywhere it appears (segment, legend swatch, table) and is never re-coloured by rank or position. The heatmap is sequential, not categorical: four steps of orange mixed into the ground (none, 32%, 58%, full) topped by Ledger Rust.

## Typography

**Display Font:** League Gothic (with Arial Narrow, sans-serif)
**Body Font:** Libre Franklin, variable 100 to 900 with italic (with system-ui)
**Label/Mono Font:** JetBrains Mono (with ui-monospace, Consolas), data only
**Signature Font:** Mrs Saint Delafield (with Segoe Script, cursive), self-hosted, the contact card's signature only

**Character:** Condensed poster caps against a plain, warm American grotesque. The caps shout the title of the act; Franklin explains it in a normal voice. A single pen signature closes the contact card like a hand-signed end title.

### Hierarchy
- **Display** (400, clamp(5.2rem, 11vw, 9.6rem), 0.84): the name on the hero, in bone on orange. The second line is indented 0.32em and tilted -1.4deg. On the contact card it runs at clamp(3rem, 11vw, 4.5rem), 0.86.
- **Act Title** (400, clamp(4.6rem, 13vw, 11rem), 0.82): the one word on each act field, with a smaller size for Experience to fit the longer word.
- **Headline** (400, clamp(3.4rem, 10cqw, 5.6rem), 0.9): project title cards; role titles in Work run at clamp(3rem, 5vw, 4.2rem); quiet section heads at clamp(4rem, 10vw, 8.4rem); the competitive-programming head at clamp(2.3rem, 4vw, 3.1rem).
- **Title** (400, 1.9 to 2.6rem, 0.9 to 1): demo heads, community and facet entries, in-the-works entries; index entries at 1.32rem and prev/next steps at 1.65rem.
- **Role** (400, clamp(1.5rem, 2.4vw, 2.05rem), 1.08, 0.06em, uppercase): the role line under the hero name, one role per line. Repeated at 1.22rem on the contact card.
- **Figure** (400, 2.1rem, 1, tabular): measured values in demos; the headline metric in a demo rises to 3.4rem, KPI figures run at clamp(2.4rem, 4vw, 3.2rem). Units drop to 0.55em.
- **Body** (400, 1.0625rem, 1.6): reading text, held to 60 to 74ch. Project notes run to 66ch, with a semibold walkthrough and small cut-paper bullets.
- **Lead** (500, 1.15 to 1.22rem, 1.45 to 1.55): the first paragraph of a section, the thesis, act subtitles (max 38ch).
- **Label** (400, 0.86 to 1.3rem, letter-spacing 0.06 to 0.1em, uppercase): buttons, nav, segment options, stack lists, credit roles, status credits, dates, index category heads and status marks, figure captions, table heads.
- **Data** (400, 0.72 to 0.84rem, tabular): logs, ladders, tapes, timestamps, chart axes, legend values, keyboard hints, code.
- **Signature** (400, clamp(2.7rem, 9vw, 3.7rem), 1.15): the name signed in ink over a 1px ink line at the foot of the contact card. Decorative and hidden from assistive tech.

### Named Rules
**The Cut Letter Rule.** Act titles and the hero name are set letter by letter off the baseline: each letter is translated by up to ±0.035em and rotated by up to ±1.3deg, from a deterministic seed so the cut is the same on every load. Never more; the title must still read at a glance.

**The Mono Is Data Rule.** JetBrains Mono appears only where a value is machine output: logs, prices, timestamps, chart axes, terminal. Never for headings, labels or decoration.

**The Caps Are Condensed Rule.** Every uppercase string is League Gothic. Franklin is never set in caps.

**The One Signature Rule.** The script face appears once, as the signature on the contact card. It is never a heading, a label or a pull quote.

## Layout

A single 1240px column with a minimum 20px gutter (safe-area aware) inside full-bleed bands. The page alternates full-bleed act fields with bone sections; each act field is at least clamp(280px, 36vw, 440px) tall, its title bottom-aligned, its silhouette anchored bottom-right and bleeding past the edge. Sections pad clamp(48px, 6vw, 88px) above and clamp(64px, 8vw, 112px) below.

Inside sections the grid is asymmetric two-column: the hero at 0.93fr / 1.07fr (introduction and map, or one column over the recruiter brief), the about band at 0.72fr / 1.28fr (intro and four linked focus areas), work at 200px / 1fr (date, then role; employment only, so the hackathon sits in the awards and teaching in Beyond code), credits at 0.8fr / 1.4fr (right-aligned role, then names). Every two-column grid collapses to one column between 720 and 980px; credit roles flip from right- to left-aligned when they stack. The header is a sticky 64px bar; section nav hides below 1060px.

The projects section is a full-bleed title card over a film strip. The card, the sentence and the strip fit one laptop screen together. Opening a project folds the card away, and the strip becomes a sticky bar under the header. The `stage` container then takes the full text width: title, demo, README and previous/next links in a single column. At a stage width of 760px the Raft cluster and its controls sit side by side.

The competitive-programming block opens on a 2px rule with a four-up KPI row between hairlines (two-up under 640px), then a two-column figure grid (1fr / 1.1fr) that stacks under 820px; the heatmap spans the full row.

**The Credits Alignment Rule.** Lists of roles and names (toolkit, education, the contact card's rows) are set as screen credits: role right-aligned in the left column, names left-aligned in the right, meeting at a shared gutter.

## Elevation & Depth

Flat. Depth is conveyed by field colour, ink rules and a silk-screen grain (an SVG fractal-noise tile at 0.24 opacity laid over every orange, ochre, midnight and olive field, including the contact card's top and the Raft demo sheet). Surfaces sit one tonal step apart (ground, then sheet for demo frames) and are separated by a 2px ink border, not lifted. Cards pasted on a field (map labels, the name tag) separate by stock colour alone. The contact card is the one overlay: a modal dialog over a flat ink scrim at 68%, with no shadow under the card. Nothing casts a shadow.

### Named Rules
**The Paper Has No Shadow Rule.** Cut paper lies flat on the field. Separation is a rule, a field change or a tonal step; never a drop shadow, glow or blur.

## Shapes

Square corners throughout (0px). The only curves are content: the Raft nodes and research dots are circles because they are discs of paper, and a patent dot is a square rotated 9deg. Bullets are small ink squares rotated 9deg. Silhouettes are hard-edged flat SVG shapes in ink, bone and orange, slightly rotated (2 to 4deg) as if pasted by hand; the hero's name tag is pasted at 6deg. Disclosure markers are CSS triangles that rotate 90deg when open (180deg for the rail disclosure's down arrow). Borders are 2px in ink (structure, buttons, frames) or 1px hairline (inner divisions); dashed borders mean "candidate", "retry" or "work in progress"; dashed lines in charts mark reference levels.

**The Square Mark Rule.** Chart marks keep the world's square corners: bar segments, heatmap cells and the rating chart's markers are unrounded. This overrides the dataviz default of rounded data ends.

## Components

### Buttons
Ink-outlined boxes with condensed caps; tactile through stepped jumps, not easing.
- **Shape:** square (0px), 2px border in currentColor, minimum 44px tall (40px inside demos, 36px for the contact card's copy buttons).
- **Outline (default):** transparent, label type at 1.18rem, 0.07em tracking. Hover fills with the foreground and inverts the text.
- **Primary:** an ink slab with ground-coloured caps. Hover turns it orange with ink caps. On orange fields (and on `.on-field` sheets) the primary is ink with bone caps and inverts to bone on hover.
- **Active:** a press tilts the button -1.2deg and drops it 1px, stepped.
- **Pressed toggle:** fills with the down colour (rust) and bone caps.
- **Ghost:** borderless, underlined 2px; hover turns the text accent.
- **Icon box:** a 44px square ink-outlined box (contact card close; 40px theme toggle).
- **Disabled:** 42% opacity, no hover change.

### Segmented Control
Adjacent ink boxes sharing borders (negative 2px margin). The chosen option is cut from ink (filled, inverted text) and carries the jittery line beneath it. Used for the role lens, demo modes and research filters. On narrow hero widths it becomes a three-column grid with 52px targets.

### Navigation
A sticky 64px header with a 2px ink bottom rule on the ground. While the hero is in view it takes the orange field with grain and drops the rule. Section links are condensed caps; hover underlines, and the active link carries the jittery line. A boxed "Jump to" key button opens the command palette (Ctrl K); the theme toggle is a 40px square box.

### Hero Name and Role Line
The hero name is itself the button that opens the contact card. Hovering lifts every cut letter a further 0.045em and exaggerates its tilt (0.16s steps(2)); focus draws a 3px ink ring 8px out. Beside the first line sits the name tag: a bone label-caps slip ("Contact card" with a small arrow) pasted at 6deg, which inverts to ink on hover or focus. The two roles stack under the name.

### Portfolio Map
Seven paper cutouts form a navigation graph around an eye. Experience, Projects and Research reuse their opening silhouettes. Toolkit, Beyond code, Recognition and Contact have a terminal, clapperboard, medal and envelope. The ink thread turns bone on hover or focus. A drag moves the pin and connected threads temporarily. The eye opens a random section. Back to map restores focus to the last pin. Reduced motion keeps the eye still and returns the pins immediately.

### The Brief (recruiter editions)
Picking SDE or AI, ML & data folds the title card into a masthead and lays a one-page front page on the field, so a recruiter reads the whole case without scrolling (it fits 1440 by 900; laptops shorter than about 890px scroll a little). Full portfolio restores the map.
- **Masthead:** the name drops to one line (3 to 4.1rem) with its tag; the role line sits under it; Resume and Copy email go top right, and the role switch (label inline) sits under them. The introduction and map hide.
- **Sheet:** bone stock, ink type in both themes, a snipped top-right corner (28px), no border. Rules do the structuring, as in a newspaper: a 3px ink rule under the plate, a 1px rule above the lead, 2px rules around the facts strip and under every column head, 1px hairlines (ink at 40%) between columns.
- **Plate:** "The brief" in label caps at 1.85rem, then the edition and "One-minute read", split by rust slashes.
- **Lead:** the edition's headline in Title caps (1.9 to 2.45rem) beside the edition summary in 500 weight at 0.93rem; then the hero facts as a one-line strip.
- **Columns:** four at 1.22 / 1.06 / 1 / 0.96fr: Experience (employer in caps with the date right, role in semibold, square ink bullets, results bold), Selected projects (name in caps linking to the project in the explorer, an orange square for a live demo or an outlined one for Building, the kind, then one short project highlight), Skills (toolkit groups filtered to shipped tools for the edition) and Contests (from data/cp.json), Recognition (year column, then the award). Body runs 0.82 to 0.86rem. Two columns below 1180px, one below 760px.
- **Foot:** underlined links to contact details and the full project list, with options to copy the brief link and print or save it as a PDF.
- **Data:** the projects, project highlights, toolkit and facts are read from the page, and the contest figures refresh when the synced files load, so the brief never disagrees with the full page.
- **Motion:** on first load it takes the map's place in the entrance; switching between editions drops the sheet in once (card-in, 0.3s steps(3)); nothing moves under reduced motion.
- **Print:** in an edition, printing gives one A4 page: the name and role line, then the sheet in two columns on white, with the switch, buttons, live-demo marks and the rest of the page left out, and profile addresses printed after their links.
- **Live line and announcements:** a polite status line announces the edition when it changes.

### Contact Card
A modal dialog, at most 560px wide, opened from the hero name. The sheet is bone with a 2px ink border. Its top is an orange field with grain: the name in bone Display caps, the role line, a one-line place in semibold Franklin, and a 44px ink close box in the corner. Below, contact rows are set as credits (104px right-aligned key in Ink Two label caps, value left; 48px minimum rows over faint ink hairlines; keys go left-aligned and stack under 520px), each with an outline copy button pushed to the right. Then the actions (primary Resume, outline Save contact), then the signature, right-aligned over a 1px ink line. On open the sheet drops in from -16px and -1.5deg (0.3s steps(3)), and the signature draws in left to right through a clip-path wipe in ten steps (0.95s steps(10), after 0.2s). Like the fields, it pins ink type in both themes.

### Demo Sheet
The frame every live demo sits in: a sheet surface, 2px ink border, square corners, a head with a title-face name and a one-line description over a hairline. Controls are compact outline buttons; footnotes in Ink Two state what is synthetic. Inside, tables use a 2px ink header rule and hairline rows; metrics use the figure style; logs use data type.

**Field variant.** The Raft demo is an orange field sheet with grain and no border, sitting in the RaftKV project. Its head sits over a 2px ink rule, its status strip runs between two 2px ink rules in label caps, and it pins ink type and ink-on-bone buttons. At a stage of 760px and up it splits into two columns: the cluster on the left, status, controls and logs on the right.

### Projects Explorer
- **The sentence:** "I'm interested in [role] and I want to see [anything]", in Title caps at 2 to 3.5rem. The two blanks are solid blocks in the card's type colour with the card's field as their type. The second is a combobox with suggestions per role; results change as the visitor types, and a half-typed word waits before the page says nothing fits.
- **Title cards:** each project owns a paint (orange, ink, midnight, olive, ochre or bone), a two-part cut-paper symbol on a 100 by 100 grid and one action that names its demo ("Crash a server"). All three live in `CAST_ART`. The name is set at up to 10.6rem, the symbol hangs at -5deg, and "Matched on" gives the reason when there is a query.
- **The cut:** a new card wipes across on a slanted edge in 0.46s, alternating sides, while the symbol drops in over seven steps. Opening a project from a card runs the same cut across the whole window in that card's paint.
- **Film strip:** one frame per project in the cut, on Print Ink in both themes, with the current frame wider. With eight or fewer matches the frames carry names. Ink frames get a hairline so they stay visible. Play all changes card every two seconds and stops on any input.
- **No match:** an ink card says what wasn't found and offers three phrases that do work. Never fill the gap with weak matches.
- **Project switch (smooth, by request, Dec 2026):** the explorer is the one place the world eases instead of stepping. Moving from one open project to another slides the new project in 22px from the side you travelled toward (right when moving forward along the strip, left when moving back) while it fades up, part by part: heading first, then demo, README and prev/next, 45ms apart, each 0.44s on cubic-bezier(.22,1,.36,1). The stage eases from the old project's height to the new one's over the same 0.44s, clipped vertically only, so the page below glides instead of jumping. A project opened by a direct link does not animate, and nothing moves under reduced motion.
- **Index:** "List all" opens every project by category as sheet-stock strips with a 2px ink border; a punched hole marks a demo already tried. An outlined square marks work in progress.
- **Phone:** the symbol sits above the name, a swipe changes the card, and an open project keeps only Back to titles and the strip.
- **Step bar:** previous and next projects under a 2px rule, each a small Ink Two caption over a 1.65rem title-face name that turns rust on hover; next is right-aligned.
- **Demo** — Give each project one behaviour the reader can try. Keep instructions close to the controls, show the result immediately and explain sample data in the footnote.
- **README** — Describe what the software does in one sentence. Follow with a bold walkthrough and concrete feature bullets. Keep results in context and leave out repository activity, sync details and model credits.

### Signature: The Jittery Line
A hand-drawn SVG stroke (2.5px, round caps, non-scaling) under whatever is live: the active nav link, the chosen lens, and as a ring around the Raft leader. Its path is redrawn from random offsets every 120ms, stepping rather than tweening; under reduced motion it holds still. Orange on bone, bone on orange.

### Signature: Act Opener
A full-bleed field band with grain, one act word in cut letters, a one-line subtitle, and a flat cut-paper silhouette (ink, bone, orange shapes) anchored bottom-right and bleeding off the edge. Ochre and orange fields carry ink type; midnight and olive carry bone.

### Signature: Title-Card Project Entry
The project name and a single source button share a line where space permits. A slash-separated stack in condensed caps and a demo shortcut sit underneath. Link published research directly from the README. With JavaScript disabled the entries stack and the written descriptions remain available.

### Signature: Credits and Roll
Toolkit rows read as screen credits (right-aligned role, dot-separated names; working-knowledge items in italic Ink Two; lens matches bold with a 3px orange underline). Recognition opens with four selectable awards on the ink band. The selected award pairs a cut-paper illustration with a link to the work. Further awards and certifications expand on demand. Education keeps its credit rows.

### Signature: Cut-Paper Figures
The opening cutouts double as navigation. The Raft demo uses ink discs, with a bone leader, dashed candidates and an empty ring for a node that is down.

### Competitive Programming Charts
A measured record, drawn in the world's marks.
- **KPI row:** four figures between hairlines, each an Ink Two caption over a large title-face number; hairline dividers between cells.
- **Segmented bar:** a 60px-tall bar of platform segments with 2px gaps, each segment in its platform slot with its count printed in the title face in the paired label colour. Beneath, a legend of 14px square swatches, platform names, data-type counts and percentages over hairlines.
- **Rating step chart:** an ink step line over hairline gridlines, data-type axes, dashed Ink Two reference lines for rank thresholds with label-caps names, square orange markers outlined in the ground (outlined in the foreground when active), and the latest rating printed in the title face at the line's end.
- **Heatmap:** square day cells on the sequential orange ramp (see Colors), a hairline-coloured empty step, a 1.5px foreground outline on hover, and a square-swatch scale beside label-and-figure totals.
- **Tooltip:** an ink slab with ground-coloured text, square, no border, a title-face value then a short Franklin line, sitting 10px above its mark.
- **Table view:** a disclosure that opens the same data as a table: label-caps heads over a 2px rule, hairline rows, right-aligned data-type numbers.
- **Figure captions:** label caps with a plain Franklin aside in Ink Two.

### Toast and Palette
The toast is an ink box with a 2px bone border and label caps, centred at the bottom. The command palette is a ground box with a 2px ink border; the selected row fills orange with ink text.

## Do's and Don'ts

### Do:
- **Do** open every major act on one flat field (orange #D85A26, ochre #C27A1F, midnight #2E4A5C or olive #5E5A3E) with grain and a single cut-paper silhouette.
- **Do** set every title, label, button and status credit in League Gothic uppercase, and run act titles through the cut-letter treatment (±0.035em, ±1.3deg, seeded).
- **Do** keep ink type, ink buttons and ink focus rings on the orange fields, orange demo sheets and the contact card in both themes.
- **Do** carry structure with 2px ink rules and divide inside with 1px hairlines (#CDBFA2 light, #3B342C dark).
- **Do** explain measurements alongside the feature and include the test conditions where they matter.
- **Do** mark the live thing with the jittery line, and only the live thing.
- **Do** time state changes with `steps()`: 0.12s steps(2) for hover and toggles, steps(3) to steps(5) for flashes and bars, steps(10) for the signature wipe.
- **Do** colour competitive-programming platforms only from their validated slots, and keep chart marks square.
- **Do** show existing photographs and thumbnails grayscale at rest, colour on hover.

### Don't:
- **Don't** round a corner. Circles are allowed only where the content is a disc; a cut corner is a 45deg snip, never a radius.
- **Don't** use pill chips, rounded cards or a dark neon hero.
- **Don't** add drop shadows, glows or blurs to lift a surface.
- **Don't** use JetBrains Mono for anything that is not data.
- **Don't** use the signature face anywhere but the contact card's signature.
- **Don't** gradient or split a field, or put two silhouettes on one act.
- **Don't** add motion that is not tied to scroll, pointer or a choice. The authored moments are listed under The Moving Picture; everything else stays still, and nothing animates under reduced motion.
- **Don't** set Orange #D85A26 as text on bone; use Ledger Rust #A63A12 for text-weight accents.

## The Moving Picture

Added December 2026. The page behaves like the title sequence it is drawn as. Each part is an enhancement over a complete static layout, stops when off screen, and is off under reduced motion (the paper pieces still change, without travel).

- **The dive.** The hero pins while four crooked paper rings (bone, ochre, midnight, ink) open from the pupil. Focus areas sits on the resulting ink field with one line figure per area.
- **Acts.** Fields have torn top and bottom edges. Title letters rise once (`steps(5)`, 38ms apart). Silhouette pieces assemble with the scroll in twelfths and dodge the pointer.
- **One hundred pieces.** Experience figures use exactly 100 cut squares on an ochre sheet. Ink is what remains, bone is what the result is about, dashed slots are what was removed. A key says what one piece stands for.
- **Linked views.** In Research, the selected row, its dot and the preview sheet always match.
- **Evidence slips.** An underlined tool opens an orange slip naming the work that used it. Matches come from the page's own stacks and copy, never from a hand-kept list.
- **Header.** Takes the field beneath it (orange, ink or ground), carries reading progress as a 4px rule, and its eye blinks when the field changes.
- **Theme change.** An iris opens from the switch.
