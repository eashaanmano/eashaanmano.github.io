# eashaan.runs-on.dev

My personal site — **[eashaan.runs-on.dev](https://eashaan.runs-on.dev)**

A single hand-written HTML file: no framework, no build step, no trackers, fonts served from this repo. It's laid out like an opening title sequence, and everything interactive runs in your browser:

- **Portfolio map** — click or tap a pin to open a section, drag it to pull the threads, or select the eye for a random section. Keyboard users can Tab to a pin and press Enter. **Back to map** returns to the same pin.
- **The dive** — scroll from the first screen and the pupil opens until the page is inside the eye, where each focus area redraws the line figure
- **Experience** — one hundred pieces of paper rearrange into each result as you read; click them to scatter them
- **Research** — the list, the dot map and the preview sheet follow each other
- **Toolkit** — search the list, or select an underlined tool to see where it was used
- **Strum a raga** — eight strings tuned to Mohanam, Hamsadhwani, Kalyani or Hindolam, synthesised in the browser
- **Projects** — finish the sentence “I’m interested in … and I want to see …” and the title cards change to the projects that match. Open one to try its demo; thirty-two projects each have one. **List all** shows the plain index.
- **RaftKV** — a live 5-node Raft cluster; crash the leader and watch a new one get elected
- **LedgerFlow** — a double-entry ledger that refuses to double-charge, with webhook retries and a dead-letter queue
- **HireFlo** — mark a student absent or let an interview overrun, then replan the schedule
- **PulseGate** — take a server offline and send a burst of requests through the gateway
- **OrderBook** — a price-time priority matching engine you can sweep with market orders
- **TinyInfer** — draw a digit and compare the scores and memory use with FP32 and INT8 weights
- **ServeSim** — change a prompt's length and compare three scheduling policies
- **Ratchet** — run checks on a proposed change to an assistant before it can merge
- **Glassbox** — follow a token through the layers of a language model
- **MemShard** — route a question to a memory shard or fall back to retrieval
- **IssueBench** — compare two ticket-triage decisions on the same case
- **AXIOMSHIFT** — test a causal rule, then change the world and test it again
- **Proctor** — scan a tool's output before an AI agent reads it: secrets masked, injected instructions withheld, every scan hash-chained
- **HybridSearch** — balance keyword matching and topic similarity on a small set of passages
- **Compensate** — run a trip that fails halfway and compare an agent alone with one that can undo its actions
- **Vellam** — flood a crossing and see who gets sent where
- **DejaBug** — record a bug in a tiny shop, replay it without the database and turn it into a test
- **Twin** — connect sample accounts and see who it suggests building with
- **Switchyard** — send ninety prompts at two models under three routing policies
- **Faultline** — run a small trained transformer in FP32 and INT8 and repair the operation that flips its answer (the model is in `data/faultline.json`)
- **FuzzNum** — hunt real rounding bugs in your browser’s own arithmetic
- **InferOps** — judge a new LLM deployment through fresh noise each time
- **Formica** — break a service and watch a colony look for it
- **SceneSeek** — find a moment in a twelve-shot film
- **TraceLM** — ask about a contract, then make the model forget a paragraph
- **NeuroForge** — train a tiny specialist and see whether it earns its promotion
- **OneCatalog** — match films across two fictional catalogs
- **Mutiny** — find the test case that exposes a bug in a delivery fee calculation
- **SafeMind, scene description, MRI/CT/PET fusion, load forecasting** — the ML work, each with its own interactive figure
- **Recognition** — select an award to open the work behind it, or expand the certification list
- **Tried demos** — each demo you try gets its slip punched; the count is kept only in your browser
- **Contact card** — click my name at the top
- **Ctrl/⌘ + K** to jump anywhere, and a terminal for the toolkit (try `help`, `grep kafka` or `view ai`)

**Recruiter briefs.** Choosing *SDE* or *AI, ML & data* at the top turns the first screen into a one-page brief (experience, selected projects, skills, contests, recognition and contacts), and printing it gives one A4 page. Direct links: [SDE brief](https://eashaan.runs-on.dev/#swe) · [AI/ML brief](https://eashaan.runs-on.dev/#ai)

The demos run in the browser. They use small examples and simulations so you can try the ideas without connecting to the project backends.

## Keeping it current

A GitHub Action ([`.github/workflows/sync.yml`](.github/workflows/sync.yml)) runs every six hours, whenever I open or edit an issue, and whenever `content/now.md` changes. The page loads the project, certification and contest files. The update archive stays in the repository.

| File | What it holds | Where it comes from |
|---|---|---|
| `data/now.json` | Update archive | Issues I open here, `content/now.md`, and my own pushes and releases |
| `data/projects.json` | Optional feature updates and new project entries | READMEs and recent commits from known repos and those with the `portfolio` topic |
| `data/certs.json` | Certifications added after launch | Issues I open with the *Add a certification* form |
| `data/cp.json` | The competitive-programming figures | My public [codeyes.in](https://codeyes.in/u/martymcfly) profile |

**Adding a certification.** Open [New issue → Add a certification](https://github.com/eashaanmano/eashaanmano.github.io/issues/new?template=cert.yml) and fill in the name, issuer and year. Paste the credential link if there is one (Coursera: *Share certificate* gives a `coursera.org/verify/…` link), or drag the certificate PDF or image from your computer into the file box, and GitHub uploads it. Anything dragged into an issue here is public. A few minutes after submitting, the certificate appears in the Certifications list, linked to the credential or the file. A plain issue titled `#cert Name – Issuer – 2026` works too. Close it as *not planned*, or label it `hide`, to take it down.

**Adding a project.** Give the repo the `portfolio` topic. It shows up among the titles on the next run, with a stand-in symbol until one is drawn in `CAST_ART`. Pin a category with `portfolio-systems`, `portfolio-perf`, `portfolio-llm` or `portfolio-ml`. Demos are written by hand in `index.html`. For projects listed under `known` in [`scripts/sync/config.mjs`](scripts/sync/config.mjs), the sync preserves the page copy and can append one feature from a recent change.

**The project search.** Each project has a line of keywords in `TAGS`, inside `index.html`. Keep them true to the project, because the title card shows which one matched. Its README text is searched too, at a lower weight. After a change, run `node scripts/search/test.mjs`.

**The model.** The model drafts a short description, a walkthrough and a feature list for each new project. Each feature needs a matching source excerpt that includes any numbers in the claim. For hand-written entries, only changes after `projectCopyThrough` qualify. Update that date after reviewing all entries together. Without a model, the job uses the repo description or README. Configure one or more providers using repository secrets. The job tries them in the order below.

| Provider | Secrets | Cost |
|---|---|---|
| Azure OpenAI in Microsoft Foundry (the HireFlo deployment works) | `AZURE_OPENAI_ENDPOINT`, `AZURE_OPENAI_API_KEY`, `AZURE_OPENAI_DEPLOYMENT` | Billed to the Azure subscription; a few short calls a day |
| Groq | `GROQ_API_KEY` (optional `GROQ_MODEL` variable, default `llama-3.3-70b-versatile`) | Free tier |
| Claude | `ANTHROPIC_API_KEY` (optional `SYNC_MODEL` variable, default `claude-opus-5-5`) | Billed per token |

A `SYNC_PROVIDER` variable (`azure`, `groq` or `anthropic`) moves one to the front. Run the sync by hand from the Actions tab, or locally with `GITHUB_TOKEN=$(gh auth token) node scripts/sync/sync.mjs` after `npm ci --prefix scripts/sync`.

Hosted on GitHub Pages · domain via [runs-on.dev](https://runs-on.dev)
