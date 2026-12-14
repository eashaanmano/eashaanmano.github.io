// Builds data/now.json, data/projects.json, data/certs.json and data/cp.json for the site.
//
// Sources
//   Now feed   issues you open on the site repo (start the title with #tag, or label them),
//              lines in content/now.md, and your own pushes and releases on GitHub.
//   Projects   README and recent commits of the hand-written projects (summary column only),
//              plus any repo with the `portfolio` topic (added as a new project).
//   Certs      issues tagged #cert (the "Add a certification" issue form), added to the
//              Certifications list; each one is also posted to the Now feed.
//   CP stats   the public codeyes.in profile.
//
// With ANTHROPIC_API_KEY set, Claude rewrites entries and summarises READMEs. Without it,
// the job still runs and uses the text as written. Every number in a model's output must
// appear in its source text, or that output is thrown away.

import fs from 'node:fs/promises';
import path from 'node:path';
import crypto from 'node:crypto';
import { fileURLToPath } from 'node:url';
import Anthropic from '@anthropic-ai/sdk';
import { CONFIG } from './config.mjs';
import { parseCert } from './certs.mjs';

const here = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(here, '..', '..');
const DATA = path.join(ROOT, 'data');
const NOTES = path.join(ROOT, 'content', 'now.md');
const OWNER = process.env.SYNC_OWNER || CONFIG.owner;
const SITE_REPO = CONFIG.siteRepo;
const MODEL = process.env.SYNC_MODEL || CONFIG.model;
const TOKEN = process.env.GITHUB_TOKEN || process.env.GH_TOKEN || '';
const SCHEMA_VERSION = 4; // bump to re-summarise everything

const log = (...a) => console.log('[sync]', ...a);
const warn = (...a) => console.warn('[sync] warning:', ...a);
const sha = (s) => crypto.createHash('sha256').update(s).digest('hex').slice(0, 16);

/* ---------------- GitHub ---------------- */

async function gh(p, { raw = false } = {}) {
  const res = await fetch(`https://api.github.com/${p}`, {
    headers: {
      Accept: raw ? 'application/vnd.github.raw+json' : 'application/vnd.github+json',
      'X-GitHub-Api-Version': '2022-11-28',
      'User-Agent': 'portfolio-sync',
      ...(TOKEN ? { Authorization: `Bearer ${TOKEN}` } : {}),
    },
  });
  if (res.status === 404 || res.status === 409) return null; // missing, or an empty repo
  if (!res.ok) throw new Error(`GitHub ${res.status} on ${p}: ${(await res.text()).slice(0, 200)}`);
  return raw ? res.text() : res.json();
}

/* ---------------- model providers ----------------
   azure      Azure OpenAI in Microsoft Foundry: AZURE_OPENAI_ENDPOINT, AZURE_OPENAI_API_KEY, AZURE_OPENAI_DEPLOYMENT
   groq       Groq, free tier: GROQ_API_KEY (model: GROQ_MODEL, default llama-3.3-70b-versatile)
   anthropic  Claude: ANTHROPIC_API_KEY (model: SYNC_MODEL, default from config.mjs)
   Every provider whose settings are present is used, in that order; SYNC_PROVIDER moves one to the front.
   If a provider fails, the next one is tried. With none, the job uses the text as written. */

const env = process.env;
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

function azureUrl(endpoint) {
  // Accept the endpoint as the portal shows it (with or without /openai/v1, or a Foundry project URL).
  let base = endpoint.trim().replace(/\/+$/, '');
  if (base.includes('/api/projects/')) base = base.split('/api/projects/')[0];
  for (const tail of ['/chat/completions', '/openai/v1', '/openai']) if (base.endsWith(tail)) base = base.slice(0, -tail.length);
  return `${base}/openai/v1/chat/completions`;
}

function configuredProviders() {
  if (env.SYNC_NO_LLM) return [];
  const list = [];
  if (env.AZURE_OPENAI_ENDPOINT && env.AZURE_OPENAI_API_KEY && env.AZURE_OPENAI_DEPLOYMENT) {
    list.push({
      name: 'azure', style: 'openai', model: env.AZURE_OPENAI_DEPLOYMENT, label: `${env.AZURE_OPENAI_DEPLOYMENT} on Azure OpenAI`,
      url: azureUrl(env.AZURE_OPENAI_ENDPOINT), headers: { 'api-key': env.AZURE_OPENAI_API_KEY }, cap: 40000,
    });
  }
  if (env.GROQ_API_KEY) {
    const model = env.GROQ_MODEL || 'llama-3.3-70b-versatile';
    list.push({
      name: 'groq', style: 'openai', model, label: `${model} on Groq`,
      url: 'https://api.groq.com/openai/v1/chat/completions', headers: { Authorization: `Bearer ${env.GROQ_API_KEY}` },
      cap: 14000, // the free tier allows about 12K tokens a minute
    });
  }
  if (env.ANTHROPIC_API_KEY) list.push({ name: 'anthropic', style: 'anthropic', model: MODEL, label: MODEL, cap: 40000, client: new Anthropic() });
  const pref = (env.SYNC_PROVIDER || '').toLowerCase();
  return list.sort((a, b) => (b.name === pref) - (a.name === pref));
}
let providers = configuredProviders();
const llmOn = () => providers.length > 0;
const inputCap = () => Math.min(...providers.map((p) => p.cap), 40000);
let lastVia = null; // label of the provider that answered the last successful request

class AuthFailure extends Error {}

// A small JSON Schema check for the shapes used here: object, array, string, enum, required.
function conforms(v, s) {
  // enums are not enforced here: callers map an unknown value to a safe default instead of losing the reply
  if (s.type === 'string') return typeof v === 'string';
  if (s.type === 'array') return Array.isArray(v) && v.every((x) => conforms(x, s.items));
  if (s.type === 'object') {
    if (!v || typeof v !== 'object' || Array.isArray(v)) return false;
    return (s.required || []).every((k) => k in v && conforms(v[k], s.properties[k]));
  }
  return true;
}

async function askOpenAICompatible(p, system, user, schema) {
  const sys = `${system}\n\nReply with a single JSON object and nothing else. It must match this JSON Schema:\n${JSON.stringify(schema)}`;
  let body = {
    model: p.model,
    messages: [{ role: 'system', content: sys }, { role: 'user', content: user }],
    max_completion_tokens: 4000,
    temperature: 0.2,
    response_format: { type: 'json_object' },
  };
  // settings this model already rejected earlier in the run
  for (const k of p.dropped || []) { if (k === 'max_completion_tokens') { body.max_tokens = body.max_completion_tokens; } delete body[k]; }
  for (let attempt = 0; attempt < 4; attempt++) {
    const res = await fetch(p.url, { method: 'POST', headers: { 'content-type': 'application/json', ...p.headers }, body: JSON.stringify(body) });
    if (res.ok) {
      const j = await res.json();
      const choice = j.choices?.[0];
      if (choice?.finish_reason === 'length') throw new Error('the reply was cut off');
      return JSON.parse(choice?.message?.content || '');
    }
    const text = await res.text();
    if (res.status === 401 || res.status === 403) throw new AuthFailure(`${p.name} rejected the key (${res.status})`);
    if (res.status === 400) {
      // Some models reject temperature, response_format or a token parameter: drop or swap it and retry.
      const e = text.toLowerCase();
      const b = { ...body };
      const drop = (k) => { (p.dropped ||= new Set()).add(k); };
      let changed = false;
      if (e.includes('temperature') && 'temperature' in b) { delete b.temperature; drop('temperature'); changed = true; }
      if (e.includes('response_format') && 'response_format' in b) { delete b.response_format; drop('response_format'); changed = true; }
      if (e.includes('max_completion_tokens') && 'max_completion_tokens' in b) { b.max_tokens = b.max_completion_tokens; delete b.max_completion_tokens; drop('max_completion_tokens'); changed = true; }
      if (changed) { body = b; continue; }
    }
    if ((res.status === 429 || res.status >= 500) && attempt < 3) {
      const wait = Math.min(30, Number(res.headers.get('retry-after')) || 4 * (attempt + 1));
      await sleep(wait * 1000);
      continue;
    }
    throw new Error(`${p.name} ${res.status}: ${text.slice(0, 200)}`);
  }
  throw new Error(`${p.name}: gave up after retries`);
}

async function askAnthropic(p, system, user, schema) {
  try {
    const res = await p.client.beta.messages.create({
      model: p.model,
      max_tokens: 8000,
      ...(/^claude-(opus|sonnet|fable)/.test(p.model) ? { betas: ['server-side-fallback-2026-07-01'], fallbacks: 'default' } : {}),
      output_config: { effort: 'low', format: { type: 'json_schema', schema } },
      system,
      messages: [{ role: 'user', content: user }],
    });
    if (res.stop_reason === 'refusal') throw new Error('the model declined the request');
    if (res.stop_reason === 'max_tokens') throw new Error('the reply was cut off');
    return JSON.parse(res.content.filter((b) => b.type === 'text').map((b) => b.text).join(''));
  } catch (err) {
    if (err instanceof Anthropic.AuthenticationError || err instanceof Anthropic.PermissionDeniedError) throw new AuthFailure('anthropic rejected the key');
    throw err;
  }
}

// Asks each provider in turn; returns the parsed JSON, or null if none could answer.
async function ask(system, user, schema) {
  for (const p of [...providers]) {
    try {
      const out = p.style === 'anthropic' ? await askAnthropic(p, system, user, schema) : await askOpenAICompatible(p, system, user, schema);
      if (!conforms(out, schema)) throw new Error('the reply did not match the expected shape');
      lastVia = p.label;
      return out;
    } catch (err) {
      if (err instanceof AuthFailure) {
        warn(`${err.message}; not using ${p.name} for the rest of this run`);
        providers = providers.filter((x) => x !== p);
      } else {
        warn(`${p.name}: ${err.message}`);
      }
    }
  }
  return null;
}

const VOICE =
  'You write for the portfolio of Eashaan Manohar, a software and AI engineer. Voice: plain, specific, ' +
  'numbers over adjectives, no hype, no emoji, no exclamation marks. Never add a fact, number, name or ' +
  'claim that is not in the source text. Keep every number exactly as it appears in the source.';

// Drops sentences that guess instead of reporting ("next steps likely involve ...").
const GUESS = /(likely|probably|presumably|possibly|potentially|expected to|aims? to|will (?:likely|probably))/i;
function noGuess(text) {
  return clean(String(text).split(/(?<=[.!?])s+/).filter((x) => !GUESS.test(x)).join(' '));
}

// Every number in `out` must appear in `src`. Model output that fails this is discarded.
const nums = (s) => (String(s).match(/\d+(?:[.,]\d+)*/g) || []).map((n) => n.replace(/,/g, ''));
function grounded(out, src) {
  const have = new Set(nums(src));
  return nums(out).every((n) => have.has(n));
}

/* ---------------- helpers ---------------- */

const dayFmt = new Intl.DateTimeFormat('en-CA', { timeZone: CONFIG.timeZone, year: 'numeric', month: '2-digit', day: '2-digit' });
const day = (iso) => dayFmt.format(new Date(iso)); // YYYY-MM-DD in the owner's time zone
function weekKey(iso) {
  const d = new Date(day(iso) + 'T00:00:00Z');
  const dow = (d.getUTCDay() + 6) % 7; // Monday = 0
  d.setUTCDate(d.getUTCDate() - dow);
  return d.toISOString().slice(0, 10);
}
const clean = (s) => String(s || '').replace(/\s+/g, ' ').trim();
// First line of a commit message, without a conventional-commit prefix like "feat(api): ".
const subject = (msg) => {
  const s = clean(String(msg).split('\n')[0]).replace(/^[a-z]+(\([^)]*\))?!?:\s+/i, '');
  return s.charAt(0).toUpperCase() + s.slice(1);
};

function resolveTag(word) {
  if (!word) return undefined;
  const w = word.toLowerCase();
  if (CONFIG.tags[w]) return w;
  if (w in CONFIG.tagAliases) return CONFIG.tagAliases[w]; // may be null: let the model pick
  return undefined;
}
// Pulls #tags out of a line. Returns { tag, text, tagged } where tagged means a #tag was present.
function splitTags(line) {
  let tag;
  let tagged = false;
  const text = line.replace(/(^|\s)#([a-z][a-z-]*)\b/gi, (m, sp, w) => {
    const t = resolveTag(w);
    if (t === undefined) return m; // not one of ours, keep it
    tagged = true;
    if (t && !tag) tag = t;
    return sp;
  });
  return { tag, text: clean(text), tagged };
}

function readmeText(md) {
  return String(md || '')
    .replace(/```[\s\S]*?```/g, ' ')
    .replace(/<!--[\s\S]*?-->/g, ' ')
    .replace(/!\[[^\]]*\]\([^)]*\)/g, ' ')
    .replace(/<[^>]+>/g, ' ')
    .replace(/\[([^\]]+)\]\([^)]*\)/g, '$1')
    .replace(/[ \t]+/g, ' ')
    .trim();
}
function firstParagraph(md) {
  const paras = readmeText(md).split(/\n\s*\n/).map((p) => p.trim());
  const p = paras.find((x) => x && !x.startsWith('#') && !/^[-|*>]/.test(x) && x.length > 60) || '';
  const sentences = clean(p.replace(/[*_`]/g, '')).match(/[^.!?]+[.!?]+/g) || [clean(p)];
  return clean(sentences.slice(0, 2).join(' ')).slice(0, 420);
}

async function readJSON(file, fallback) {
  try { return JSON.parse(await fs.readFile(file, 'utf8')); } catch { return fallback; }
}
// Writes only when the content (ignoring the timestamp) changed, so quiet runs make no commit.
async function writeIfChanged(name, body) {
  const file = path.join(DATA, name);
  const prev = await readJSON(file, null);
  const strip = (o) => { if (!o) return o; const { generatedAt, ...rest } = o; return rest; };
  if (prev && JSON.stringify(strip(prev)) === JSON.stringify(body)) { log(`${name}: unchanged`); return; }
  await fs.mkdir(DATA, { recursive: true });
  await fs.writeFile(file, JSON.stringify({ generatedAt: new Date().toISOString(), ...body }, null, 2) + '\n');
  log(`${name}: written`);
}

/* ---------------- repos ---------------- */

async function listRepos() {
  const repos = (await gh(`users/${OWNER}/repos?per_page=100&type=owner&sort=pushed`)) || [];
  return repos.filter((r) => !r.fork && !r.private);
}

const commitCache = new Map();
async function commitsSince(repo, days) {
  const key = `${repo}:${days}`;
  if (commitCache.has(key)) return commitCache.get(key);
  const since = new Date(Date.now() - days * 864e5).toISOString();
  const list = (await gh(`repos/${OWNER}/${repo}/commits?since=${since}&author=${OWNER}&per_page=100`)) || [];
  const out = list
    .filter((c) => (c.parents || []).length <= 1) // skip merge commits
    .map((c) => ({ sha: c.sha, date: c.commit.author.date, subject: subject(c.commit.message) }));
  commitCache.set(key, out);
  return out;
}

/* ---------------- Now feed ---------------- */

async function noteEntries() {
  let text = '';
  try { text = await fs.readFile(NOTES, 'utf8'); } catch { return []; }
  const out = [];
  for (const raw of text.split('\n')) {
    const m = raw.match(/^\s*[-*]\s+(\d{4}-\d{2}-\d{2})\s+(.+)$/);
    if (!m) continue;
    const { tag, text: body, tagged } = splitTags(m[2]);
    if (!body) continue;
    out.push({ id: 'note:' + sha(m[1] + body), date: m[1], tag, tagged, source: 'note', input: body });
  }
  return out;
}

// Your own issues on the site repo, minus pull requests and anything hidden. Fetched once per run.
let issueCache = null;
async function ownIssues() {
  if (issueCache) return issueCache;
  const issues = (await gh(`repos/${OWNER}/${SITE_REPO}/issues?state=all&creator=${OWNER}&per_page=100&sort=created&direction=desc`)) || [];
  issueCache = issues
    .filter((is) => !is.pull_request && is.user?.login === OWNER && is.state_reason !== 'not_planned')
    .map((is) => {
      const labels = (is.labels || []).map((l) => (typeof l === 'string' ? l : l.name).toLowerCase());
      const { tag: titleTag, text: title, tagged } = splitTags(is.title || '');
      const labelTag = labels.map(resolveTag).find((t) => t);
      return { is, labels, title, titleTag, labelTag, tag: titleTag || labelTag, tagged };
    })
    .filter((x) => !x.labels.includes('hide'));
  return issueCache;
}
const certOf = (x) => (x.tag === 'cert' ? parseCert(x.title, x.is.body, day(x.is.created_at)) : null);

async function issueEntries() {
  const out = [];
  for (const x of await ownIssues()) {
    const { is, labels, title, titleTag, labelTag, tagged } = x;
    const isNow = tagged || labels.includes('now') || labels.some((l) => resolveTag(l) !== undefined);
    if (!isNow) continue;
    if (x.tag === 'cert') {
      const c = certOf(x);
      if (!c) continue;
      const from = c.issuer ? ` from ${c.issuer}` : '';
      out.push({
        id: 'issue:' + is.number, date: day(is.created_at), tag: 'cert', tagged: true, source: 'issue',
        input: `Earned a certificate: ${c.name}${from}${c.year ? ` (${c.year})` : ''}.`,
        fallback: `Earned the ${c.name}${/certific/i.test(c.name) ? '' : ' certificate'}${from}.`,
      });
      continue;
    }
    const body = clean((is.body || '').replace(/<!--[\s\S]*?-->/g, ''));
    out.push({
      id: 'issue:' + is.number,
      date: day(is.created_at),
      tag: titleTag || labelTag,
      tagged: Boolean(titleTag || labelTag),
      source: 'issue',
      input: body ? `${title}\n${body}`.slice(0, 2000) : title,
    });
  }
  return out;
}

async function activityEntries(repos, titles) {
  const out = [];
  const active = repos.filter(
    (r) => !CONFIG.quietRepos.includes(r.name) && Date.now() - Date.parse(r.pushed_at) < CONFIG.activityDays * 864e5,
  );
  for (const r of active) {
    const name = titles[r.name.toLowerCase()] || r.name;
    const commits = await commitsSince(r.name, CONFIG.activityDays);
    const weeks = new Map();
    for (const c of commits) {
      const k = weekKey(c.date);
      if (!weeks.has(k)) weeks.set(k, []);
      weeks.get(k).push(c);
    }
    for (const [k, list] of weeks) {
      out.push({
        id: `gh:${r.name}:${k}`,
        date: day(list[0].date), // newest commit first
        tag: 'building',
        tagged: true,
        source: 'github',
        title: name,
        url: `https://github.com/${OWNER}/${r.name}/commits`,
        count: list.length,
        input: `Repository: ${name}${r.description ? ` (${r.description})` : ''}\nCommit messages this week:\n` +
          list.slice(0, 40).map((c) => '- ' + c.subject).join('\n'),
        fallback: list[0].subject.replace(/\.$/, '') + (list.length > 1 ? `, and ${list.length - 1} more commit${list.length > 2 ? 's' : ''}.` : '.'),
      });
    }
    const releases = (await gh(`repos/${OWNER}/${r.name}/releases?per_page=5`)) || [];
    for (const rel of releases) {
      if (rel.draft || Date.now() - Date.parse(rel.published_at) > CONFIG.activityDays * 864e5) continue;
      out.push({
        id: `rel:${r.name}:${rel.id}`,
        date: day(rel.published_at),
        tag: 'shipped',
        tagged: true,
        source: 'github',
        title: name,
        url: rel.html_url,
        input: `Repository: ${name}\nRelease ${rel.tag_name}: ${rel.name || ''}\n${clean(rel.body || '').slice(0, 1500)}`,
        fallback: `Released ${rel.tag_name}${rel.name && rel.name !== rel.tag_name ? `: ${clean(rel.name)}` : ''}.`,
      });
    }
  }
  return out;
}

const NOW_SCHEMA = {
  type: 'object',
  properties: {
    items: {
      type: 'array',
      items: {
        type: 'object',
        properties: {
          id: { type: 'string' },
          tag: { type: 'string', enum: Object.keys(CONFIG.tags) },
          text: { type: 'string' },
        },
        required: ['id', 'tag', 'text'],
        additionalProperties: false,
      },
    },
  },
  required: ['items'],
  additionalProperties: false,
};

async function buildNow(repos, titles) {
  const prev = await readJSON(path.join(DATA, 'now.json'), { items: [] });
  const cache = new Map((prev.items || []).map((i) => [i.id, i]));
  const raw = [...(await noteEntries()), ...(await issueEntries()), ...(await activityEntries(repos, titles))];

  const ready = [];
  const todo = [];
  for (const e of raw) {
    const hash = sha(SCHEMA_VERSION + e.input + (e.tag || '') + (e.fallback || ''));
    const old = cache.get(e.id);
    if (old && old.hash === hash && (old.by === 'model' || !llmOn())) ready.push({ ...old });
    else todo.push({ ...e, hash });
  }

  if (todo.length && llmOn()) {
    const user =
      'Rewrite each entry below as one line for the "Now" feed on the portfolio: first person, past or present tense, ' +
      'at most 28 words, one sentence. Entries from GitHub describe a week of commits to one repository: say what changed ' +
      'in plain words, and do not mention the repository name anywhere in the line (it is shown next to it). If an entry has a given ' +
      'tag, return that tag; otherwise choose the best tag: building (work in progress on a project), shipped (released or ' +
      'finished), academic (grades, CGPA, courses, exams, admissions), paper (a publication, acceptance or submission), ' +
      'award, work (jobs, internships, offers), talk, reading, community (teaching, mentoring, volunteering), cert (a certification ' +
      'or course certificate earned), note (anything else).\n\n' +
      JSON.stringify(todo.map((e) => ({ id: e.id, given_tag: e.tagged ? e.tag || null : null, source: e.source, text: e.input }))) ;
    const res = await ask(VOICE, user, NOW_SCHEMA);
    const byId = new Map((res?.items || []).map((i) => [i.id, i]));
    for (const e of todo) {
      const m = byId.get(e.id);
      if (m && m.text && grounded(m.text, e.input)) {
        e.text = noGuess(clean(m.text)) || e.fallback || clean(m.text);
        e.tag = e.tag || (CONFIG.tags[m.tag] ? m.tag : 'note');
        e.by = 'model';
        e.via = lastVia;
      }
    }
  }
  for (const e of todo) {
    if (!e.text) { e.text = e.fallback || e.input.split('\n')[0]; e.by = 'source'; }
    if (!e.tag) e.tag = 'note';
    ready.push(e);
  }

  const items = ready
    .map(({ input, fallback, tagged, ...rest }) => rest)
    .sort((a, b) => (a.date < b.date ? 1 : a.date > b.date ? -1 : a.id < b.id ? -1 : 1))
    .slice(0, CONFIG.nowLimit);
  return { tags: CONFIG.tags, items };
}

/* ---------------- projects ---------------- */

const KNOWN_SCHEMA = {
  type: 'object',
  properties: { summary: { type: 'string' }, recent: { type: 'string' } },
  required: ['summary', 'recent'],
  additionalProperties: false,
};
const NEW_SCHEMA = {
  type: 'object',
  properties: {
    title: { type: 'string' },
    kind: { type: 'string' },
    description: { type: 'string' },
    category: { type: 'string', enum: Object.keys(CONFIG.categories) },
    lens: { type: 'string', enum: ['sys', 'ml', 'sys ml'] },
    status: { type: 'string', enum: ['building', 'shipped'] },
    stack: { type: 'array', items: { type: 'string' } },
    highlights: {
      type: 'array',
      items: {
        type: 'object',
        properties: { label: { type: 'string' }, value: { type: 'string' } },
        required: ['label', 'value'],
        additionalProperties: false,
      },
    },
    summary: { type: 'string' },
    recent: { type: 'string' },
  },
  required: ['title', 'kind', 'description', 'category', 'lens', 'status', 'stack', 'highlights', 'summary', 'recent'],
  additionalProperties: false,
};

async function buildProjects(repos) {
  const prev = await readJSON(path.join(DATA, 'projects.json'), { items: [] });
  const cache = new Map((prev.items || []).map((i) => [i.repo.toLowerCase(), i]));
  const knownByRepo = new Map(Object.entries(CONFIG.known).map(([panel, repo]) => [repo.toLowerCase(), panel]));
  const wanted = repos.filter((r) => knownByRepo.has(r.name.toLowerCase()) || (r.topics || []).includes(CONFIG.portfolioTopic));
  const items = [];

  for (const r of wanted) {
    const panel = knownByRepo.get(r.name.toLowerCase()) || null;
    const [readme, langs, commits] = await Promise.all([
      gh(`repos/${OWNER}/${r.name}/readme`, { raw: true }),
      gh(`repos/${OWNER}/${r.name}/languages`),
      commitsSince(r.name, 30),
    ]);
    const total = Object.values(langs || {}).reduce((a, b) => a + b, 0) || 1;
    const languages = Object.entries(langs || {})
      .sort((a, b) => b[1] - a[1])
      .slice(0, 4)
      .map(([name, bytes]) => ({ name, pct: Math.round((bytes / total) * 100) }))
      .filter((l) => l.pct > 0);
    const topicCat = (r.topics || []).map((t) => t.replace(/^portfolio-/, '')).find((t) => CONFIG.categories[t]);
    const text = readmeText(readme);
    const cap = inputCap();
    const readmePart = text.length > cap ? `README (first ${cap} characters):\n${text.slice(0, cap)}` : `README:\n${text}`;
    const source = `${readmePart}\n\nCommits in the last 30 days:\n` + commits.slice(0, 60).map((c) => '- ' + c.subject).join('\n');
    const hash = sha(SCHEMA_VERSION + (panel ? 'k' : 'n') + text + commits.map((c) => c.sha).join() + (r.description || ''));

    const base = {
      repo: r.name,
      panel,
      url: r.html_url,
      homepage: r.homepage || null,
      pushedAt: r.pushed_at,
      commits30: commits.length,
      lastCommit: commits[0] ? { subject: commits[0].subject, date: commits[0].date } : null,
      languages,
      hash,
    };
    const old = cache.get(r.name.toLowerCase());
    if (old && old.hash === hash && (old.by === 'model' || !llmOn())) { items.push({ ...old, ...base }); continue; }

    const fb = {
      summary: firstParagraph(readme) || clean(r.description) || '',
      recent: commits.length
        ? `${commits.length} commit${commits.length === 1 ? '' : 's'} in the last 30 days; the latest: “${commits[0].subject.replace(/\.$/, '')}”.`
        : '',
    };
    let item = { ...base, ...fb, by: 'source' };
    if (!panel) {
      Object.assign(item, {
        title: r.name,
        kind: clean(r.description) || 'New on GitHub',
        description: fb.summary || clean(r.description),
        category: topicCat || 'new',
        lens: 'sys ml',
        status: 'building',
        stack: languages.map((l) => l.name),
        highlights: [],
      });
    }

    if (llmOn() && text) {
      const instructions = panel
        ? 'From the README and commit list below, write two fields. summary: two or three sentences, at most 55 words, on where the project stands now, using only what the README and commits state: what is built and what is being worked on. Mention what comes next only if the README or commits say it. Do not begin with the project name and do not restate what the project is; the page already describes it. Do not quote measured results or benchmark numbers; the page lists them next to this. recent: one sentence, at most 35 words, on what the commits of the last 30 days changed; an empty string if there are none. Write in the third person about the project, not about the author.'
        : 'This repository is being added to the portfolio as a new project. From the README and commit list below, fill every field. title: the project name as the README writes it. kind: what it is in at most six words, no ending period. description: two or three sentences, at most 70 words. category: the closest of ' +
          Object.entries(CONFIG.categories).map(([k, v]) => `${k} (${v})`).join(', ') +
          '. lens: sys for software engineering, ml for AI, ML and data, or "sys ml" for both. status: shipped if the README presents it as finished, else building. stack: up to six languages, frameworks or tools the README names. highlights: up to four measured results, each a short label and a value copied exactly from the README; an empty list if the README reports none. summary: two or three sentences on what state it is in now. recent: one sentence on what the commits of the last 30 days changed, or an empty string.';
      const res = await ask(VOICE, `${instructions}\n\nRepository: ${r.name}\nDescription: ${r.description || ''}\n\n${source}`, panel ? KNOWN_SCHEMA : NEW_SCHEMA);
      if (res) {
        const fields = panel ? ['summary', 'recent'] : ['title', 'kind', 'description', 'summary', 'recent'];
        const ok = fields.every((f) => grounded(res[f], source + (r.description || '')));
        const hl = (res.highlights || []).filter((h) => grounded(h.label + ' ' + h.value, source) && nums(h.value).length);
        if (ok) {
          for (const f of fields) item[f] = noGuess(clean(res[f]));
          if (!panel) {
            item.category = topicCat || (CONFIG.categories[res.category] ? res.category : 'new');
            item.lens = ['sys', 'ml', 'sys ml'].includes(res.lens) ? res.lens : 'sys ml';
            item.status = res.status === 'shipped' ? 'shipped' : 'building';
            item.stack = (res.stack || []).map(clean).filter(Boolean).slice(0, 6);
            item.highlights = hl.slice(0, 4).map((h) => ({ label: clean(h.label), value: clean(h.value) }));
          }
          item.by = 'model';
          item.via = lastVia;
        } else {
          warn(`${r.name}: the model's summary had a number not in the README; using the README's own words`);
        }
      }
    }
    items.push(item);
  }
  items.sort((a, b) => (a.pushedAt < b.pushedAt ? 1 : -1));
  return { categories: CONFIG.categories, items };
}

/* ---------------- certifications ---------------- */

// Newest year first; within a year, the most recently posted first.
async function buildCerts() {
  const items = [];
  for (const x of await ownIssues()) {
    const c = certOf(x);
    if (c) items.push({ id: 'issue:' + x.is.number, date: day(x.is.created_at), ...c });
  }
  items.sort((a, b) => (b.year || 0) - (a.year || 0) || (a.date < b.date ? 1 : a.date > b.date ? -1 : 0));
  return { items };
}

/* ---------------- competitive programming ---------------- */

const PLATFORMS = { lc: 'LeetCode', cf: 'Codeforces', cc: 'CodeChef', ac: 'AtCoder', gfg: 'GeeksforGeeks', hr: 'HackerRank', spoj: 'SPOJ' };

async function buildCP() {
  const res = await fetch(`https://api.codeyes.in/v1/profiles/${encodeURIComponent(CONFIG.codeyesUser)}`, {
    headers: { Accept: 'application/json', 'User-Agent': 'portfolio-sync' },
  });
  if (!res.ok) throw new Error(`codeyes ${res.status}`);
  const j = await res.json();
  const plats = j?.stats?.platforms || {};
  const sum = j?.stats?.summary || {};
  let synced = '';
  const platforms = [];
  for (const [id, name] of Object.entries(PLATFORMS)) {
    const p = plats[id];
    if (!p) continue;
    if (p.syncedAt && p.syncedAt > synced) synced = p.syncedAt;
    const d = p.data;
    if (p.status !== 'ok' || !d) continue;
    const solved = d.solved?.total ?? 0;
    const rating = d.rating ? { current: d.rating.current ?? null, max: d.rating.max ?? null, title: d.rating.title || null, contests: d.rating.contests ?? 0 } : null;
    if (!solved && !rating?.contests) continue; // nothing to show yet
    platforms.push({
      id, name, handle: d.handle, url: d.url, solved,
      difficulty: d.solved && 'easy' in d.solved ? { easy: d.solved.easy || 0, medium: d.solved.medium || 0, hard: d.solved.hard || 0 } : null,
      rating,
      history: (d.history || []).map((h) => ({ t: h.t, rating: h.rating, name: h.name, rank: h.rank || null })),
    });
  }
  const cutoff = Date.now() - 26 * 7 * 864e5;
  const calendar = Object.fromEntries(Object.entries(sum.calendar || {}).filter(([k]) => Date.parse(k) >= cutoff).sort());
  return {
    profileUrl: `https://codeyes.in/u/${CONFIG.codeyesUser}`,
    syncedAt: synced || null,
    totalSolved: sum.totalSolved ?? platforms.reduce((a, p) => a + p.solved, 0),
    contests: sum.contests ?? 0,
    activeDays: sum.activeDays ?? 0,
    currentStreak: sum.currentStreak ?? 0,
    maxStreak: sum.maxStreak ?? 0,
    difficulty: sum.difficulty || null,
    platforms,
    calendar,
  };
}

/* ---------------- run ---------------- */

async function main() {
  log(llmOn() ? `summarising with ${providers.map((p) => p.label).join(', then ')}` : 'no model configured: using text as written');
  let failed = false;
  const step = async (name, fn) => { try { await fn(); } catch (e) { failed = true; console.error(`[sync] ${name} failed:`, e.message); } };

  let repos = [];
  await step('repos', async () => { repos = await listRepos(); });
  const titles = { ...CONFIG.displayNames };
  await step('projects', async () => {
    const p = await buildProjects(repos);
    for (const i of p.items) if (i.title) titles[i.repo.toLowerCase()] = i.title;
    await writeIfChanged('projects.json', p);
  });
  await step('now', async () => writeIfChanged('now.json', await buildNow(repos, titles)));
  await step('certs', async () => writeIfChanged('certs.json', await buildCerts()));
  await step('cp', async () => writeIfChanged('cp.json', await buildCP()));
  if (failed) process.exitCode = 1;
}

main();
