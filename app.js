/* =====================================================================
 * Unprompted — speaking practice
 * Standalone single-page app modeled on https://www.unprompted.cool/
 * ===================================================================== */

/* ------------------------- 数据 ------------------------- */

const PRACTICE_MODES = [
  { id: "off-the-cuff", label: "Off the cuff", emoji: "🧠", blurb: "Little to no prep. Train quick thinking on your feet." },
  { id: "deep-research", label: "Deep research", emoji: "🔍", blurb: "Draw a topic, research it against a timer, then start speaking when ready." },
];

/* Share style: opinion and experience first, instead of definition first. */
const SHARE_STAGES = ["My take", "My story", "The lesson"];
const SHARE_GUIDES = [
  "Say where you stand in one line. Skip the definition.",
  "Share a moment you lived, saw, or felt.",
  "What would you tell someone going through it?",
];

const MODES = [
  {
    id: "general",
    label: "General",
    emoji: "✦",
    topics: ["Nostalgia", "Comfort zones", "Muscle memory", "The commute", "Spam calls", "Voicemail", "Doorbells", "Hand-me-downs", "Bookshelves", "The junk drawer", "Information overload", "Mirrors", "Waiting rooms", "Autocorrect", "Group chats", "Leftovers", "Traffic lights", "First principles", "The second curve", "Compounding", "Growth mindset", "Minimalism", "Digital nomads", "Flow", "Loneliness", "Close relationships", "Family reunions", "City walks", "Old photos", "Time capsules"],
  },
  {
    id: "deep-research",
    label: "Deep research",
    emoji: "🔎",
    topics: ["The Ben Franklin effect", "The illusion of transparency", "Affective forecasting (impact bias)", "The focusing illusion", "The end-of-history illusion", "Ironic process theory", "Affect labeling", "Schelling points", "Tit for tat (and why nice strategies win)", "War of attrition", "Costly signaling", "The volunteer's dilemma", "The stag hunt", "The ostrich effect", "The house money effect", "The compromise effect", "The denomination effect", "The prosecutor's fallacy", "Simpson's paradox", "Berkson's paradox", "The law of small numbers", "The false positive paradox", "The Lindy effect", "The availability heuristic", "The representativeness heuristic", "Anchoring", "Groupthink", "The curse of knowledge", "Impostor syndrome", "Decision fatigue", "Parkinson's law of triviality", "Goodhart's law", "Campbell's law", "Self-fulfilling prophecies", "The Lucifer effect", "The Stanford prison experiment", "The Milgram experiment", "The sunk cost fallacy", "The endowment effect"],
  },
  {
    id: "real-talk",
    label: "Real talk",
    emoji: "🫶",
    // Relatable, opinion-first topics. Always uses the share scaffold.
    stages: SHARE_STAGES,
    guides: SHARE_GUIDES,
    topics: ["Situationships", "Is it ever okay to ghost someone?", "Getting the ick", "Red flags you ignored", "Love bombing", "Breadcrumbing", "Being betrayed by someone close", "Living with a narcissist", "Are we all a little narcissistic?", "Patriarchy in everyday life", "Emotional intelligence", "Overthinking at 2 a.m.", "People pleasing", "Setting boundaries with family", "Trauma dumping", "Therapy speak", "Gaslighting", "Closure you never got", "Friendships that quietly faded", "Being the friend who always texts first", "Attachment styles", "Love languages", "Jealousy", "Forgiveness", "Rejection", "Self-sabotage", "Healing your inner child", "Main character energy", "Delulu is the solulu", "Parasocial relationships", "Doomscrolling", "Being chronically online", "Comparing your life to Instagram", "Validation from likes", "Filters and body image", "FOMO vs. JOMO", "The loneliness epidemic", "Is social media making us lonelier?", "Quarter-life crisis", "Burnout before 25", "Quiet quitting", "Hustle culture vs. the soft life", "Romanticizing your life", "Cancel culture", "Imposter syndrome", "The fear of being perceived", "Living up to your parents' dreams", "Can men and women be just friends?", "Would you rather be liked or respected?", "Dating apps", "Being single by choice", "Toxic positivity", "Bed rotting", "The Sunday scaries", "Mental health days", "Brain rot", "Aura points", "Rizz", "Nepo babies", "Gatekeeping"],
  },
  {
    id: "personal-finance",
    label: "Personal finance",
    emoji: "💰",
    topics: ["Emergency fund", "Compound interest", "Lifestyle creep", "Sunk cost", "Opportunity cost", "Net worth", "Cash flow", "High-interest debt", "Saving for a rainy day", "Diversification", "Dollar-cost averaging", "Liquidity", "Burn rate", "Safety net", "Credit score", "Time value of money", "Risk tolerance", "Idle cash", "The subscription trap", "Financial runway", "Delayed gratification", "Budgeting", "Tracking expenses", "Passive income", "Asset allocation", "Insurance", "Tax optimization", "The debt snowball", "Financial freedom", "The FIRE movement", "Interest rates", "Currency risk", "Inflation"],
  },
  {
    id: "entrepreneurship",
    label: "Entrepreneurship",
    emoji: "🚀",
    topics: ["Skin in the game", "Your first customer", "Cash is oxygen", "Founder mode", "Learning to say no", "Distribution", "Unit economics", "Moats", "Bootstrapping", "Product-market fit", "Reputation capital", "Sweat equity", "Hustle vs. leverage", "Solo founders", "Building in public", "Fail fast", "Customer obsession", "The pivot", "Trust as currency", "The overnight success myth", "The side-hustle ceiling", "Ship it imperfect", "Minimum viable experiments", "The lean startup", "Customer development", "The founder's dilemma", "Funding rounds", "Valuation", "Dilution", "The board", "Exit strategy", "Acquisitions"],
  },
  {
    id: "startups",
    label: "Startups",
    emoji: "🌱",
    topics: ["Minimum viable product", "Runway", "Seed round", "Growth hacking", "Churn", "Network effects", "Burn rate", "Traction", "Pivoting", "Founder-market fit", "Beachhead market", "Viral loops", "Demo day", "Product debt", "Early adopters", "Premature scaling", "Acqui-hires", "Moonshots", "Zero to one", "North star metric", "Retention", "Activation", "Referral coefficient", "Total addressable market (TAM)", "Serviceable market (SAM)", "Obtainable market (SOM)", "Picking a market", "The cold start problem", "The growth flywheel"],
  },
  {
    id: "tech-ai",
    label: "Tech / AI",
    emoji: "🤖",
    topics: ["Black boxes", "Training data", "Prompt engineering", "Hallucinations", "Model drift", "Latency", "API calls", "Open source", "Fine-tuning", "Context windows", "Automation bias", "Data moats", "Edge cases", "Technical debt", "Single point of failure", "Cloud vs. local", "Inference cost", "Synthetic data", "Feedback loops", "Zero-shot", "Attention", "Agentic workflows", "Emergent abilities", "Chain of thought", "Retrieval-augmented generation (RAG)", "Multimodality", "The alignment problem", "AI agents", "Vector databases", "Embeddings", "Model compression", "Quantization", "Distillation", "Edge computing", "Federated learning", "Interpretability"],
  },
  {
    id: "fitness",
    label: "Fitness",
    emoji: "💪",
    topics: ["Progressive overload", "Rest days", "Muscle memory", "Form over ego", "Plateaus", "Warming up", "Consistency over intensity", "Deload weeks", "Range of motion", "Recovery debt", "Personal records", "Body composition", "Aerobic base", "Mobility", "Soreness as a signal", "Just showing up", "Bracing", "Mind-muscle connection", "Volume vs. intensity", "Habit stacking", "Gym anxiety", "Maintenance phases", "Functional strength", "Sleep is training", "Training partners", "Newbie gains", "The lifelong athlete", "VO2 max", "Heart rate zones", "Explosive power", "Endurance", "Core strength", "Squat depth", "The deadlift", "The bench press", "Pull-ups", "Posture", "Supercompensation"],
  },
  {
    id: "nutrition",
    label: "Nutrition",
    emoji: "🥗",
    topics: ["Empty calories", "Protein", "Hydration", "Meal prep", "Cravings vs. hunger", "Micronutrients", "Fiber", "Blood sugar spikes", "Mindful eating", "Whole foods", "Gut health", "Cheat meals", "Emotional eating", "A sustainable deficit", "Breakfast habits", "Late-night snacking", "Ultra-processed food", "Eating enough", "Color on your plate", "Social eating", "Meal timing", "Supplements", "Home cooking", "Energy availability", "Macronutrients", "Glycemic index", "Insulin resistance", "The keto diet", "Intermittent fasting", "The Mediterranean diet", "Plant protein", "Whey protein", "Probiotics", "Antioxidants", "Chronic inflammation"],
  },
  {
    id: "productivity",
    label: "Productivity",
    emoji: "⚡",
    topics: ["Deep work", "Context switching", "Inbox zero", "Timeboxing", "Parkinson's law", "The two-minute rule", "Batching", "Energy management", "Done is better than perfect", "Open loops", "Focus mode", "The meeting tax", "Single-tasking", "Morning pages", "Shutdown rituals", "A second brain", "Procrastination", "Reducing friction", "Attention residue", "Protected time", "Output over hours", "A distraction diet", "The Pomodoro technique", "The Eisenhower matrix", "Getting Things Done", "Habit formation", "Goal setting", "Flow states", "Time logs", "Peak energy hours", "Bimodal scheduling", "Deep rest", "Digital minimalism"],
  },
  {
    id: "history",
    label: "History",
    emoji: "📜",
    topics: ["The fall of the Berlin Wall", "The Moon landing", "The printing press", "The Magna Carta", "The storming of the Bastille", "The first modern Olympics", "The discovery of penicillin", "The Wright brothers' first flight", "The fall of Constantinople", "The Boston Tea Party", "The March on Washington", "The opening of the Silk Road", "Chernobyl", "Building the Great Wall", "The Treaty of Versailles", "The first photograph", "The opening of the Suez Canal", "Britain abolishes slavery", "The launch of Sputnik", "The Florentine Renaissance", "The 1929 stock market crash", "Nelson Mandela's release", "Building the pyramids", "The first women's suffrage victory", "Hiroshima", "Zheng He's voyages", "The fall of Rome", "The invention of the internet", "The Crusades", "The Black Death", "The Industrial Revolution", "The French Revolution", "The American Revolution", "The Cold War", "The Age of Exploration", "The steam engine", "The telegraph", "Marco Polo's travels"],
  },
  {
    id: "literature",
    label: "Literature",
    emoji: "📚",
    topics: ["1984", "Moby-Dick", "Pride and Prejudice", "One Hundred Years of Solitude", "The Great Gatsby", "Crime and Punishment", "To Kill a Mockingbird", "Brave New World", "The Odyssey", "Frankenstein", "Don Quixote", "Beloved", "The Catcher in the Rye", "War and Peace", "Slaughterhouse-Five", "Ernest Hemingway", "Franz Kafka", "Fyodor Dostoevsky", "Edgar Allan Poe", "James Joyce", "Emily Dickinson", "Mark Twain", "Hamlet", "Macbeth", "King Lear", "Faust", "The Divine Comedy", "Ulysses", "In Search of Lost Time", "The Stranger", "The Metamorphosis", "One Thousand and One Nights", "Aesop's Fables", "The Homeric epics", "Dream of the Red Chamber", "Journey to the West", "Romance of the Three Kingdoms", "Water Margin", "Lu Xun", "Lao She"],
  },
  {
    id: "psychology",
    label: "Psychology",
    emoji: "🧠",
    topics: ["Cognitive dissonance", "Learned helplessness", "The Dunning-Kruger effect", "The Barnum effect", "The halo effect", "The primacy effect", "The recency effect", "Conformity", "The bystander effect", "Anchoring", "Framing", "Loss aversion", "Confirmation bias", "Survivorship bias", "The endowment effect", "Mental accounting", "The Zeigarnik effect", "Delay discounting", "The fundamental attribution error", "Self-serving bias", "The false consensus effect", "Projection", "The Pygmalion effect", "The Hawthorne effect", "Self-fulfilling prophecies", "The Lucifer effect", "Group polarization", "Diffusion of responsibility", "Learned optimism", "Growth mindset"],
  },
  {
    id: "economics",
    label: "Economics",
    emoji: "📈",
    topics: ["Marginal utility", "Supply and demand", "Price elasticity", "Comparative advantage", "Inflation", "Deflation", "Stagflation", "Monetary policy", "Fiscal policy", "Quantitative easing", "Negative interest rates", "Crowding out", "The free-rider problem", "The tragedy of the commons", "Pareto efficiency", "Zero-sum games", "Positive-sum games", "Adverse selection", "Moral hazard", "The market for lemons", "Price discrimination", "Natural monopolies", "Externalities", "Opportunity cost", "The sunk cost fallacy", "The invisible hand", "Keynesianism", "Monetarism", "The Austrian school", "Behavioral economics"],
  },
  {
    id: "marketing",
    label: "Marketing",
    emoji: "📣",
    topics: ["Brand equity", "Positioning", "Segmentation", "Target customers", "The 4 Ps", "The marketing funnel", "Conversion rate", "Customer acquisition cost (CAC)", "Customer lifetime value (LTV)", "Viral marketing", "Word of mouth", "Content marketing", "Influencer marketing", "Email marketing", "SEO", "Differentiation", "Pricing strategy", "Psychological pricing", "Freemium", "Subscriptions", "The customer journey", "Net Promoter Score (NPS)", "Repeat purchase rate", "Brand loyalty", "Positioning statements", "Channel strategy", "Promotions", "Pain-point marketing", "Scarcity", "The bandwagon effect"],
  },
  {
    id: "management",
    label: "Management",
    emoji: "🧭",
    topics: ["Management by objectives (MBO)", "OKRs", "KPIs", "Lean management", "Six Sigma", "Agile", "Kanban", "Delegation", "Motivation theory", "Maslow's hierarchy of needs", "Two-factor theory", "Situational leadership", "Change management", "Company culture", "Flat organizations", "Matrix organizations", "Amoeba management", "Blue ocean strategy", "Porter's five forces", "SWOT analysis", "The balanced scorecard", "Decision trees", "The Peter principle", "Span of control", "Empowerment", "Alignment", "Retrospectives", "Deciding under ambiguity", "Crisis management", "Knowledge management"],
  },
  {
    id: "philosophy",
    label: "Philosophy",
    emoji: "🏛️",
    topics: ["Utilitarianism", "Deontology", "Virtue ethics", "Existentialism", "Nihilism", "Cynicism", "Stoicism", "Hedonism", "Free will", "Determinism", "Dualism", "Materialism", "Idealism", "Positivism", "Pragmatism", "Phenomenology", "Epistemology", "Ontology", "Ethical egoism", "The social contract", "The trolley problem", "Brain in a vat", "The ship of Theseus", "The Chinese room", "Moral relativism", "Altruism", "Self-deception", "Meaning", "Eudaimonia", "The myth of Sisyphus"],
  },
  {
    id: "science",
    label: "Science",
    emoji: "🔬",
    topics: ["The scientific method", "Control variables", "Hypothesis testing", "Statistical significance", "Effect size", "Randomized controlled trials", "Double-blind studies", "The placebo effect", "Causal inference", "Correlation is not causation", "The replication crisis", "Preregistration", "Meta-analysis", "Systematic reviews", "Occam's razor", "Entropy", "Chaos theory", "Emergence", "Self-organization", "Tipping points", "The butterfly effect", "Exponential growth", "Log scales", "The normal distribution", "Long tails", "Power laws", "First principles", "Reductionism", "Holism", "Paradigm shifts", "Falsifiability"],
  },
  {
    id: "design",
    label: "Design",
    emoji: "🎨",
    topics: ["Design thinking", "User research", "Empathy maps", "Personas", "Journey maps", "Wireframes", "Prototypes", "High fidelity", "Usability testing", "Information architecture", "Mental models", "Cognitive load", "Hick's law", "Fitts's law", "Gestalt principles", "Visual hierarchy", "White space", "Contrast", "Typography", "Color theory", "Accessibility", "Mobile first", "Responsive design", "Design systems", "Component libraries", "Interaction design", "Emotional design", "Minimalist design", "Dark mode", "Motion design"],
  },
];

const NICHE_MODES = MODES.filter((m) => m.id !== "deep-research");
const SPEECH_STAGES = ["What?", "So what?", "Now what?"];
const SPEECH_GUIDES = [
  "Define or explain it in a sentence or two.",
  "Say why it matters and who it affects.",
  "Give your take, an example, or a next step.",
];

/* Angles: drawn alongside the topic to make any topic personal. */
const ANGLES = [
  "🌶️ Give your hot take",
  "📖 Tell a time this happened to you",
  "🔄 Argue the opposite side",
  "🧒 Explain it to your younger self",
  "👩 What would your mom say about it?",
  "🔮 How will this look in 10 years?",
  "💌 Give advice to a friend going through it",
  "😂 Make it funny",
  "🙊 Share your unpopular opinion",
  "🎯 Why does this matter to you?",
  "🤝 Where do you and your friends disagree?",
  "🪞 What did you get wrong about it before?",
];

/** Speech structure: a niche can define its own; otherwise the chosen style in settings. */
function speechScaffold() {
  const mode = findMode(state.niche);
  if (mode.stages && mode.guides) return { stages: mode.stages, guides: mode.guides };
  return shareStyle
    ? { stages: SHARE_STAGES, guides: SHARE_GUIDES }
    : { stages: SPEECH_STAGES, guides: SPEECH_GUIDES };
}

/* ------------------------- 工具函数 ------------------------- */

const clamp = (v, min, max) => Math.min(max, Math.max(min, v));
const rand = (arr) => arr[Math.floor(Math.random() * arr.length)];
const easeOutCubic = (t) => 1 - (1 - t) ** 3;

function findMode(id) {
  return MODES.find((m) => m.id === id) || customModes.find((m) => m.id === id) || MODES[0];
}

function practiceMode(id) {
  return PRACTICE_MODES.find((m) => m.id === id) ?? PRACTICE_MODES[0];
}

/** M:SS 格式(如 1:05) */
function formatClock(seconds) {
  const s = Math.max(0, Math.floor(seconds));
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`;
}

/** 人类可读时长(如 "5 分钟"、"1 分钟 30 秒") */
function formatDuration(seconds) {
  const s = Math.max(0, Math.floor(seconds));
  const m = Math.floor(s / 60);
  const r = s % 60;
  if (m && r) return `${m} min ${r} sec`;
  if (m) return `${m} min`;
  return s === 0 ? "0 min" : `${r} sec`;
}

/* ------------------------- 本地存储 ------------------------- */

const LS_PREFIX = "unprompted:";

function clampSpeech(seconds) {
  const m = Math.round(seconds / 60);
  return clamp(m, 1, 10) * 60;
}

function clampResearch(seconds) {
  const m = Math.round(seconds / 60);
  return clamp(m, 1, 60) * 60;
}

function readSeconds(key, fallback, clampFn) {
  try {
    const raw = window.localStorage.getItem(LS_PREFIX + key);
    if (raw === null) return fallback;
    const n = Number(raw);
    return Number.isFinite(n) ? clampFn(n) : fallback;
  } catch {
    return fallback;
  }
}

function writeSeconds(key, seconds) {
  try {
    window.localStorage.setItem(LS_PREFIX + key, String(seconds));
  } catch {}
}

function readMuted() {
  try {
    const raw = window.localStorage.getItem(LS_PREFIX + "muted");
    if (raw === null) return false;
    return raw === "true" || (raw !== "false" && false);
  } catch {
    return false;
  }
}

function writeMuted(v) {
  try {
    window.localStorage.setItem(LS_PREFIX + "muted", String(v));
  } catch {}
}

function readRecord() {
  try {
    const raw = window.localStorage.getItem(LS_PREFIX + "record");
    if (raw === null) return false;
    return raw === "true";
  } catch {
    return false;
  }
}

function writeRecord(v) {
  try {
    window.localStorage.setItem(LS_PREFIX + "record", String(v));
  } catch {}
}

function readResearchWorkspace() {
  try {
    const raw = window.localStorage.getItem(LS_PREFIX + "research-workspace");
    if (raw === null) return true;
    return raw === "true";
  } catch {
    return true;
  }
}

function readFlag(key, fallback) {
  try {
    const raw = window.localStorage.getItem(LS_PREFIX + key);
    return raw === null ? fallback : raw === "true";
  } catch {
    return fallback;
  }
}

function writeFlag(key, v) {
  try {
    window.localStorage.setItem(LS_PREFIX + key, String(v));
  } catch {}
}

function writeResearchWorkspace(v) {
  try {
    window.localStorage.setItem(LS_PREFIX + "research-workspace", String(v));
  } catch {}
}

/* 自定义领域(存储在 localStorage,合并进领域列表) */
function loadCustomModes() {
  try {
    const raw = window.localStorage.getItem(LS_PREFIX + "custom-modes");
    if (raw) {
      const arr = JSON.parse(raw);
      if (Array.isArray(arr)) {
        return arr
          .filter((m) => m && typeof m.id === "string" && m.id.startsWith("custom-") && m.label)
          .map((m) => ({
            id: m.id,
            label: String(m.label).trim().slice(0, 20),
            emoji: String(m.emoji || "📌").trim().slice(0, 4) || "📌",
            topics: [],
          }));
      }
    }
  } catch {}
  return [];
}

let customModes = loadCustomModes();

function saveCustomModes() {
  try {
    window.localStorage.setItem(LS_PREFIX + "custom-modes", JSON.stringify(customModes));
  } catch {}
}

function getNicheModes() {
  return [...NICHE_MODES, ...customModes];
}

/* 话题词汇的读取 / 保存(支持自定义覆盖,localStorage 优先于内置词库) */
const TOPICS_PREFIX = LS_PREFIX + "topics:";

function defaultTopics(modeId) {
  const mode = findMode(modeId);
  return [...(mode.topics ?? [])]; // 返回副本,避免修改内置词库;自定义领域默认无词
}

function loadTopics(modeId) {
  try {
    const raw = window.localStorage.getItem(TOPICS_PREFIX + modeId);
    if (raw) {
      const arr = JSON.parse(raw);
      if (Array.isArray(arr)) {
        return arr.map((t) => String(t).trim()).filter(Boolean);
      }
    }
  } catch {}
  return defaultTopics(modeId);
}

function saveTopics(modeId, topics) {
  try {
    window.localStorage.setItem(TOPICS_PREFIX + modeId, JSON.stringify(topics));
  } catch {}
}

function hasCustomTopics(modeId) {
  try {
    return window.localStorage.getItem(TOPICS_PREFIX + modeId) !== null;
  } catch {
    return false;
  }
}

/* ------------------------- 音效(Web Audio) ------------------------- */

let audioCtx = null;
let muted = readMuted();
let recordOn = readRecord();
let researchWorkspace = readResearchWorkspace();
let shareStyle = readFlag("share-style", true);
let anglesOn = readFlag("angles", true);
let researchWin = null;
let mediaRecorder = null;
let mediaStream = null;
let recordedChunks = [];
let recordedBlob = null;
let recordAudio = null;
let recordAudioUrl = null;

function getAudio() {
  audioCtx = audioCtx || new AudioContext();
  if (audioCtx.state === "suspended") audioCtx.resume();
  return audioCtx;
}

function unlockAudio() {
  if (muted) return;
  getAudio();
}

function playNote(freq, startTime, dur, type, gain, dest) {
  const ctx = getAudio();
  const osc = ctx.createOscillator();
  const g = ctx.createGain();
  osc.type = type;
  osc.frequency.setValueAtTime(freq, startTime);
  g.gain.setValueAtTime(1e-4, startTime);
  g.gain.exponentialRampToValueAtTime(gain, startTime + 0.01);
  g.gain.exponentialRampToValueAtTime(1e-4, startTime + dur);
  osc.connect(g);
  g.connect(dest);
  osc.start(startTime);
  osc.stop(startTime + dur + 0.02);
}

/** 转盘滴答声(噪声脉冲) */
function playTick(volume = 1) {
  if (muted) return;
  const ctx = getAudio();
  const t = ctx.currentTime;
  const dur = 0.018;
  const frames = Math.max(1, Math.floor(ctx.sampleRate * dur));
  const buf = ctx.createBuffer(1, frames, ctx.sampleRate);
  const data = buf.getChannelData(0);
  for (let i = 0; i < frames; i++) data[i] = (Math.random() * 2 - 1) * (1 - i / frames);
  const src = ctx.createBufferSource();
  src.buffer = buf;
  const filter = ctx.createBiquadFilter();
  filter.type = "bandpass";
  filter.frequency.setValueAtTime(2200 + Math.random() * 800, t);
  filter.Q.value = 1.2;
  const g = ctx.createGain();
  g.gain.setValueAtTime(1e-4, t);
  g.gain.exponentialRampToValueAtTime(0.55 * volume, t + 0.001);
  g.gain.exponentialRampToValueAtTime(1e-4, t + dur);
  src.connect(filter);
  filter.connect(g);
  g.connect(ctx.destination);
  src.start(t);
  src.stop(t + dur + 0.01);
}

/** 落地 / 研究完成音(C 大调琶音) */
function playLandChime() {
  if (muted) return;
  const ctx = getAudio();
  const t = ctx.currentTime;
  const g = ctx.createGain();
  g.gain.value = 0.45;
  g.connect(ctx.destination);
  [523.25, 659.25, 783.99].forEach((freq, i) => {
    playNote(freq, t + i * 0.07, 0.45, "sine", 0.28, g);
  });
}

/** 演讲结束音(G 大调 + 高音 C) */
function playDoneChime() {
  if (muted) return;
  const ctx = getAudio();
  const t = ctx.currentTime;
  const g = ctx.createGain();
  g.gain.value = 0.5;
  g.connect(ctx.destination);
  [392, 523.25, 659.25, 784].forEach((freq, i) => {
    playNote(freq, t + i * 0.12, 0.55, "triangle", 0.32, g);
  });
  playNote(1046.5, t + 0.55, 0.9, "sine", 0.22, g);
}

/* ------------------------- DOM 工具 ------------------------- */

const root = document.getElementById("root");

const SVG_NS = "http://www.w3.org/2000/svg";
const SVG_TAGS = new Set(["svg", "path", "circle", "rect", "line", "polyline", "polygon", "ellipse", "g", "defs", "use", "text", "tspan", "clipPath", "mask", "linearGradient", "radialGradient", "stop"]);

function el(tag, attrs = {}, ...children) {
  const node = SVG_TAGS.has(tag) ? document.createElementNS(SVG_NS, tag) : document.createElement(tag);
  for (const [k, v] of Object.entries(attrs)) {
    if (v === null || v === undefined) continue;
    if (k === "class") node.className = v;
    else if (k === "text") node.textContent = v;
    else if (k === "html") node.innerHTML = v;
    else if (k.startsWith("on") && typeof v === "function") node.addEventListener(k.slice(2).toLowerCase(), v);
    else if (k === "checked" || k === "disabled" || k === "inert" || k === "hidden") {
      if (v) node.setAttribute(k, "");
    } else node.setAttribute(k, v);
  }
  for (const child of children.flat()) {
    if (child == null) continue;
    node.appendChild(typeof child === "string" ? document.createTextNode(child) : child);
  }
  return node;
}

/* ------------------------- 状态 ------------------------- */

const state = {
  mode: "off-the-cuff",
  niche: "general",
  speechSeconds: readSeconds("speech", 60, clampSpeech),
  researchSeconds: readSeconds("research", 600, clampResearch),
  settingsOpen: false,
  spinning: false,
  landed: null, // 已落定的话题
  shown: null, // 转盘当前显示的话题
  angle: null, // angle drawn with the landed topic
  phase: "idle", // idle | research | ready | speech | done
  remaining: 0,
  spinCount: 0,
};

let currentIndex = 0;
let rafId = null;
let forceTimer = null;
let countdownTimer = null;
let lastFocusedBeforeTimer = null;

const timerActive = () => state.phase !== "idle";
const mainInert = () => timerActive() || state.settingsOpen;
const researchActive = () => state.phase === "research";
const speechOrDone = () => state.phase === "speech" || state.phase === "done";

function currentPool() {
  return loadTopics(state.mode === "deep-research" ? "deep-research" : state.niche);
}

/* ------------------------- 渲染 ------------------------- */

function build() {
  root.append(
    el("div", { class: "page" },
      el("div", { class: "atmosphere", "aria-hidden": "true" }),
      el("header", { class: "brand", id: "brand" },
        el("p", { class: "brand-mark", text: "Unprompted" })
      ),
      el("main", { class: "stage" },
        el("div", { class: "stage-body", id: "stage-body" },
          el("div", { class: "controls" },
            el("div", { class: "mode-switch", id: "mode-switch", role: "radiogroup", "aria-label": "Practice mode" },
              el("span", { class: "mode-thumb", "aria-hidden": "true", id: "mode-thumb" }),
              PRACTICE_MODES.map((m, i) =>
                el("button", {
                  type: "button",
                  class: "mode-option",
                  role: "radio",
                  "aria-checked": String(m.id === state.mode),
                  tabindex: m.id === state.mode ? "0" : "-1",
                  "data-mode": m.id,
                  "data-index": String(i),
                },
                  el("span", { class: "mode-emoji", "aria-hidden": "true", text: m.emoji }),
                  el("span", { class: "mode-label", text: m.label })
                )
              )
            ),
            el("p", { class: "mode-blurb", id: "mode-blurb", text: practiceMode(state.mode).blurb }),
            el("div", { class: "niche-select", id: "niche-select" },
              el("button", { type: "button", class: "niche-trigger", id: "niche-trigger", "aria-haspopup": "listbox", "aria-expanded": "false" },
                el("span", { class: "niche-emoji", "aria-hidden": "true", id: "niche-emoji" }),
                el("span", { class: "niche-label", id: "niche-label" }),
                el("span", { class: "niche-caret", "aria-hidden": "true" })
              ),
              el("div", { class: "niche-menu", id: "niche-menu", role: "listbox", "aria-label": "Topic niche", hidden: true },
                getNicheModes().map((m, i) =>
                  el("div", {
                    class: "niche-option",
                    role: "option",
                    "aria-selected": String(m.id === state.niche),
                    tabindex: "-1",
                    "data-niche": m.id,
                    "data-index": String(i),
                  },
                    el("span", { class: "niche-emoji", "aria-hidden": "true", text: m.emoji }),
                    el("span", { class: "niche-label", text: m.label })
                  )
                )
              )
            )
          ),
          el("section", { class: "reel", id: "reel" },
            el("p", { class: "reel-eyebrow", id: "reel-eyebrow", text: "Ready" }),
            el("p", { class: "reel-phrase", id: "reel-phrase" }),
            el("p", { class: "reel-angle", id: "reel-angle", hidden: true })
          ),
          el("p", { class: "sr-only", "aria-live": "polite", id: "sr-live" })
        ),
        el("div", { class: "actions" },
          el("div", { class: "actions-main", id: "actions-main" },
            el("button", { type: "button", class: "btn primary", id: "btn-spin", text: "Spin" }),
            el("button", { type: "button", class: "btn secondary", id: "btn-start", disabled: true })
          ),
          el("div", { class: "settings", id: "settings" },
            el("button", { type: "button", class: "settings-trigger", id: "settings-trigger", "aria-haspopup": "dialog", "aria-expanded": "false", "aria-label": "Settings", title: "Settings" },
              el("svg", { viewBox: "0 0 24 24", "aria-hidden": "true", focusable: "false" },
                el("path", { d: "M12 15.2a3.2 3.2 0 1 0 0-6.4 3.2 3.2 0 0 0 0 6.4Z" }),
                el("path", { d: "M19.4 13.05a7.4 7.4 0 0 0 0-2.1l1.7-1.32a.55.55 0 0 0 .13-.7l-1.7-2.94a.55.55 0 0 0-.66-.24l-2 .8a7.6 7.6 0 0 0-1.82-1.05l-.3-2.13A.55.55 0 0 0 14.2 3h-4.4a.55.55 0 0 0-.55.46l-.3 2.13a7.6 7.6 0 0 0-1.82 1.05l-2-.8a.55.55 0 0 0-.66.24L2.77 8.93a.55.55 0 0 0 .13.7L4.6 10.95a7.4 7.4 0 0 0 0 2.1l-1.7 1.32a.55.55 0 0 0-.13.7l1.7 2.94c.14.25.43.35.66.24l2-.8c.55.42 1.16.76 1.82 1.05l.3 2.13c.05.26.28.46.55.46h4.4c.27 0 .5-.2.55-.46l.3-2.13c.66-.29 1.27-.63 1.82-1.05l2 .8c.23.11.52 0 .66-.24l1.7-2.94a.55.55 0 0 0-.13-.7l-1.7-1.32Z" })
              )
            )
          )
        )
      ),
      el("footer", { class: "attribution" },
        "Inspired by ",
        el("a", { href: "https://www.unprompted.cool/", target: "_blank", rel: "noopener noreferrer", text: "unprompted.cool" })
      )
    )
  );
}

/* 设置面板(渲染到 body):包含「设置」与「词汇管理」两个视图 */
function buildSettings() {
  return el("div", { class: "settings-overlay", id: "settings-overlay", role: "presentation", hidden: true },
    el("div", { class: "settings-panel", id: "settings-panel", role: "dialog", "aria-modal": "true", "aria-labelledby": "settings-title" },
      el("header", { class: "settings-panel-head" },
        el("h2", { class: "settings-panel-title", id: "settings-title", text: "Settings" }),
        el("p", { class: "settings-panel-blurb", id: "settings-blurb", text: "Timer lengths are in whole minutes." })
      ),
      el("div", { id: "settings-view" },
        durationField("Speech", state.speechSeconds / 60, 1, 10, (mins) => {
          const secs = clampSpeech(mins * 60);
          state.speechSeconds = secs;
          writeSeconds("speech", secs);
          renderSettingsValues();
        }, null, [1, 3, 5, 10]),
        durationField("Research", state.researchSeconds / 60, 1, 60, (mins) => {
          const secs = clampResearch(mins * 60);
          state.researchSeconds = secs;
          writeSeconds("research", secs);
          renderSettingsValues();
        }, "Deep research mode only", [5, 15, 30, 60]),
        el("div", { class: "settings-mute" },
          el("input", { type: "checkbox", id: "settings-mute-input", checked: muted }),
          el("label", { for: "settings-mute-input", text: "Mute sounds" })
        ),
        el("div", { class: "settings-mute" },
          el("input", { type: "checkbox", id: "settings-record-input", checked: recordOn }),
          el("label", { for: "settings-record-input", text: "Record while speaking (play back afterwards)" })
        ),
        el("div", { class: "settings-mute" },
          el("input", { type: "checkbox", id: "settings-research-input", checked: researchWorkspace }),
          el("label", { for: "settings-research-input", text: "Open the notes board while researching" })
        ),
        el("div", { class: "settings-mute" },
          el("input", { type: "checkbox", id: "settings-share-input", checked: shareStyle }),
          el("label", { for: "settings-share-input", text: "Share style: take → story → lesson (off: what → so what → now what)" })
        ),
        el("div", { class: "settings-mute" },
          el("input", { type: "checkbox", id: "settings-angles-input", checked: anglesOn }),
          el("label", { for: "settings-angles-input", text: "Add a random angle to each topic" })
        ),
        el("p", { class: "settings-note", text: "Settings are saved for next time." }),
        el("p", { class: "settings-shortcuts", text: "Shortcuts: R spin · S start · P pause/resume · M mute · Esc close" }),
        el("button", { type: "button", class: "btn secondary settings-vocab-btn", id: "settings-vocab-btn", text: "Manage topics" }),
        el("button", { type: "button", class: "btn primary settings-done", id: "settings-done", text: "Done" })
      ),
      el("div", { id: "vocab-view", hidden: true },
        el("div", { class: "vocab-pick" },
          el("label", { class: "vocab-pick-label", for: "vocab-select", text: "Choose niche" }),
          el("select", { id: "vocab-select", class: "vocab-select" },
            [...MODES, ...customModes].map((m) => el("option", { value: m.id, text: `${m.emoji} ${m.label}` }))
          ),
          el("span", { class: "vocab-count", id: "vocab-count" })
        ),
        el("div", { class: "vocab-custom-actions" },
          el("button", { type: "button", class: "btn secondary", id: "vocab-new-niche-btn", text: "+ New niche" }),
          el("button", { type: "button", class: "btn ghost", id: "vocab-del-niche-btn", text: "Delete this niche", hidden: true })
        ),
        el("div", { class: "vocab-new-form", id: "vocab-new-form", hidden: true },
          el("input", { type: "text", id: "vocab-new-name", class: "vocab-new-name", placeholder: "Niche name (e.g. Law)", maxlength: "20" }),
          el("input", { type: "text", id: "vocab-new-emoji", class: "vocab-new-emoji", placeholder: "Icon (e.g. ⚖️)", maxlength: "4" }),
          el("button", { type: "button", class: "btn primary", id: "vocab-new-create", text: "Create" }),
          el("button", { type: "button", class: "btn ghost", id: "vocab-new-cancel", text: "Cancel" })
        ),
        el("div", { class: "vocab-list", id: "vocab-list" }),
        el("div", { class: "vocab-add" },
          el("input", { type: "text", id: "vocab-input", class: "vocab-input", placeholder: "Type a new topic, press Enter to add", maxlength: "60" }),
          el("button", { type: "button", class: "btn primary vocab-add-btn", id: "vocab-add-btn", text: "Add" })
        ),
        el("details", { class: "vocab-import", id: "vocab-import" },
          el("summary", { text: "Bulk import" }),
          el("p", { class: "vocab-import-hint", text: "One topic per line. Paste straight from an LLM; numbering and bullets are stripped automatically." }),
          el("textarea", { id: "vocab-import-text", class: "vocab-import-text", rows: "6", placeholder: "Topic one\nTopic two\nTopic three" }),
          el("div", { class: "vocab-import-actions" },
            el("button", { type: "button", class: "btn secondary", id: "vocab-import-btn", text: "Import" }),
            el("button", { type: "button", class: "btn ghost", id: "vocab-reset-btn", text: "Restore defaults" })
          )
        ),
        el("details", { class: "vocab-llm", id: "vocab-llm" },
          el("summary", { text: "Generate topics with an LLM (prompt)" }),
          el("p", { class: "vocab-llm-hint", text: "Copy this prompt into an LLM to get new topics for this niche that aren't in your list yet, then paste the result into Bulk import above." }),
          el("div", { class: "vocab-llm-opts" },
            el("label", { class: "vocab-llm-opts-label", for: "vocab-llm-count", text: "Count" }),
            el("input", { type: "number", id: "vocab-llm-count", class: "vocab-llm-count", min: "1", max: "50", step: "1", value: "20" }),
            el("input", { type: "text", id: "vocab-llm-hint", class: "vocab-llm-hint-input", placeholder: "Optional: focus (e.g. \"famous psychology experiments\")", maxlength: "80" }),
            el("button", { type: "button", class: "btn secondary", id: "vocab-llm-refresh", text: "Build prompt" })
          ),
          el("textarea", { id: "vocab-llm-prompt", class: "vocab-llm-prompt", rows: "10", readonly: true }),
          el("div", { class: "vocab-llm-actions" },
            el("button", { type: "button", class: "btn primary", id: "vocab-llm-copy", text: "Copy prompt" })
          )
        ),
        el("div", { class: "vocab-backup" },
          el("button", { type: "button", class: "btn secondary", id: "vocab-export-btn", text: "Export topics (JSON)" }),
          el("button", { type: "button", class: "btn secondary", id: "vocab-import-file-btn", text: "Import topics (JSON)" }),
          el("input", { type: "file", id: "vocab-file-input", accept: ".json,application/json", hidden: true }),
          el("p", { class: "vocab-backup-hint", text: "Topics are saved in this browser (localStorage). Export to JSON to back up, move or restore them." })
        ),
        el("button", { type: "button", class: "btn ghost vocab-back", id: "vocab-back", text: "← Back to settings" })
      )
    )
  );
}

function durationField(label, minutes, min, max, onChange, hint, presets) {
  const id = `duration-${label}-${min}-${max}`;
  const field = el("div", { class: "duration-field" },
    el("div", { class: "duration-head" },
      el("label", { class: "duration-label", for: id, text: label }),
      el("span", { class: "duration-value", "aria-live": "polite" })
    ),
    el("input", {
      type: "range",
      id,
      class: "duration-slider",
      min: String(min),
      max: String(max),
      step: "1",
      value: String(Math.round(minutes)),
      "aria-valuemin": String(min),
      "aria-valuemax": String(max),
      "aria-valuenow": String(Math.round(minutes)),
    }),
    el("div", { class: "duration-ends", "aria-hidden": "true" },
      el("span", { text: `${min} min` }),
      el("span", { text: `${max} min` })
    ),
    hint ? el("p", { class: "duration-hint", text: hint }) : null
  );
  const valueEl = field.querySelector(".duration-value");
  const slider = field.querySelector("input");
  const setValue = (secs) => {
    valueEl.textContent = formatDuration(secs);
    slider.setAttribute("aria-valuenow", String(Math.round(secs / 60)));
    slider.setAttribute("aria-valuetext", formatDuration(secs));
  };
  setValue(minutes * 60);
  slider.addEventListener("input", () => onChange(Number(slider.value)));
  if (presets && presets.length) {
    const row = el("div", { class: "duration-presets" },
      ...presets.map((p) =>
        el("button", {
          type: "button",
          class: "duration-preset",
          onclick: () => {
            slider.value = String(p);
            onChange(p);
            setValue(p * 60);
          },
          text: `${p} min`,
        })
      )
    );
    field.append(row);
  }
  return field;
}

/* ------------------------- 计时器渲染 ------------------------- */

let overlayPhase = null; // 上一次渲染的 phase,用于判断是否需要重建按钮

function renderTimerOverlay() {
  let overlay = document.getElementById("timer-overlay");
  if (!timerActive()) {
    if (overlay) overlay.remove();
    overlayPhase = null;
    return;
  }
  const research = researchActive();
  const ready = state.phase === "ready";
  const done = state.phase === "done";

  const classes = ["timer-overlay"];
  classes.push(done ? "is-done" : "is-live");
  if (research) classes.push("is-research");
  const ariaLabel = research ? "Research timer" : ready ? "Ready to speak" : "Speech timer";

  if (!overlay) {
    lastFocusedBeforeTimer = document.activeElement;
    overlay = el("div", { class: classes.join(" "), id: "timer-overlay", role: "dialog", "aria-modal": "true", "aria-label": ariaLabel },
      el("div", { class: "timer-overlay-inner" },
        el("p", { class: "timer-topic", id: "timer-topic" }),
        el("p", { class: "timer-angle", id: "timer-angle", hidden: true }),
        el("p", { class: "timer-phase", id: "timer-phase", text: "Researching" }),
        el("ol", { class: "speech-stages", id: "speech-stages", "aria-label": "Speech structure" }),
        el("div", { class: "timer-ring", id: "timer-ring", role: "timer" },
          el("span", { class: "timer-digits", id: "timer-digits" })
        ),
        el("p", { class: "timer-status", id: "timer-status", "aria-live": "polite" }),
        el("p", { class: "timer-record", id: "timer-record", hidden: true, text: "● Recording" }),
        el("p", { class: "timer-guide", id: "timer-guide", hidden: true }),
        el("p", { class: "timer-next", id: "timer-next", hidden: true }),
        el("div", { class: "timer-actions", id: "timer-actions" })
      )
    );
    document.body.appendChild(overlay);
  }

  overlay.className = classes.join(" ");
  overlay.setAttribute("aria-label", ariaLabel);

  // 话题
  const topicEl = document.getElementById("timer-topic");
  topicEl.hidden = !state.landed;
  if (state.landed) topicEl.textContent = state.landed;
  const angleEl = document.getElementById("timer-angle");
  angleEl.hidden = !(state.landed && state.angle);
  if (!angleEl.hidden) angleEl.textContent = state.angle;

  // 研究中标记
  document.getElementById("timer-phase").hidden = !research;

  // 演讲结构(仅即兴演讲模式)
  const stagesEl = document.getElementById("speech-stages");
  const showStages = state.mode === "off-the-cuff" && speechOrDone();
  stagesEl.hidden = !showStages;
  const { stages, guides } = speechScaffold();
  const scaffoldKey = `${state.niche}|${shareStyle}`;
  if (showStages && stagesEl.dataset.key !== scaffoldKey) stagesEl.replaceChildren();
  if (showStages && stagesEl.children.length === 0) {
    stagesEl.dataset.key = scaffoldKey;
    stagesEl.append(...stages.map((label) =>
      el("li", { class: "speech-stage is-pending" },
        el("span", { class: "speech-stage-label", text: label })
      )
    ));
  }
  if (showStages) {
    const hit = stageHitCount();
    [...stagesEl.children].forEach((li, i) => {
      li.classList.toggle("is-hit", i < hit);
      li.classList.toggle("is-pending", i >= hit);
    });
  }
  const guideEl = document.getElementById("timer-guide");
  guideEl.hidden = !showStages;
  if (showStages) {
    const idx = clamp(stageHitCount() - 1, 0, guides.length - 1);
    guideEl.textContent = `💡 ${guides[idx]}`;
  }

  // 计时圆环与数字
  const total = research ? state.researchSeconds : state.speechSeconds;
  const progress = ready ? 0 : total <= 0 ? 1 : clamp(1 - state.remaining / total, 0, 1);
  document.getElementById("timer-ring").style.setProperty("--p", String(progress));
  document.getElementById("timer-digits").textContent = formatClock(state.remaining);

  // 状态与下一步提示
  document.getElementById("timer-status").textContent = statusText();
  const recordEl = document.getElementById("timer-record");
  recordEl.hidden = !(recordOn && state.phase === "speech" && !state.paused && mediaRecorder && mediaRecorder.state === "recording");
  const nextEl = document.getElementById("timer-next");
  nextEl.hidden = !ready;
  if (ready) {
    nextEl.replaceChildren("Next: ", formatDuration(state.speechSeconds), " of speaking.");
  }

  // 操作按钮(仅在 phase 变化时重建,避免打断动画与焦点)
  if (state.phase !== overlayPhase) {
    const actions = document.getElementById("timer-actions");
    const canPause = state.phase === "research" || state.phase === "speech";
    const buttons = [
      research ? el("button", { type: "button", class: "btn primary", onclick: finishResearchEarly, text: "Done researching" }) : null,
      research ? el("button", { type: "button", class: "btn secondary", onclick: openResearchWindow, text: "Notes" }) : null,
      ready ? el("button", { type: "button", class: "btn primary", onclick: startSpeechFromReady, text: "Start speaking" }) : null,
      canPause ? el("button", { type: "button", class: "btn secondary", id: "btn-pause", onclick: pauseResume, text: state.paused ? "Resume" : "Pause" }) : null,
      done && recordedBlob ? el("button", { type: "button", class: "btn secondary", id: "btn-playback", onclick: togglePlayback, text: "Play recording" }) : null,
      done ? el("button", { type: "button", class: "btn secondary", id: "btn-share", onclick: shareCard, text: "Share card" }) : null,
      el("button", { type: "button", class: "btn ghost", onclick: closeTimer, text: "Close" }),
    ].filter(Boolean);
    actions.replaceChildren(...buttons);
    const primary = actions.querySelector(".btn.primary");
    (primary ?? actions.querySelector(".btn.ghost"))?.focus();
    overlayPhase = state.phase;
  }
}

function stageHitCount() {
  const total = state.speechSeconds;
  if (state.phase === "done" || total <= 0) return SPEECH_STAGES.length;
  const elapsed = total - state.remaining;
  const seg = total / SPEECH_STAGES.length;
  return elapsed >= seg * 2 ? 3 : elapsed >= seg ? 2 : 1;
}

function statusText() {
  if (state.paused) return "Paused";
  if (researchActive()) return "Researching.";
  if (state.phase === "ready") return "Research done.";
  if (state.phase === "done") return "Time's up.";
  return "Start speaking.";
}

/* ------------------------- 主界面渲染 ------------------------- */

function renderMain() {
  // 模式
  document.querySelectorAll(".mode-option").forEach((btn) => {
    const active = btn.dataset.mode === state.mode;
    btn.classList.toggle("is-active", active);
    btn.setAttribute("aria-checked", String(active));
    btn.tabIndex = active ? 0 : -1;
  });
  document.getElementById("mode-thumb").style.setProperty("--i", String(PRACTICE_MODES.findIndex((m) => m.id === state.mode)));
  document.getElementById("mode-blurb").textContent = practiceMode(state.mode).blurb;

  // 领域选择(仅即兴演讲模式显示)
  const niche = document.getElementById("niche-select");
  const showNiche = state.mode === "off-the-cuff";
  niche.hidden = !showNiche;

  const nicheMode = findMode(state.niche);
  document.getElementById("niche-emoji").textContent = nicheMode.emoji;
  document.getElementById("niche-label").textContent = nicheMode.label;
  document.querySelectorAll(".niche-option").forEach((opt) => {
    const active = opt.dataset.niche === state.niche;
    opt.classList.toggle("is-active", active);
    opt.setAttribute("aria-selected", String(active));
  });

  // 转盘
  const reel = document.getElementById("reel");
  reel.classList.toggle("is-spinning", state.spinning);
  reel.classList.toggle("is-landed", !!state.landed);
  document.getElementById("reel-eyebrow").textContent = state.spinning ? "Spinning…" : state.landed ? "Your topic" : "Ready";
  document.getElementById("reel-phrase").textContent = state.shown || "";
  const reelAngle = document.getElementById("reel-angle");
  reelAngle.hidden = !(state.landed && state.angle);
  reelAngle.textContent = reelAngle.hidden ? "" : state.angle;
  document.getElementById("sr-live").textContent = state.landed
    ? `Your topic: ${state.landed}${state.angle ? `. Angle: ${state.angle}` : ""}`
    : "";

  // 按钮
  const spinBtn = document.getElementById("btn-spin");
  spinBtn.textContent = state.spinning ? "Spinning…" : state.landed ? "Spin again" : "Spin";
  spinBtn.disabled = state.spinning || timerActive();

  const startBtn = document.getElementById("btn-start");
  startBtn.textContent = state.mode === "deep-research"
    ? `Start ${formatDuration(state.researchSeconds)} research`
    : `Start ${formatDuration(state.speechSeconds)} timer`;
  startBtn.disabled = !state.landed || state.spinning || timerActive();

  // inert
  const inert = mainInert();
  document.getElementById("brand").inert = inert;
  document.getElementById("stage-body").inert = inert;
  document.getElementById("actions-main").inert = inert;
  document.getElementById("settings-trigger").disabled = state.spinning || timerActive();
}

function renderSettingsValues() {
  document.querySelectorAll(".duration-slider").forEach((slider) => {
    const label = slider.closest(".duration-field").querySelector(".duration-label").textContent;
    const secs = label === "Speech" ? state.speechSeconds : state.researchSeconds;
    const mins = Math.round(secs / 60);
    slider.value = String(mins);
    slider.setAttribute("aria-valuenow", String(mins));
    slider.setAttribute("aria-valuetext", formatDuration(secs));
    slider.closest(".duration-field").querySelector(".duration-value").textContent = formatDuration(secs);
  });
  document.getElementById("btn-start").textContent = state.mode === "deep-research"
    ? `Start ${formatDuration(state.researchSeconds)} research`
    : `Start ${formatDuration(state.speechSeconds)} timer`;
}

/* ------------------------- 启动 ------------------------- */

try {
  build();
  document.body.appendChild(buildSettings());
  const initial = currentPool();
  state.shown = initial.length ? rand(initial) : null;
  currentIndex = initial.length ? Math.max(0, initial.indexOf(state.shown)) : 0;
  renderMain();
} catch (err) {
  console.error("Unprompted failed to start", err);
  showErrorScreen();
}

/* PWA 离线支持 */
if ("serviceWorker" in navigator && (location.protocol === "https:" || location.hostname === "localhost" || location.hostname === "127.0.0.1")) {
  window.addEventListener("load", () => {
    navigator.serviceWorker.register("./sw.js").catch(() => {});
  });
}

/* 轻提示 Toast */
let toastTimer = null;
function showToast(text) {
  let toast = document.getElementById("app-toast");
  if (!toast) {
    toast = el("div", { class: "app-toast", id: "app-toast", role: "status" });
    document.body.appendChild(toast);
  }
  toast.textContent = text;
  toast.classList.add("is-show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove("is-show"), 1600);
}

function toggleMute() {
  muted = !muted;
  writeMuted(muted);
  const cb = document.getElementById("settings-mute-input");
  if (cb) cb.checked = muted;
  showToast(muted ? "Sound off" : "Sound on");
}

/* 打卡分享卡(canvas 生成图片) */
function wrapTextLines(ctx, text, maxWidth) {
  const lines = [];
  let line = "";
  for (const ch of String(text)) {
    const test = line + ch;
    if (ctx.measureText(test).width > maxWidth && line) {
      lines.push(line);
      line = ch;
    } else {
      line = test;
    }
  }
  if (line) lines.push(line);
  return lines;
}

function shareCard() {
  const topic = state.landed || state.shown || "Speaking practice";
  const mode = practiceMode(state.mode).label;
  const dur = formatDuration(state.speechSeconds);
  const now = new Date();
  const dateStr = now.toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric" });
  const W = 1080;
  const H = 1350;
  const canvas = document.createElement("canvas");
  canvas.width = W;
  canvas.height = H;
  const ctx = canvas.getContext("2d");

  ctx.fillStyle = "#121816";
  ctx.fillRect(0, 0, W, H);
  const g = ctx.createRadialGradient(W / 2, H * 0.2, 0, W / 2, H * 0.2, H * 0.7);
  g.addColorStop(0, "rgba(196,122,74,.38)");
  g.addColorStop(0.6, "rgba(46,107,94,.22)");
  g.addColorStop(1, "rgba(18,24,22,0)");
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, W, H);

  ctx.textAlign = "center";
  ctx.fillStyle = "#c47a4a";
  ctx.font = "600 58px Georgia, 'Songti SC', serif";
  ctx.fillText("Unprompted", W / 2, 170);
  ctx.fillStyle = "rgba(244,232,214,.75)";
  ctx.font = "400 34px 'PingFang SC', sans-serif";
  ctx.fillText("Speaking practice · Done", W / 2, 240);
  ctx.fillStyle = "rgba(244,232,214,.55)";
  ctx.font = "400 30px 'PingFang SC', sans-serif";
  ctx.fillText(dateStr, W / 2, 300);

  ctx.fillStyle = "rgba(196,122,74,.18)";
  const pillW = 320;
  const pillH = 64;
  ctx.beginPath();
  ctx.roundRect(W / 2 - pillW / 2, 360, pillW, pillH, pillH / 2);
  ctx.fill();
  ctx.fillStyle = "#e0925c";
  ctx.font = "500 32px 'PingFang SC', sans-serif";
  ctx.fillText(mode, W / 2, 402);

  ctx.fillStyle = "#f4e8d6";
  ctx.font = "700 92px Georgia, 'Songti SC', serif";
  const lines = wrapTextLines(ctx, topic, W - 200);
  const lineH = 116;
  const startY = 560 - ((lines.length - 1) * lineH) / 2;
  lines.forEach((l, i) => ctx.fillText(l, W / 2, startY + i * lineH));

  ctx.fillStyle = "rgba(244,232,214,.8)";
  ctx.font = "400 38px 'PingFang SC', sans-serif";
  ctx.fillText(`Spoke for ${dur}`, W / 2, 820);

  // 二维码(本页链接)
  const qrSize = 240;
  let qr = null;
  try {
    qr = window.qrcode(0, "M");
    qr.addData(location.href);
    qr.make();
  } catch {}
  const qrX = (W - qrSize) / 2;
  const qrY = 930;
  if (qr) {
    ctx.fillStyle = "#ffffff";
    ctx.fillRect(qrX - 14, qrY - 14, qrSize + 28, qrSize + 28);
    const cell = qrSize / qr.getModuleCount();
    ctx.fillStyle = "#121816";
    for (let r = 0; r < qr.getModuleCount(); r++) {
      for (let c = 0; c < qr.getModuleCount(); c++) {
        if (qr.isDark(r, c)) ctx.fillRect(qrX + c * cell, qrY + r * cell, Math.ceil(cell), Math.ceil(cell));
      }
    }
    ctx.fillStyle = "rgba(244,232,214,.55)";
    ctx.font = "400 28px 'PingFang SC', sans-serif";
    ctx.fillText("Scan to open", W / 2, qrY + qrSize + 46);
  } else {
    ctx.fillStyle = "rgba(244,232,214,.55)";
    ctx.font = "400 26px 'PingFang SC', sans-serif";
    ctx.fillText(location.href, W / 2, qrY + qrSize / 2);
  }

  ctx.fillStyle = "rgba(244,232,214,.45)";
  ctx.font = "400 28px 'PingFang SC', sans-serif";
  ctx.fillText("Made with Unprompted", W / 2, H - 90);

  canvas.toBlob(async (blob) => {
    if (!blob) return;
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "unprompted-share-card.png";
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    try {
      await navigator.clipboard.write([new ClipboardItem({ "image/png": blob })]);
      flashButton("btn-share", "Saved and copied ✓");
    } catch {
      flashButton("btn-share", "Saved ✓");
    }
  }, "image/png");
}

/* ------------------------- 交互:转盘 ------------------------- */

function pickTopic(pool) {
  if (!pool || !pool.length) {
    state.shown = null;
    state.landed = null;
    renderMain();
    return;
  }
  const topic = rand(pool);
  currentIndex = Math.max(0, pool.indexOf(topic));
  state.shown = topic;
  state.landed = null;
  state.angle = null;
  renderMain();
}

const SPIN_MS = 4800;

function spinPlan(startIdx, len) {
  const cycles = 3 + Math.floor(Math.random() * 3);
  const offset = len > 1 ? Math.floor(Math.random() * (len - 1)) : 0;
  const totalSteps = cycles * len + offset;
  return { totalSteps, landIndex: (startIdx + totalSteps) % len };
}

function cancelSpin() {
  if (rafId !== null) cancelAnimationFrame(rafId);
  if (forceTimer !== null) clearTimeout(forceTimer);
  rafId = null;
  forceTimer = null;
}

let emptyNoticeTimer = null;

function showEmptyNotice() {
  const eyebrow = document.getElementById("reel-eyebrow");
  eyebrow.textContent = "No topics in this niche yet";
  clearTimeout(emptyNoticeTimer);
  emptyNoticeTimer = setTimeout(() => renderMain(), 1600);
}

function spin() {
  if (state.spinning || timerActive()) return;
  const pool = currentPool();
  if (!pool.length) {
    showEmptyNotice();
    return;
  }
  unlockAudio();
  cancelSpin();
  state.spinning = true;
  state.landed = null;
  state.angle = null;
  renderMain();

  const len = pool.length;
  const startIdx = currentIndex % len;
  const { totalSteps, landIndex } = spinPlan(startIdx, len);
  const t0 = performance.now();
  let lastStep = -1;
  let finished = false;

  const finish = () => {
    if (finished) return;
    finished = true;
    cancelSpin();
    currentIndex = landIndex;
    state.shown = pool[landIndex];
    state.landed = pool[landIndex];
    state.angle = anglesOn ? rand(ANGLES) : null;
    state.spinning = false;
    state.spinCount++;
    renderMain();
    playLandChime();
  };

  const step = (now) => {
    const s = Math.min(1, (now - t0) / SPIN_MS);
    const eased = easeOutCubic(s);
    const steps = Math.min(totalSteps, Math.floor(eased * totalSteps));
    if (steps !== lastStep) {
      const idx = (startIdx + steps) % len;
      currentIndex = idx;
      state.shown = pool[idx];
      state.spinCount++;
      playTick(1 - s * 0.6);
      lastStep = steps;
      renderMain();
    }
    if (s < 1) rafId = requestAnimationFrame(step);
    else finish();
  };
  rafId = requestAnimationFrame(step);
  forceTimer = setTimeout(finish, 5100);
}

/* ------------------------- 交互:模式与领域 ------------------------- */

const modeSwitch = document.getElementById("mode-switch");
modeSwitch.addEventListener("keydown", (e) => {
  const idx = PRACTICE_MODES.findIndex((m) => m.id === state.mode);
  let next = null;
  if (e.key === "ArrowRight" || e.key === "ArrowDown") next = (idx + 1) % PRACTICE_MODES.length;
  else if (e.key === "ArrowLeft" || e.key === "ArrowUp") next = (idx - 1 + PRACTICE_MODES.length) % PRACTICE_MODES.length;
  if (next === null) return;
  e.preventDefault();
  selectMode(PRACTICE_MODES[next].id);
  document.querySelectorAll(".mode-option")[next]?.focus();
});

document.querySelectorAll(".mode-option").forEach((btn) => {
  btn.addEventListener("click", () => selectMode(btn.dataset.mode));
});

function selectMode(id) {
  if (state.spinning || timerActive() || id === state.mode) return;
  if (id !== "off-the-cuff") setNicheOpen(false);
  state.mode = id;
  pickTopic(loadTopics(id === "deep-research" ? "deep-research" : state.niche));
  renderMain();
}

/* 领域下拉 */
const nicheSelect = document.getElementById("niche-select");
const nicheTrigger = document.getElementById("niche-trigger");
const nicheMenu = document.getElementById("niche-menu");
let nicheOpen = false;
let nicheActiveIdx = Math.max(0, getNicheModes().findIndex((m) => m.id === state.niche));

function setNicheOpen(open) {
  nicheOpen = open;
  nicheMenu.hidden = !open;
  nicheSelect.classList.toggle("is-open", open);
  nicheTrigger.setAttribute("aria-expanded", String(open));
  nicheTrigger.setAttribute("aria-controls", open ? "niche-menu" : "");
  if (open) {
    document.querySelectorAll(".niche-option")[nicheActiveIdx]?.focus();
  }
}

function selectNiche(index) {
  state.niche = getNicheModes()[index].id;
  pickTopic(findMode(state.niche).topics);
  setNicheOpen(false);
  nicheTrigger.focus();
}

nicheTrigger.addEventListener("click", () => {
  nicheActiveIdx = Math.max(0, getNicheModes().findIndex((m) => m.id === state.niche));
  setNicheOpen(!nicheOpen);
});

nicheTrigger.addEventListener("keydown", (e) => {
  if ((e.key === "ArrowDown" || e.key === "ArrowUp") && !nicheOpen) {
    e.preventDefault();
    nicheActiveIdx = Math.max(0, getNicheModes().findIndex((m) => m.id === state.niche));
    setNicheOpen(true);
  }
});

document.addEventListener("mousedown", (e) => {
  if (nicheOpen && !nicheSelect.contains(e.target)) setNicheOpen(false);
});

nicheMenu.addEventListener("keydown", (e) => {
  switch (e.key) {
    case "ArrowDown":
      e.preventDefault();
      nicheActiveIdx = (nicheActiveIdx + 1) % getNicheModes().length;
      document.querySelectorAll(".niche-option")[nicheActiveIdx]?.focus();
      break;
    case "ArrowUp":
      e.preventDefault();
      nicheActiveIdx = (nicheActiveIdx - 1 + getNicheModes().length) % getNicheModes().length;
      document.querySelectorAll(".niche-option")[nicheActiveIdx]?.focus();
      break;
    case "Home":
      e.preventDefault();
      nicheActiveIdx = 0;
      document.querySelectorAll(".niche-option")[0]?.focus();
      break;
    case "End":
      e.preventDefault();
      nicheActiveIdx = getNicheModes().length - 1;
      document.querySelectorAll(".niche-option")[getNicheModes().length - 1]?.focus();
      break;
    case "Enter":
    case " ":
      e.preventDefault();
      selectNiche(nicheActiveIdx);
      break;
    case "Escape":
      e.preventDefault();
      setNicheOpen(false);
      nicheTrigger.focus();
      break;
    case "Tab":
      setNicheOpen(false);
      break;
  }
});

document.querySelectorAll(".niche-option").forEach((opt) => {
  opt.addEventListener("click", () => selectNiche(Number(opt.dataset.index)));
});

/* 录音:演讲时录制,结束后可回放 */
async function startRecording() {
  if (!recordOn || mediaRecorder || state.phase !== "speech") return;
  try {
    mediaStream = await navigator.mediaDevices.getUserMedia({ audio: true });
    mediaRecorder = new MediaRecorder(mediaStream);
    recordedChunks = [];
    recordedBlob = null;
    mediaRecorder.ondataavailable = (e) => {
      if (e.data && e.data.size) recordedChunks.push(e.data);
    };
    mediaRecorder.onstop = () => {
      try {
        recordedBlob = new Blob(recordedChunks, { type: mediaRecorder.mimeType || "audio/webm" });
      } catch {}
      mediaStream?.getTracks().forEach((t) => t.stop());
      mediaStream = null;
      mediaRecorder = null;
      overlayPhase = null; // 强制重建操作按钮,让「回放录音」出现
      renderTimerOverlay();
    };
    mediaRecorder.start();
    renderTimerOverlay();
  } catch {
    mediaRecorder = null;
    mediaStream = null;
  }
}

function stopRecording() {
  if (mediaRecorder && mediaRecorder.state !== "inactive") {
    mediaRecorder.stop();
  } else if (mediaStream) {
    mediaStream.getTracks().forEach((t) => t.stop());
    mediaStream = null;
  }
}

function pauseRecording() {
  if (mediaRecorder && mediaRecorder.state === "recording") mediaRecorder.pause();
}

function resumeRecording() {
  if (mediaRecorder && mediaRecorder.state === "paused") mediaRecorder.resume();
}

function togglePlayback() {
  if (!recordedBlob) return;
  if (recordAudio && !recordAudio.paused) {
    recordAudio.pause();
    recordAudio.currentTime = 0;
    flashButton("btn-playback", "Play recording");
    return;
  }
  if (recordAudioUrl) URL.revokeObjectURL(recordAudioUrl);
  recordAudioUrl = URL.createObjectURL(recordedBlob);
  if (recordAudio) recordAudio.pause();
  recordAudio = new Audio(recordAudioUrl);
  recordAudio.play().catch(() => {});
  recordAudio.onended = () => flashButton("btn-playback", "Play recording");
  flashButton("btn-playback", "Playing…");
}

/* 研究笔记工作台(独立窗口) */
function openResearchWindow() {
  if (researchWin && !researchWin.closed) {
    researchWin.focus();
    return;
  }
  researchWin = window.open("./research.html", "unprompted_research", "width=980,height=760");
  if (!researchWin) showToast("Allow pop-ups to open research notes");
}

/* ------------------------- 交互:计时器 ------------------------- */

function stopCountdown() {
  if (countdownTimer !== null) clearInterval(countdownTimer);
  countdownTimer = null;
}

let countdownDone = null;

function runCountdown(seconds, onDone) {
  stopCountdown();
  state.paused = false;
  countdownDone = onDone;
  state.remaining = seconds;
  const end = Date.now() + seconds * 1000;
  renderTimerOverlay();
  countdownTimer = setInterval(() => {
    const rem = Math.max(0, Math.ceil((end - Date.now()) / 1000));
    state.remaining = rem;
    if (rem <= 0) {
      stopCountdown();
      onDone();
      return;
    }
    renderTimerOverlay();
  }, 100);
}

function startSpeech() {
  state.phase = "speech";
  if (recordOn) startRecording();
  runCountdown(state.speechSeconds, () => {
    state.phase = "done";
    stopRecording();
    renderTimerOverlay();
    playDoneChime();
  });
}

function beginFromIdle() {
  if (!state.landed || state.spinning || timerActive()) return;
  unlockAudio();
  if (state.mode === "deep-research") {
    state.phase = "research";
    if (researchWorkspace) openResearchWindow();
    runCountdown(state.researchSeconds, () => {
      state.phase = "ready";
      state.remaining = state.speechSeconds;
      renderTimerOverlay();
      playDoneChime();
    });
  } else {
    startSpeech();
  }
}

function finishResearchEarly() {
  stopCountdown();
  state.phase = "ready";
  state.remaining = state.speechSeconds;
  renderTimerOverlay();
  playLandChime();
}

function startSpeechFromReady() {
  startSpeech();
}

function closeTimer() {
  stopCountdown();
  stopRecording();
  if (recordAudio) recordAudio.pause();
  if (recordAudioUrl) URL.revokeObjectURL(recordAudioUrl);
  recordAudio = null;
  recordAudioUrl = null;
  recordedBlob = null;
  state.paused = false;
  state.phase = "idle";
  state.remaining = state.speechSeconds;
  renderTimerOverlay();
  renderMain();
  if (lastFocusedBeforeTimer) lastFocusedBeforeTimer.focus();
}

/* 暂停 / 继续 */
function pauseResume() {
  if (!timerActive() || state.phase === "ready" || state.phase === "done") return;
  if (state.paused) {
    state.paused = false;
    resumeRecording();
    runCountdown(state.remaining, countdownDone || (() => {}));
  } else {
    state.paused = true;
    pauseRecording();
    stopCountdown();
    renderTimerOverlay();
  }
  const pb = document.getElementById("btn-pause");
  if (pb) pb.textContent = state.paused ? "Resume" : "Pause";
}

document.getElementById("btn-spin").addEventListener("click", () => spin());
document.getElementById("btn-start").addEventListener("click", beginFromIdle);

document.addEventListener("keydown", (e) => {
  if (timerActive() && e.key === "Escape") closeTimer();
});

/* 键盘快捷键 */
document.addEventListener("keydown", (e) => {
  const t = e.target;
  const typing = t && (t.tagName === "INPUT" || t.tagName === "TEXTAREA" || t.tagName === "SELECT" || t.isContentEditable);
  if (typing || state.settingsOpen || document.querySelector(".confirm-overlay")) return;
  if (e.metaKey || e.ctrlKey || e.altKey) return;
  const k = e.key.toLowerCase();
  if (k === "r") {
    e.preventDefault();
    spin();
  } else if (k === "s") {
    e.preventDefault();
    beginFromIdle();
  } else if (k === "p") {
    e.preventDefault();
    pauseResume();
  } else if (k === "m") {
    e.preventDefault();
    toggleMute();
  }
});

/* ------------------------- 交互:设置 ------------------------- */

const settingsWrap = document.getElementById("settings");
const settingsTrigger = document.getElementById("settings-trigger");
const settingsOverlay = document.getElementById("settings-overlay");
const settingsPanel = document.getElementById("settings-panel");

function setSettingsOpen(open) {
  state.settingsOpen = open;
  settingsWrap.classList.toggle("is-open", open);
  settingsOverlay.hidden = !open;
  settingsTrigger.setAttribute("aria-expanded", String(open));
  settingsTrigger.setAttribute("aria-controls", open ? "settings-panel" : "");
  renderMain();
  if (open) {
    setSettingsView("settings");
    settingsPanel.querySelector("input, button")?.focus();
  } else {
    settingsTrigger.focus();
  }
}

settingsTrigger.addEventListener("click", () => setSettingsOpen(!state.settingsOpen));

settingsOverlay.addEventListener("mousedown", (e) => {
  if (e.target === settingsOverlay) setSettingsOpen(false);
});

document.getElementById("settings-mute-input").addEventListener("change", (e) => {
  muted = e.target.checked;
  writeMuted(muted);
});

document.getElementById("settings-record-input").addEventListener("change", (e) => {
  recordOn = e.target.checked;
  writeRecord(recordOn);
});

document.getElementById("settings-research-input").addEventListener("change", (e) => {
  researchWorkspace = e.target.checked;
  writeResearchWorkspace(researchWorkspace);
});

document.getElementById("settings-share-input").addEventListener("change", (e) => {
  shareStyle = e.target.checked;
  writeFlag("share-style", shareStyle);
});

document.getElementById("settings-angles-input").addEventListener("change", (e) => {
  anglesOn = e.target.checked;
  writeFlag("angles", anglesOn);
  if (!anglesOn) state.angle = null;
  renderMain();
});

document.getElementById("settings-done").addEventListener("click", () => setSettingsOpen(false));

/* 通用确认弹窗 */
function confirmDialog({ title, body, confirmText = "Confirm", cancelText = "Cancel", onConfirm }) {
  const back = document.activeElement;
  let closed = false;
  const close = () => {
    if (closed) return;
    closed = true;
    document.removeEventListener("keydown", onKey);
    overlay.remove();
    back?.focus?.();
  };
  const confirm = () => {
    close();
    onConfirm?.();
  };
  const onKey = (e) => {
    if (e.key === "Escape") {
      e.preventDefault();
      close();
      return;
    }
    if (e.key !== "Tab") return;
    const focusables = [...panel.querySelectorAll("button:not([disabled])")].filter((n) => n.tabIndex !== -1);
    if (!focusables.length) return;
    const first = focusables[0];
    const last = focusables[focusables.length - 1];
    if (e.shiftKey && document.activeElement === first) {
      e.preventDefault();
      last.focus();
    } else if (!e.shiftKey && document.activeElement === last) {
      e.preventDefault();
      first.focus();
    }
  };
  const overlay = el("div", { class: "confirm-overlay", role: "presentation" },
    el("div", { class: "confirm-panel", id: "confirm-panel", role: "dialog", "aria-modal": "true", "aria-labelledby": "confirm-title" },
      el("h2", { class: "confirm-title", id: "confirm-title", text: title }),
      el("p", { class: "confirm-body", text: body }),
      el("div", { class: "confirm-actions" },
        el("button", { type: "button", class: "btn secondary", onclick: close, text: cancelText }),
        el("button", { type: "button", class: "btn primary confirm-danger", onclick: confirm, text: confirmText })
      )
    )
  );
  const panel = overlay.querySelector(".confirm-panel");
  document.body.appendChild(overlay);
  document.addEventListener("keydown", onKey);
  overlay.querySelector(".btn.secondary")?.focus();
}

/* 按钮瞬时反馈 */
function flashButton(id, text, ms = 1400) {
  const btn = document.getElementById(id);
  if (!btn) return;
  const old = btn.textContent;
  btn.textContent = text;
  clearTimeout(btn._flashTimer);
  btn._flashTimer = setTimeout(() => { btn.textContent = old; }, ms);
}

/* 词汇管理 */
let vocabMode = "general";
let vocabViewOpen = false;

function setSettingsView(view) {
  vocabViewOpen = view === "vocab";
  document.getElementById("settings-view").hidden = vocabViewOpen;
  document.getElementById("vocab-view").hidden = !vocabViewOpen;
  document.getElementById("settings-title").textContent = vocabViewOpen ? "Manage topics" : "Settings";
  document.getElementById("settings-blurb").textContent = vocabViewOpen
    ? "Customize the topics in each niche. Add them one by one or in bulk."
    : "Timer lengths are in whole minutes.";
  if (vocabViewOpen) {
    renderVocab();
    document.getElementById("vocab-select").focus();
  }
}

function renderVocab() {
  const topics = loadTopics(vocabMode);
  const listEl = document.getElementById("vocab-list");
  listEl.replaceChildren(
    ...topics.map((word, i) =>
      el("div", { class: "vocab-item" },
        el("span", { class: "vocab-word", text: word }),
        el("button", {
          type: "button",
          class: "vocab-del",
          "aria-label": `Delete "${word}"`,
          title: "Delete",
          onclick: () => deleteWord(i),
          text: "×",
        })
      )
    )
  );
  document.getElementById("vocab-count").textContent = `${topics.length} topics`;
  document.getElementById("vocab-select").value = vocabMode;
  document.getElementById("vocab-del-niche-btn").hidden = !vocabMode.startsWith("custom-");
  renderLlmPrompt();
}

function syncTopicsAfterEdit() {
  const pool = currentPool();
  if (state.shown && !pool.includes(state.shown)) pickTopic(pool);
  else renderMain();
}

function deleteWord(index) {
  const topics = loadTopics(vocabMode);
  topics.splice(index, 1);
  saveTopics(vocabMode, topics);
  syncTopicsAfterEdit();
  renderVocab();
}

function addWord() {
  const input = document.getElementById("vocab-input");
  const word = input.value.trim();
  if (!word) return;
  const topics = loadTopics(vocabMode);
  if (!topics.includes(word)) topics.push(word);
  saveTopics(vocabMode, topics);
  input.value = "";
  syncTopicsAfterEdit();
  renderVocab();
  input.focus();
}

function importWords() {
  const ta = document.getElementById("vocab-import-text");
  const lines = ta.value
    .split(/\n/)
    .map((l) => l.replace(/^\s*[-*•▪▪\d]+[.)、\s]\s*/, "").trim())
    .filter(Boolean);
  if (!lines.length) return;
  const topics = loadTopics(vocabMode);
  let added = 0;
  for (const w of lines) {
    if (!topics.includes(w)) {
      topics.push(w);
      added++;
    }
  }
  saveTopics(vocabMode, topics);
  ta.value = "";
  syncTopicsAfterEdit();
  renderVocab();
  const btn = document.getElementById("vocab-import-btn");
  const old = btn.textContent;
  btn.textContent = `Imported ${added}`;
  setTimeout(() => { btn.textContent = old; }, 1400);
}

function restoreTopics() {
  const mode = findMode(vocabMode);
  const current = loadTopics(vocabMode);
  confirmDialog({
    title: "Restore default topics?",
    body: `This resets "${mode.label}" to the built-in topics and replaces your ${current.length} current topics. This can't be undone.`,
    confirmText: "Restore",
    onConfirm: () => {
      saveTopics(vocabMode, defaultTopics(vocabMode));
      syncTopicsAfterEdit();
      renderVocab();
      flashButton("vocab-reset-btn", "Defaults restored");
    },
  });
}

/* LLM 生成词汇提示词 */
function buildLlmPrompt() {
  const mode = findMode(vocabMode);
  const existing = loadTopics(vocabMode);
  const count = clamp(parseInt(document.getElementById("vocab-llm-count").value, 10) || 20, 1, 50);
  const hint = document.getElementById("vocab-llm-hint").value.trim();
  const shown = existing.slice(0, 60);
  const rest = existing.length - shown.length;
  const lines = [
    `You are an expert topic curator. Generate ${count} new topics for the "${mode.label}" niche, to be used for impromptu speaking practice.`,
    "",
    "Requirements:",
    "1. Each topic must be in English and short (usually 1–6 words), suitable for a 1–2 minute impromptu talk;",
    "2. Each must be a real term or concept from this field worth discussing; prefer ones with depth that invite an opinion;",
    "3. Do not repeat anything from the existing topics listed below;",
    hint ? `4. Focus on: ${hint};` : "4. Cover several sub-areas of the field so the list is varied;",
    "5. No numbering, bullets, explanations or examples. Output one topic per line.",
    "",
    "Existing topics (do not repeat):",
    ...shown.map((w) => `· ${w}`),
    ...(rest > 0 ? [`· … (${rest} more not shown)`] : []),
    "",
    "Output the list now, one topic per line:",
  ];
  return lines.join("\n");
}

function renderLlmPrompt() {
  const ta = document.getElementById("vocab-llm-prompt");
  if (ta) ta.value = buildLlmPrompt();
}

async function copyLlmPrompt() {
  const ta = document.getElementById("vocab-llm-prompt");
  const text = ta.value;
  try {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(text);
    } else {
      throw new Error("no clipboard API");
    }
  } catch {
    ta.focus();
    ta.select();
    document.execCommand("copy");
    ta.setSelectionRange(0, 0);
  }
  flashButton("vocab-llm-copy", "Copied ✓");
}

/* 词汇备份:导出 / 导入 JSON */
function exportTopics() {
  const data = { version: 1, exportedAt: new Date().toISOString(), topics: {} };
  for (const m of [...MODES, ...customModes]) {
    data.topics[m.id] = loadTopics(m.id);
  }
  const blob = new Blob([JSON.stringify(data, null, 2)], { type: "application/json" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  const date = new Date().toISOString().slice(0, 10).replace(/-/g, "");
  a.href = url;
  a.download = `unprompted-topics-backup-${date}.json`;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
  flashButton("vocab-export-btn", "Exported ✓");
}

function importTopicsFile(file) {
  const reader = new FileReader();
  reader.onload = () => {
    try {
      const data = JSON.parse(reader.result);
      if (!data || typeof data.topics !== "object") throw new Error("bad format");
      let imported = 0;
      let modes = 0;
      const known = [...MODES, ...customModes].map((m) => m.id);
      for (const [id, list] of Object.entries(data.topics)) {
        if (!known.includes(id) || !Array.isArray(list)) continue;
        const clean = list.map((t) => String(t).trim()).filter(Boolean);
        if (!clean.length) continue;
        saveTopics(id, clean);
        imported += clean.length;
        modes++;
      }
      if (!modes) throw new Error("empty");
      syncTopicsAfterEdit();
      renderVocab();
      confirmDialog({
        title: "Import complete",
        body: `Imported ${imported} topics across ${modes} niches from the file, replacing the matching local lists.`,
        confirmText: "OK",
        onConfirm: () => {},
      });
    } catch {
      confirmDialog({
        title: "Import failed",
        body: "Couldn't read that file. Make sure it's a JSON backup exported from this app.",
        confirmText: "OK",
        onConfirm: () => {},
      });
    }
  };
  reader.readAsText(file);
}

/* 自定义领域:重建选项 */
function rebuildNicheOptions() {
  const menu = document.getElementById("niche-menu");
  const modes = getNicheModes();
  menu.replaceChildren(
    ...modes.map((m, i) =>
      el("div", {
        class: "niche-option",
        role: "option",
        "aria-selected": String(m.id === state.niche),
        tabindex: "-1",
        "data-niche": m.id,
        "data-index": String(i),
      },
        el("span", { class: "niche-emoji", "aria-hidden": "true", text: m.emoji }),
        el("span", { class: "niche-label", text: m.label })
      )
    )
  );
  menu.querySelectorAll(".niche-option").forEach((opt) => {
    opt.addEventListener("click", () => selectNiche(Number(opt.dataset.index)));
  });
}

function rebuildVocabSelect() {
  const sel = document.getElementById("vocab-select");
  sel.replaceChildren(
    ...[...MODES, ...customModes].map((m) => el("option", { value: m.id, text: `${m.emoji} ${m.label}` }))
  );
}

function createCustomNiche() {
  const nameEl = document.getElementById("vocab-new-name");
  const emojiEl = document.getElementById("vocab-new-emoji");
  const name = nameEl.value.trim();
  if (!name) {
    flashButton("vocab-new-create", "Enter a name");
    return;
  }
  const emoji = (emojiEl.value.trim() || "📌").slice(0, 4);
  const mode = { id: "custom-" + Date.now().toString(36), label: name.slice(0, 20), emoji, topics: [] };
  customModes.push(mode);
  saveCustomModes();
  rebuildNicheOptions();
  rebuildVocabSelect();
  vocabMode = mode.id;
  nameEl.value = "";
  emojiEl.value = "";
  document.getElementById("vocab-new-form").hidden = true;
  document.getElementById("vocab-new-niche-btn").hidden = false;
  renderVocab();
  flashButton("vocab-add-btn", "Created. Add topics");
  document.getElementById("vocab-input").focus();
}

function deleteCustomNiche() {
  const mode = findMode(vocabMode);
  confirmDialog({
    title: "Delete this niche?",
    body: `This permanently deletes "${mode.label}" and all its topics. This can't be undone.`,
    confirmText: "Delete",
    onConfirm: () => {
      customModes = customModes.filter((m) => m.id !== vocabMode);
      saveCustomModes();
      try {
        window.localStorage.removeItem(TOPICS_PREFIX + vocabMode);
      } catch {}
      if (state.niche === vocabMode) {
        state.niche = "general";
        pickTopic(loadTopics("general"));
      }
      vocabMode = "general";
      rebuildNicheOptions();
      rebuildVocabSelect();
      renderVocab();
      renderMain();
    },
  });
}

document.getElementById("settings-vocab-btn").addEventListener("click", () => setSettingsView("vocab"));
document.getElementById("vocab-back").addEventListener("click", () => setSettingsView("settings"));
document.getElementById("vocab-select").addEventListener("change", (e) => {
  vocabMode = e.target.value;
  renderVocab();
});
document.getElementById("vocab-add-btn").addEventListener("click", addWord);
document.getElementById("vocab-input").addEventListener("keydown", (e) => {
  if (e.key === "Enter") {
    e.preventDefault();
    addWord();
  }
});
document.getElementById("vocab-import-btn").addEventListener("click", importWords);
document.getElementById("vocab-reset-btn").addEventListener("click", restoreTopics);
document.getElementById("vocab-llm-refresh").addEventListener("click", renderLlmPrompt);
document.getElementById("vocab-llm-copy").addEventListener("click", copyLlmPrompt);
document.getElementById("vocab-llm-count").addEventListener("change", renderLlmPrompt);
document.getElementById("vocab-llm-hint").addEventListener("change", renderLlmPrompt);
document.getElementById("vocab-new-niche-btn").addEventListener("click", () => {
  document.getElementById("vocab-new-form").hidden = false;
  document.getElementById("vocab-new-niche-btn").hidden = true;
  document.getElementById("vocab-new-name").focus();
});
document.getElementById("vocab-new-cancel").addEventListener("click", () => {
  document.getElementById("vocab-new-form").hidden = true;
  document.getElementById("vocab-new-niche-btn").hidden = false;
});
document.getElementById("vocab-new-create").addEventListener("click", createCustomNiche);
document.getElementById("vocab-new-name").addEventListener("keydown", (e) => {
  if (e.key === "Enter") {
    e.preventDefault();
    createCustomNiche();
  }
});
document.getElementById("vocab-del-niche-btn").addEventListener("click", deleteCustomNiche);
document.getElementById("vocab-export-btn").addEventListener("click", exportTopics);
document.getElementById("vocab-import-file-btn").addEventListener("click", () => document.getElementById("vocab-file-input").click());
document.getElementById("vocab-file-input").addEventListener("change", (e) => {
  const file = e.target.files[0];
  if (file) importTopicsFile(file);
  e.target.value = "";
});

/* 焦点陷阱 */
document.addEventListener("keydown", (e) => {
  if (!state.settingsOpen) return;
  if (document.querySelector(".confirm-overlay")) return; // 确认弹窗打开时,交由其处理键盘
  if (e.key === "Escape") {
    e.preventDefault();
    if (vocabViewOpen) {
      setSettingsView("settings");
    } else {
      setSettingsOpen(false);
    }
    return;
  }
  if (e.key !== "Tab") return;
  const focusables = [...settingsPanel.querySelectorAll("a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex='-1'])")]
    .filter((n) => n.tabIndex !== -1);
  if (!focusables.length) return;
  const first = focusables[0];
  const last = focusables[focusables.length - 1];
  if (e.shiftKey && document.activeElement === first) {
    e.preventDefault();
    last.focus();
  } else if (!e.shiftKey && document.activeElement === last) {
    e.preventDefault();
    first.focus();
  }
});

/* ------------------------- 错误处理 ------------------------- */

function showErrorScreen() {
  document.getElementById("root").replaceChildren(
    el("div", { class: "error-screen", role: "alert" },
      el("p", { class: "error-screen-mark", text: "Unprompted" }),
      el("h1", { class: "error-screen-title", text: "Something went wrong" }),
      el("p", { class: "error-screen-body", text: "Refresh to keep practicing. Your timer settings are kept." }),
      el("button", { type: "button", class: "btn primary", onclick: () => location.reload(), text: "Try again" })
    )
  );
}

window.addEventListener("error", showErrorScreen);
window.addEventListener("unhandledrejection", showErrorScreen);

