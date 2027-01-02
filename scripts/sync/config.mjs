// What the sync job reads and how it labels things. Edit this file, not sync.mjs.
export const CONFIG = {
  owner: 'eashaanmano',
  siteRepo: 'eashaanmano.github.io',
  codeyesUser: 'martymcfly',

  // A repo with this topic is added to the Projects explorer automatically.
  portfolioTopic: 'portfolio',

  // The hand-written entries already cover the project history through this review.
  projectCopyThrough: '2026-12-19T14:56:00Z',

  // Projects already written by hand on the page: panel id on the page -> repo name.
  // The sync can append one feature to the list while preserving the hand-written copy.
  known: {
    raftkv: 'raftkv',
    ledgerflow: 'ledgerflow',
    orderbook: 'orderbook',
    tinyinfer: 'TinyInfer',
    proctor: 'proctor',
    hireflo: 'HireFlo',
    servesim: 'ServeSim',
    mutiny: 'Mutiny',
    ratchet: 'ratchet',
    glassbox: 'glassbox',
    memshard: 'memshard',
    issuebench: 'issuebench',
    axiomshift: 'axiomshift',
    compensate: 'Compensate',
    vellam: 'Vellam',
    dejabug: 'DejaBug',
    twin: 'twin',
    switchyard: 'switchyard',
    faultline: 'Faultline',
    fuzznum: 'Fuzznum',
    inferops: 'InferOps',
    formica: 'Formica',
    sceneseek: 'SceneSeek',
    tracelm: 'TraceLM',
    neuroforge: 'NeuroForge',
    onecatalog: 'OneCatelog',
  },

  // How repo names are written on the page (lowercase repo name -> display name).
  displayNames: {
    raftkv: 'RaftKV', ledgerflow: 'LedgerFlow', orderbook: 'OrderBook',
    tinyinfer: 'TinyInfer', proctor: 'Proctor', hireflo: 'HireFlo',
    servesim: 'ServeSim', mutiny: 'Mutiny',
    ratchet: 'Ratchet', glassbox: 'Glassbox', memshard: 'MemShard',
    issuebench: 'IssueBench', axiomshift: 'AXIOMSHIFT',
    compensate: 'Compensate',
    vellam: 'Vellam',
    dejabug: 'DejaBug',
    twin: 'Twin',
    switchyard: 'Switchyard',
    faultline: 'Faultline',
    fuzznum: 'FuzzNum',
    inferops: 'InferOps',
    formica: 'Formica',
    sceneseek: 'SceneSeek',
    tracelm: 'TraceLM',
    neuroforge: 'NeuroForge',
    onecatelog: 'OneCatalog',
  },

  // Pushes to these repos never become Now entries.
  quietRepos: ['eashaanmano.github.io', 'eashaanmano'],

  // Explorer categories. A repo can pin one with the topic portfolio-<id>.
  categories: {
    systems: 'Backend and distributed systems',
    perf: 'Performance engineering',
    llm: 'LLM infrastructure and agents',
    ml: 'Applied ML and research',
  },

  // Now feed tags: id -> label shown on the page.
  tags: {
    building: 'Building',
    shipped: 'Shipped',
    academic: 'Academic',
    paper: 'Publication',
    award: 'Award',
    work: 'Work',
    talk: 'Talk',
    reading: 'Reading',
    community: 'Community',
    cert: 'Certification', // also adds the certificate to the Certifications list (data/certs.json)
    note: 'Note',
  },
  // Other words you might type after # and the tag they mean.
  tagAliases: {
    now: null, // "#now" means: let the model pick the tag
    build: 'building', project: 'building', wip: 'building',
    ship: 'shipped', release: 'shipped', launch: 'shipped',
    academics: 'academic', grades: 'academic', cgpa: 'academic', gpa: 'academic', exam: 'academic', course: 'academic',
    publication: 'paper', pub: 'paper', research: 'paper', journal: 'paper', conference: 'paper',
    win: 'award', prize: 'award', hackathon: 'award',
    job: 'work', internship: 'work', intern: 'work', offer: 'work',
    speaking: 'talk', workshop: 'talk',
    book: 'reading', read: 'reading',
    volunteer: 'community', mentoring: 'community', teaching: 'community',
    certificate: 'cert', certification: 'cert', certified: 'cert', certs: 'cert',
  },

  activityDays: 45, // how far back pushes count for the Now feed
  nowLimit: 24, // most entries kept in data/now.json
  timeZone: 'Asia/Kolkata',
  model: 'claude-opus-5-5', // Claude model, used only with ANTHROPIC_API_KEY; override with the SYNC_MODEL variable
};
