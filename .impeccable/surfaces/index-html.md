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

STORY: In one screen the visitor reads who he is and what he is doing this week, and can open the resume or his contact card. A band of four focus areas comes first. Then scrolling cuts through acts: Work (employment only), Projects (an explorer: a rail of fourteen projects in four categories, one title card open at a time with its measured spec sheet, its live demo and a summary column synced from the repo), Research, Toolkit as credits, Off the keyboard, End credits for awards and education, and a closing contact card. They leave believing the numbers, and they email him.

FIRST VIEWPORT: Full-bleed orange field. Left two-thirds: EASHAAN / MANOHAR in giant bone skinny caps, the second line indented and tilted, the whole name a button that opens the contact card (a bone "Contact card" tag cut beside it); under it the role line (Full-stack platform and product engineer / AI + systems architect) in ink caps, one ink line of thesis, the role switch (Everything / SDE roles / AI, ML and data roles) and two actions, Resume (ink slab) and Copy email (outline). Choosing a role folds this into a masthead over The Brief, a bone newspaper front page for that role that fits one screen (user request, Dec 2026). Right third: Now showing, a bone card with a snipped corner listing the four newest entries of the synced feed (tag, date, line), the jittery line under the newest tag. The Raft cluster moved into the RaftKV project as an orange field sheet (user request, Dec 2026). Slim header on the field: name, section links, Jump to (Ctrl K), theme.

FORM: Challenger world "Title Sequence" (catalog posters-covers-sleeves-saul-bass-title), chosen by the user over the assigned Market Monitor and the Datasheet pick; seed:67c5ae9b1ae1c4be. Signature interaction: a jittery hand-drawn line marks whatever is live (leader node, active section link, chosen role). Motion grammar: staccato paper-cut jumps (stepped timing), one orchestrated title entrance on load, nothing animated under reduced motion.

FINISH: unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance

## Memorable moment

The Adi talam player as eight cut-paper hands: each beat swaps the silhouette (clap, finger counts, wave) as the tala plays.

## Unresolved

- The sync job's model path runs only once the owner adds model secrets (Azure OpenAI, Groq or Claude); until then entries use the source text.

- The new CV carries a headshot; the site does not use it yet (offered to the user, not added unasked).
- Resolved: the user supplied a new CV (Nov 2026) that the site and resume link now follow. ServeSim's repo is not public yet, so its card has no source link.
