// Checks the project search in index.html against phrases a visitor might type.
// Run: node scripts/search/test.mjs
import fs from 'node:fs';

const page = fs.readFileSync(new URL('../../index.html', import.meta.url), 'utf8');
const code = page.slice(page.indexOf('const CAST=(function(){'), page.indexOf('return{index,search,ROLES};\n})();') + 'return{index,search,ROLES};\n})();'.length);
const CAST = new Function(code + ';return CAST')();

const text = (html) => html.replace(/<[^>]*>/g, ' ').replace(/&amp;/g, '&').replace(/&#39;|&rsquo;/g, '’').replace(/\s+/g, ' ').trim();
const docs = [...page.matchAll(/<article class="proj"([^>]*)>([\s\S]*?)<\/article>/g)].map(([, attrs, body]) => {
  const attr = (name) => (attrs.match(new RegExp(' ' + name + '="([^"]*)"')) || [, ''])[1];
  return {
    id: attr('id'),
    name: attr('data-short') || text(body.match(/<h3>([\s\S]*?)<\/h3>/)[1]),
    kind: attr('data-kind'),
    stack: [...body.match(/class="stack">([\s\S]*?)<\/ul>/)[1].matchAll(/<li>([\s\S]*?)<\/li>/g)].map((m) => text(m[1])),
    text: text(body.slice(body.indexOf('class="project-readme"')))
  };
});
const index = CAST.index(docs);

// [role, phrase, any of these may come first (NONE: say there is no match), all of these must appear]
const CASES = [
  ["sde", "distributed systems", "raftkv", ""],
  ["any", "a system survive a crash", "raftkv compensate formica", "raftkv"],
  ["sde", "payments", "ledgerflow", ""],
  ["ai", "payments", "ledgerflow", ""],
  ["sde", "low latency c++", "orderbook switchyard", "orderbook switchyard"],
  ["sde", "trading", "orderbook", ""],
  ["any", "quant", "orderbook", ""],
  ["ai", "ai safety", "proctor glassbox", "proctor"],
  ["ai", "prompt injection", "proctor", ""],
  ["ai", "agents", "neuroforge proctor formica compensate", "neuroforge formica"],
  ["ai", "multi agent", "formica mutiny", "formica mutiny"],
  ["ai", "rag", "hybridsearch sceneseek", "hybridsearch"],
  ["any", "recommendation system", "onecatalog twin", "onecatalog"],
  ["any", "computer vision", "scene sceneseek mmsegnet", "scene mmsegnet"],
  ["any", "healthcare", "mmsegnet safemind", "mmsegnet safemind"],
  ["ai", "how a model thinks", "glassbox", ""],
  ["ai", "interpretability", "glassbox tracelm", "glassbox tracelm"],
  ["any", "machine unlearning", "tracelm", ""],
  ["ai", "quantization", "faultline tinyinfer", "faultline tinyinfer inferops"],
  ["ai", "gpu", "switchyard servesim faultline glassbox", "switchyard"],
  ["full", "react dashboard", "hireflo ledgerflow inferops", "ledgerflow"],
  ["full", "maps", "vellam", ""],
  ["any", "something that helps people", "vellam scene safemind", "vellam scene safemind"],
  ["any", "social impact", "vellam safemind scene", "vellam scene safemind"],
  ["any", "netflix", "sceneseek onecatalog", "sceneseek onecatalog"],
  ["any", "movies", "sceneseek onecatalog", "sceneseek onecatalog"],
  ["sde", "testing", "fuzznum mutiny dejabug", "fuzznum mutiny"],
  ["sde", "debugging", "dejabug faultline", "dejabug"],
  ["any", "forecasting", "rbf", ""],
  ["any", "time series", "rbf", ""],
  ["any", "go", "raftkv compensate", "raftkv compensate"],
  ["any", "kafka", "sceneseek", ""],
  ["any", "postgres", "compensate ledgerflow vellam dejabug twin inferops onecatalog", ""],
  ["ai", "mlops", "inferops", ""],
  ["ai", "fine tuning", "memshard neuroforge", "memshard neuroforge"],
  ["any", "accessibility", "scene", ""],
  ["any", "paymnts", "ledgerflow", ""],
  ["any", "distribted systms", "raftkv", ""],
  ["any", "interpretabilty", "glassbox tracelm", ""],
  ["any", "kubernetes", "NONE", ""],
  ["any", "blockchain", "NONE", ""],
  ["any", "game development", "NONE", ""],
  ["any", "cooking recipes", "NONE", ""],
  ["any", "quantum computing", "NONE", ""],
  ["any", "root cause analysis", "formica", ""],
  ["any", "api gateway", "pulsegate", ""],
  ["any", "rate limiting", "pulsegate", ""],
  ["any", "vellam", "vellam", ""],
  ["any", "search engine", "hybridsearch sceneseek", "hybridsearch sceneseek"],
  ["any", "causal inference", "axiomshift", ""],
  ["any", "undo", "compensate", ""],
  ["full", "login and authentication", "twin", ""],
  ["any", "llm serving", "servesim inferops switchyard", "servesim inferops switchyard"],
  ["sde", "database", "raftkv ledgerflow", "raftkv ledgerflow"],
  ["any", "floating point", "fuzznum", ""],
  ["any", "mobile app", "scene", "scene"],
  ["any", "trai", "neuroforge tracelm", ""],
  ["any", "ios swift", "NONE", ""],
  ["any", "scheduling", "hireflo servesim switchyard", "hireflo servesim"],
  ["any", "nlp", "hybridsearch safemind", "safemind"],
  ["any", "speech recognition", "sceneseek scene", "sceneseek"],
  ["sde", "system design", "raftkv", ""],
  ["any", "microservices", "pulsegate formica", "pulsegate"],
  ["any", "data science", "onecatalog rbf axiomshift", "onecatalog rbf"],
  ["any", "hello", "NONE", ""],
  ["sde", "concurrency", "raftkv ledgerflow orderbook", ""],
  ["ai", "stop an agent doing something dangerous", "proctor compensate", "proctor"],
  ["any", "videos", "sceneseek", "sceneseek"],
  ["full", "something with maps and emergencies", "vellam", ""],
  ["sde", "high frequency trading", "orderbook", ""],
  ["ai", "transformers", "glassbox faultline tracelm", ""],
  ["any", "medical images", "mmsegnet", ""],
  ["any", "stock market", "orderbook", ""],
  ["any", "energy", "rbf", ""],
  ["ai", "make models faster", "tinyinfer faultline switchyard servesim", ""],
  ["any", "netflix recommendations", "onecatalog", "onecatalog"],
  ["any", "robotics", "NONE", ""],
  ["any", "web3", "NONE", ""],
  ["any", "machine learning", "onecatalog rbf", ""],
  ["ai", "deep learning", "tracelm faultline glassbox neuroforge", ""],
  ["full", "web app", "dejabug hireflo twin", ""],
  ["any", "webhooks", "ledgerflow", ""],
  ["any", "fault tolerence", "raftkv", ""],
  ["any", "developer tools", "dejabug fuzznum faultline mutiny", ""],
  ["ai", "llm evaluation", "ratchet issuebench inferops", "ratchet"],
  ["any", "chatbot for mental health", "safemind", ""],
  ["any", "replay a bug", "dejabug", ""],
  ["sde", "matlab", "fuzznum", ""],
  ["any", "memory", "memshard tracelm", "memshard tracelm"],
  ["any", "privacy", "tracelm twin", "tracelm twin"],
  ["any", "agriculture", "NONE", ""],
  ["any", "music", "NONE", ""],
  ["any", "incident response", "formica vellam", "formica"],
  ["sde", "ios app", "NONE", ""],
  ["any", "kv cache", "servesim glassbox", ""],
  ["any", "asdfgh", "NONE", ""],
  ["any", "recruiter dashboard", "hireflo", ""],
  ["any", "attention", "tracelm glassbox", ""],
  ["any", "education", "NONE", ""],
  ["any", "tamil", "vellam", ""],
  ["any", "rust", "NONE", ""],
];

let failed = 0;
for (const [role, phrase, first, also] of CASES) {
  const result = CAST.search(index, phrase, role);
  const ids = result.list.map((hit) => hit.id);
  const ok = first === 'NONE' ? result.none : first.split(' ').includes(ids[0]) && also.split(' ').filter(Boolean).every((id) => ids.includes(id));
  if (ok) continue;
  failed++;
  console.log(`FAIL  ${role} | ${phrase} -> ${result.none ? 'NONE' : ids.join(' ')}`);
}
console.log(`${CASES.length - failed} of ${CASES.length} phrases passed across ${docs.length} projects`);
process.exit(failed ? 1 : 0);
