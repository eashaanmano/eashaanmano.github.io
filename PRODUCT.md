# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Primary: campus recruiters and hiring managers screening Eashaan for **SDE and AI/ML roles, weighted equally** (confirmed). They arrive from a resume link, LinkedIn or a placement-cell list, usually skim in under a minute, and decide whether to shortlist, forward or reach out. Many open the link on a phone.

Secondary: engineers on an interview loop checking depth, research collaborators, and peers from student communities.

## Product Purpose

A personal portfolio at eashaan.runs-on.dev that proves engineering depth instead of claiming it: the systems and ML projects run as live, honest simulations in the browser. Success means a recruiter leaves knowing (1) he builds correctness-critical systems and production AI, (2) the numbers behind that, and (3) how to contact him or grab the resume. It should also show a rounded person (teaching, community, music, cinema, philosophy) without pulling attention from the hiring decision (confirmed).

## Positioning

Every flagship project is demonstrated, not described: crash a live Raft leader (now inside the RaftKV project), retry a payment against an idempotent ledger, sweep an order book, drag a model's decision threshold. Metrics come from each repo's measured results, with the hardware caveats the READMEs state. Research (17 Scopus-indexed works, a design patent) and 1.5 years shipping LLM tooling at BNY sit alongside the systems work.

## Operating Context

- Hosted on GitHub Pages from `eashaanmano/eashaanmano.github.io`, custom domain via runs-on.dev (CNAME).
- Shared links: `#swe` and `#ai` open recruiter-tailored views (the lens). Ctrl/⌘ K opens a command palette.
- A hidden prep vault (`/vault/`, noindex) is opened by the terminal's `prep` command; it is personal and stays out of navigation.
- A GitHub Action (`.github/workflows/sync.yml`, `scripts/sync/`) writes `data/now.json` (Now showing feed: issues the owner opens with a #tag, `content/now.md`, own pushes and releases), `data/projects.json` (summary column for hand-written projects; repos with the `portfolio` topic become new projects) and `data/cp.json` (codeyes.in profile). With a model configured (Azure OpenAI from the HireFlo Foundry deployment, Groq's free tier, or Claude; secrets in the repo, tried in that order) the text is tidied; any number not in the source is dropped. GitHub Models, a free option, was retired on 30 July 2026. Hand-written projects without a public repo stay exactly as written (confirmed).
- Clicking the hero name opens a contact card (dialog) with every link, Save contact (.vcf) and a signature (confirmed).
- Resume: `Eashaan_Manohar_CV.pdf` in the repo root (November 2026 version, supplied by the user; it is the source of truth for BNY outcomes, ServeSim and TinyInfer numbers).

## Capabilities and Constraints

- Single hand-written `index.html`: semantic HTML, modern CSS, vanilla JS. No framework, no build step, no trackers (stated in README; preserve). The page reads `data/*.json` on load and keeps a baked copy for visitors without JavaScript.
- All live demos stay: Raft cluster, ledger, order book, Proctor scanner, SafeMind threshold, scene pipeline, MRI/CT/PET fusion, RBF forecast (confirmed). Demo data is synthetic and labelled as such. Projects are cast by a sentence: a role and something to see choose which title cards play, and one project opens at a time (confirmed, Jan 2027). Role changes the order and never hides a match; when nothing fits, the page says so.
- Light and dark themes, reduced-motion support, keyboard access throughout.
- Fonts are self-hosted in `fonts/`; images are small local WebP thumbnails.

## Brand Commitments

- Name: Eashaan Manohar. Domain wordplay: "eashaan.runs-on.dev".
- Voice: plain, specific, first person, numbers over adjectives, honest caveats ("Slowed down so you can watch it", "these are not SafeMind's real outputs"). No hype.

## Evidence on Hand

- Measured results in repo READMEs: RaftKV (0 linearizability violations over ~399K ops under faults; 39.6K writes/s on 3 nodes, 15.0K/s on 5 nodes with p99 13.8 ms; failover 380–480 ms), OrderBook (~17M commands/s replay, p99 415 ns, ~12× a std::map reference, zero hot-path allocations), LedgerFlow (2,400 concurrent duplicate requests with 0 errors and balanced books; p99 47.9 ms at 200 req/s; 302 of 302 webhooks delivered after a 20 s receiver outage, 0 dead-lettered).
- New repos: Proctor (AI-agent firewall and flight recorder, TypeScript, WIP: hash-chained ledger and response scanner done), HireFlo (placement-drive operations layer, FastAPI + React + OR-Tools CP-SAT, SSL Lab project at NITC), TinyInfer (C++20 inference engine; CV: INT8 at 65% of ONNX Runtime throughput, 5x naive, <0.8 accuracy drop; repo README still WIP).
- From the CV, no public repo yet: ServeSim (LLM serving scheduler simulator; cost model <9% error on Llama 3.2; length-aware scheduling -15% p99 TTFT; paged KV -25% memory, +10% goodput).
- In progress, no numbers by design: PulseGate (API gateway), Mutiny (adversarial agent mutation testing), HybridSearch (BEIR FiQA hybrid retrieval + RAG). On record, one line each: EvalForge, Tanglish.
- BNY work, awards, certifications, publications, teaching and community roles as listed on the current site and CV.
- Competitive programming, synced from codeyes.in/u/martymcfly (1 Dec 2026): 296 problems across 5 platforms, Codeforces 1241 (Pupil), CodeChef 1000 (the earlier 1543 was wrong; CodeChef itself shows 1000), 9 rated contests, 13-day streak.
- The CV includes a headshot; the site does not use it yet. Absent: testimonials and LinkedIn-only content. Do not fabricate these.

## Product Principles

1. Prove, then claim: every number on the page traces to a repo, paper or employer outcome.
2. A recruiter gets the verdict in one screen; depth is there for whoever keeps scrolling.
3. Two audiences, one page: SDE and AI/ML readers each see their best work first without a second site.
4. The person is part of the evidence: teaching, community and music show how he works, kept short.
5. Honest demos: synthetic data is labelled, simulations say how they are slowed or simplified.

## Accessibility & Inclusion

WCAG 2.2 AA contrast in both themes, full keyboard operation of every demo, `prefers-reduced-motion` honoured (no intro, no animated demos autoplaying), touch targets ≥ 44px on mobile.
