---
version: 1
slug: "index-html"
primary_target: "index.html"
related_targets: []
---

## Scope

`index.html`, the whole portfolio page at eashaan.runs-on.dev. Mode: Experience (the work leads; a recruiter must still get the verdict and the resume in one screen).

Audience: campus recruiters and hiring managers for SDE and AI/ML roles, equally. Action: open the resume, copy the email, or switch the page to their role. Proof: seven live demos plus a new Proctor scanner demo, measured numbers synced to each repo's README. Constraints: single hand-written HTML file, no build step, no trackers, all demos kept, light and dark.

## Direction contract

THESIS: The page plays like a mid-century opening title sequence: one flat colour field per act, one idea per card, and the cut-paper shapes are the live demos. It refuses the developer-portfolio default of rounded cards, pill chips and a dark neon hero.

OWN-WORLD: Burnt-orange field (#D85A26), ink (#141210), bone stock (#EFE6D2), with olive (#5E5A3E), midnight (#2E4A5C) and ochre (#C27A1F) as act fields. Flat fields, square edges, no shadows, a faint silk-screen grain. League Gothic skinny caps set slightly off baseline for titles, Libre Franklin for reading, JetBrains Mono only for data. Buttons are ink-outlined boxes; primary is an ink slab with bone caps.

The opening poster pairs the introduction and contact card with a map of Experience, Projects, Research, Toolkit, Beyond code, Recognition and Contact. The resume, copy-email action and role-specific briefs sit under the introduction. The graph moves below the copy on phones. The four focus areas follow the poster.

Each project with a working demo includes a shortcut to it. The SDE and AI, ML & data briefs replace the poster with a printable page, and Full portfolio returns to the poster.

FORM: Challenger world "Title Sequence" (catalog posters-covers-sleeves-saul-bass-title), chosen by the user over the assigned Market Monitor and the Datasheet pick; seed:67c5ae9b1ae1c4be. Signature interaction: a jittery hand-drawn line marks whatever is live (leader node, active section link, chosen role). Motion grammar: staccato paper-cut jumps (stepped timing), one orchestrated title entrance on load, nothing animated under reduced motion.

FINISH: unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance

## Memorable moment

The eye follows the selected pin. Pulling a pin moves its connecting threads. Each pin opens a section and the header takes the visitor back to that pin.

## Unresolved

- The sync job's model path runs only once the owner adds model secrets (Azure OpenAI, Groq or Claude); until then entries use the source text.

- The new CV carries a headshot; the site does not use it yet (offered to the user, not added unasked).
- Resolved: the user supplied a new CV (Nov 2026) that the site and resume link now follow. ServeSim's repo is not public yet, so its card has no source link.
