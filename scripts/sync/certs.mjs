// Reads a certification out of an issue.
//
// Two ways to write one:
//   the "Add a certification" form (.github/ISSUE_TEMPLATE/cert.yml), whose answers GitHub
//   writes into the issue body under "### <field label>" headings; or
//   a plain issue titled like "#cert Deep Learning Specialization – DeepLearning.AI – 2026".
// A file dragged into the issue (a PDF or an image) is uploaded by GitHub and linked from the body.

const NONE = '_No response_';
const URL_RE = /https:\/\/[^\s)<>\]"']+/;

const clean = (s) => String(s || '').replace(/\s+/g, ' ').trim();
const firstUrl = (s) => {
  const m = String(s || '').match(URL_RE);
  return m && m[0].length <= 500 ? m[0].replace(/[.,;]+$/, '') : null;
};

// "### Label\n\nvalue" sections, keyed by lowercased label. Empty answers come back as ''.
export function formSections(body) {
  const out = {};
  const parts = String(body || '').replace(/\r\n/g, '\n').split(/^###[ \t]+(.+)$/m);
  for (let i = 1; i < parts.length; i += 2) {
    const v = (parts[i + 1] || '').trim();
    out[clean(parts[i]).toLowerCase()] = v === NONE ? '' : v;
  }
  return out;
}

function pick(sections, re) {
  const key = Object.keys(sections).find((k) => re.test(k));
  return key ? sections[key] : '';
}

const yearIn = (s) => {
  const m = String(s || '').match(/\b(19|20)\d{2}\b/g);
  return m ? Number(m[m.length - 1]) : null;
};

// "Name – Issuer – 2026", "Name | Issuer | 2026" or "Name, Issuer, 2026".
function fromTitle(text) {
  let rest = clean(text);
  const year = yearIn(rest.match(/\b(19|20)\d{2}\b\W*$/)?.[0]);
  if (year) rest = clean(rest.replace(/[\s,–—|-]*\(?\b(19|20)\d{2}\)?\W*$/, ''));
  let parts = rest.split(/\s+[–—|-]\s+/).map(clean).filter(Boolean);
  if (parts.length < 2 && rest.includes(',')) {
    const i = rest.lastIndexOf(',');
    parts = [rest.slice(0, i), rest.slice(i + 1)].map(clean).filter(Boolean);
  }
  return { name: parts[0] || '', issuer: parts.slice(1).join(', '), year };
}

// Returns { name, issuer, year, url, file } or null when there is no certificate name.
// `title` is the issue title with its #tags already taken out; `created` is YYYY-MM-DD.
export function parseCert(title, body, created) {
  const s = formSections(body);
  let name, issuer, year, url, file;
  if (Object.keys(s).length) {
    name = clean(pick(s, /^(certificat\w* |course )?name$|^certificat(e|ion)$/));
    issuer = clean(pick(s, /issued|issuer|provider|platform/));
    year = yearIn(pick(s, /year|date|when/));
    url = firstUrl(pick(s, /credential|verif|link|url/));
    file = firstUrl(pick(s, /file|upload|attach|pdf|image/));
    if (!name) {
      // the name was typed into the title instead of the form
      const t = fromTitle(title);
      name = t.name;
      issuer = issuer || t.issuer;
      year = year || t.year;
    }
  } else {
    ({ name, issuer, year } = fromTitle(title));
    url = firstUrl(body);
  }
  name = clean(name).slice(0, 140);
  if (!name) return null;
  return {
    name,
    issuer: clean(issuer).slice(0, 140),
    year: year || Number(String(created).slice(0, 4)) || null,
    url: url || null,
    file: file || null,
  };
}
