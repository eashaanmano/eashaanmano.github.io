# eashaan.runs-on.dev

My personal site — **[eashaan.runs-on.dev](https://eashaan.runs-on.dev)**

A single hand-written HTML file: no framework, no build step, no trackers, fonts served from this repo. It's laid out like an opening title sequence, and everything interactive runs in your browser:

- **Projects explorer** — fourteen projects on a rail, sorted into four categories; each opens with its spec sheet, its live demo and a summary column kept current from the repo
- **RaftKV** — a live 5-node Raft cluster; crash the leader and watch a new one get elected
- **LedgerFlow** — a double-entry ledger that refuses to double-charge, with webhook retries and a dead-letter queue
- **OrderBook** — a price-time priority matching engine you can sweep with market orders
- **Proctor** — scan a tool's output before an AI agent reads it: secrets masked, injected instructions withheld, every scan hash-chained
- **SafeMind, scene description, MRI/CT/PET fusion, load forecasting** — the ML work, each with its own interactive figure
- **Now showing** — what I'm working on, pulled from my commits and notes
- **Contact card** — click my name at the top
- **Adi talam** — a Carnatic tala player drawn as eight cut-paper hands
- **Ctrl/⌘ + K** to jump anywhere, and a terminal for the toolkit (try `help`, `grep kafka` or `view ai`)

**Recruiter briefs.** Choosing *SDE roles* or *AI, ML and data roles* at the top turns the first screen into a one-page brief (experience, selected projects, skills, contests, recognition, the latest update and contacts), and printing it gives one A4 page. Direct links: [SDE brief](https://eashaan.runs-on.dev/#swe) · [AI/ML brief](https://eashaan.runs-on.dev/#ai)

Project numbers come from each repo's README, with the hardware they were measured on.

## Keeping it current

A GitHub Action ([`.github/workflows/sync.yml`](.github/workflows/sync.yml)) runs every six hours, whenever I open or edit an issue, and whenever `content/now.md` changes. It writes four files the page reads on load:

| File | What it holds | Where it comes from |
|---|---|---|
| `data/now.json` | The **Now showing** feed | Issues I open here, `content/now.md`, and my own pushes and releases |
| `data/projects.json` | The summary column of each project, and any new project | READMEs and recent commits; repos with the `portfolio` topic are added as new projects |
| `data/certs.json` | Certifications added after launch | Issues I open with the *Add a certification* form |
| `data/cp.json` | The competitive-programming figures | My public [codeyes.in](https://codeyes.in/u/martymcfly) profile |

**Posting an update.** Open an issue on this repo and start the title with a tag, for example `#academic Secured a 9.2 CGPA in semester 1` or `#paper Accepted at …`. Tags: `#building #shipped #academic #paper #award #work #talk #reading #community #cert #note`; write `#now` and the model picks one. Only issues I open count. Close an issue as *not planned*, or label it `hide`, to take it down. Lines in [`content/now.md`](content/now.md) work the same way.

**Adding a certification.** Open [New issue → Add a certification](https://github.com/eashaanmano/eashaanmano.github.io/issues/new?template=cert.yml) and fill in the name, issuer and year. Paste the credential link if there is one (Coursera: *Share certificate* gives a `coursera.org/verify/…` link), or drag the certificate PDF or image from your computer into the file box, and GitHub uploads it. Anything dragged into an issue here is public. A few minutes after submitting, the certificate appears in the Certifications list, linked to the credential or the file, and as a Now entry. A plain issue titled `#cert Name – Issuer – 2026` works too. Close it as *not planned*, or label it `hide`, to take it down.

**Adding a project.** Give the repo the `portfolio` topic. It shows up in the explorer on the next run, filed under the category the model picks; pin one with a topic such as `portfolio-systems`, `portfolio-perf`, `portfolio-llm` or `portfolio-ml`. Projects written by hand on the page stay as written; the sync only fills in their summary column. Those are listed under `known` in [`scripts/sync/config.mjs`](scripts/sync/config.mjs).

**The model.** A model tidies each update into one line and summarises READMEs and commits. Any number it writes must appear in the source text, or its output is dropped. Without one, the job still runs and uses the text as written. Add repository secrets for whichever you have; the job tries them in this order and falls back to the next if one fails:

| Provider | Secrets | Cost |
|---|---|---|
| Azure OpenAI in Microsoft Foundry (the HireFlo deployment works) | `AZURE_OPENAI_ENDPOINT`, `AZURE_OPENAI_API_KEY`, `AZURE_OPENAI_DEPLOYMENT` | Billed to the Azure subscription; a few short calls a day |
| Groq | `GROQ_API_KEY` (optional `GROQ_MODEL` variable, default `llama-3.3-70b-versatile`) | Free tier |
| Claude | `ANTHROPIC_API_KEY` (optional `SYNC_MODEL` variable, default `claude-opus-5-5`) | Billed per token |

A `SYNC_PROVIDER` variable (`azure`, `groq` or `anthropic`) moves one to the front. The page names the model that wrote each summary. Run it by hand from the Actions tab, or locally with `GITHUB_TOKEN=$(gh auth token) node scripts/sync/sync.mjs` after `npm ci --prefix scripts/sync`.

Hosted on GitHub Pages · domain via [runs-on.dev](https://runs-on.dev)
