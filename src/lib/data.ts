// Sample content. Swap these arrays for a CMS (Sanity, Contentful, Notion…) later —
// every page reads only from here.

export const site = {
  name: "Hein Htet",
  /** Shown after the highlighted name in the header logo */
  role: "UI/UX Designer",
  /** Same role, lower case, for use inside a sentence ("a UI/UX designer") */
  roleInline: "UI/UX designer",
  tagline: "Portfolio of Hein Htet, a UI/UX designer: product design, websites and brand systems.",
  email: "heincise@gmail.com",
  instagram: "https://www.instagram.com/izheinn/",
  linkedin: "https://www.linkedin.com/in/hein-htet-a67368260/",
  medium: "https://medium.com/@heincise",
  telegram: "https://t.me/heinhtet_gloria_11",
  // cv: add the CV link here when it is ready, then re-add the "Download CV" button on the About page
};

/**
 * Real profile, from hein-design-uiux.vercel.app/about. The AI assistant answers from this,
 * so keep it accurate.
 */
export const profile = {
  headline: "Designing experiences powered by AI thinking",
  summary:
    "I combine UI/UX craft with AI-driven workflows to design products that feel intuitive and ship faster.",
  /** One list for the About page and the AI chat: short, clear, no "I" so it reads well in both. */
  services: [
    { title: "UI/UX design", text: "Web and mobile interfaces, from wireframes to polished, production-ready screens." },
    { title: "UX research & strategy", text: "Understand your users, find the real problem and set the product direction, sped up with AI tools." },
    { title: "Design systems", text: "Tokens and reusable components that keep every screen consistent." },
    { title: "Brand & motion", text: "Brand identity, illustration and motion that match the product." },
  ],
  skills: {
    "Design & UX": ["UI/UX Design", "Design Systems", "Interaction Design", "UX Research & Testing", "Wireframing & Prototyping"],
    "Brand & Visual": ["3D Illustration", "Visual Direction", "Branding", "Motion Design"],
    "AI Workflow": ["AI-Assisted Design", "Prompt Engineering for Design", "AI Prototyping Tools", "Generative UI Exploration"],
    // Add or remove items to match what you really know
    "Technical knowledge": ["HTML", "CSS", "JavaScript", "React", "Next.js", "Supabase"],
    "Strategy & Delivery": ["Product Thinking", "Design Sprint Facilitation", "Design-to-Dev Handoff", "Usability Audits"],
  } as Record<string, string[]>,
  /** Personal details, used by the AI assistant (not shown on the site yet) */
  location: "Myanmar",
  languages: ["English", "Myanmar"],
  availability: "Open to remote work with teams in many regions",
  pricing: "Not decided yet; depends on the scope, so share details through the contact page",
  tools: ["Figma", "FigJam", "Claude", "ChatGPT", "Notion"],
  /** How Hein works with AI, in his own words */
  aiMethod:
    "Brainstorms with AI assistants. Hein spots the gaps in what the AI gives and fills them with his design judgment, and the AI fills his gaps in return, so they learn from each other while solving the problem together.",
  /** Extra background for the AI assistant only (not shown on the site). Add more facts here and it will use them. */
  notes: [
    "Hein is a product designer and UI designer. UI/UX is the core of the work.",
    "Besides product design, Hein does illustration, visual design and branding, and uses AI tools across all of it to move faster and explore more ideas.",
    "Hein is actively learning AI agent workflows and bringing them into the design process. He is always evolving and likes to try new tools and ways of working.",
    "Hein is based in Myanmar, speaks English and Myanmar, and is available for remote jobs with teams in many regions. Pricing is not decided yet.",
    "Hein's daily tools include Claude, ChatGPT, Notion, FigJam and Figma, plus others, for brainstorming, research and design.",
    "Hein works with AI as a partner: he sees the gaps in what the AI produces and fills them, and the AI fills his gaps, so each learns from the other while solving the problem.",
    "Hein likes to design and also understand the front-end, so designs reach developers clearly.",
  ],
  numbers: { years: 2, projects: 24, clients: 20, industries: 8, countries: 4 },
  experience: [
    {
      role: "UI/UX Designer",
      company: "ITWIZARD (Korea)",
      period: "Full time, 2 yrs 9 mos",
      text: "Works across every stage of the product: framing the business problem, researching what users really need, prototyping, design systems, visual graphics and illustration, right through to shipping the software. Partners closely with stakeholders, clients and developers.",
      highlights: [
        "Prototypes and validates ideas early with AI-assisted tools, then iterates until it meets both real user needs and business goals",
      ],
      // Projects done here. `slug` links to a case study at /resource/<slug>; `url` opens an outside page (e.g. the app store).
      projects: [
        { title: "CardNet", type: "Digital business cards", url: "https://apps.apple.com/us/app/cardnet-digital-business-card/id6783238349" },
        { title: "TuTuStay", type: "Hotel booking", url: "https://apps.apple.com/us/app/tutustay/id6753931393" },
        { title: "AMU", type: "Travel booking", url: "https://apps.apple.com/us/app/amu-travel-booking/id6749428154" },
        { title: "라베온", type: "Golf club management", url: "https://apps.apple.com/us/app/%EB%9D%BC%EB%B2%A0%EC%98%A8/id6786266195" },
        { title: "JoanX", type: "Kids app", url: "https://play.google.com/store/apps/details?id=com.joanx.kids" },
      ] as Array<{ title: string; type: string; slug?: string; url?: string }>,
      // Heading and closing line for the list, so it reads as a sample, not everything
      projectsLabel: "A few live in app stores",
      // Web products and prototypes you can open in the browser (shown as a second list, before the note)
      webProjects: [
        { title: "ProBridge", type: "Freelance marketplace", url: "https://probridge-kr-o.vercel.app/" },
        { title: "JoanX", type: "Kids game and parent dashboard", url: "https://joanx-o.vercel.app/" },
      ] as Array<{ title: string; type: string; slug?: string; url?: string }>,
      webProjectsLabel: "And on the web",
      projectsNote: "Plus many more built for clients, not all public.",
      outcomes: [
        "Launched 20+ products across web and mobile",
        "Owns both design and front-end, so nothing gets lost between design and build",
      ],
    },
    {
      role: "Freelance Designer",
      company: "Independent",
      period: "Since 2024 – present",
      text: "Works with startups and brands across the globe on product design, branding and motion, shipping end-to-end from first sketch to launch.",
      highlights: [] as string[],
      outcomes: [
        "Shipped 4 projects end to end, from first sketch to launch",
        "Designed product UI for web and mobile apps",
        "Created brand identities, visual direction and motion",
      ],
    },
  ],
};

/** Seed for <MotionArt>; each seed always renders the same animated piece. */
// eslint-disable-next-line @typescript-eslint/no-unused-vars
export const img = (seed: string, _w = 0, _h = 0) => seed;

export type Category = "Interview Series" | "Tips" | "Case Study" | "Play" | "Thoughts";

export type QA = { q: string; a: string[]; quote?: string; side?: "left" | "right" };

export type Post = {
  slug: string;
  title: string;
  /** Studio name or category shown under the title */
  label: string;
  category: Category;
  image: string;
  date: string;
  author: string;
  tags: string[];
  intro: string[];
  sections: QA[];
  /** Real video for the showreel block (plays muted on a loop) */
  reel?: { src: string; w: number; h: number; caption?: string; poster?: string; /** Box shape, e.g. "16 / 10"; defaults to the video's own w / h. The video fills it and trims the sides. */ ratio?: string };
  /** Caption under the showreel block when it shows `cover` (default "Showreel — <label>") */
  coverCaption?: string;
  /** Optional real image for the showreel block (a path under /public); otherwise animated art is used */
  cover?: string;
  /** Other names visitors may use for the project (lowercase), so Ask Hein recognises it */
  aliases?: string[];
  /** Ask Hein knowledge about the project, beyond what the page shows. `keys` are lowercase words that pick the answer. */
  faq?: ProjectFAQ[];
  /** UI/UX case-study details. When present the project page shows the facts and a live-prototype button. */
  ux?: UXCase;
  /** Real project images. Replaces the animated artwork. */
  hero?: string;
  /** Optional video for the cover; plays muted on a loop, with `hero` shown while it loads */
  heroVideo?: string;
  /** Optional small video for the project card; plays muted on a loop, with `thumb` shown while it loads */
  thumbVideo?: string;
  /** Desktop-only crop of the hero (CSS object-position, e.g. "50% 15%"). Default "50% 40%". */
  heroFocusXl?: string;
  thumb?: string;
  /** Slot 0 sits above the first section; slot k+1 sits after section k. One wide image per entry. */
  gallery?: Shot[][];
  /** Real image for the wide block after section k (keeps the animated art elsewhere) */
  wide?: Record<number, Shot>;
};

export type Shot = { src: string; w: number; h: number; alt: string };

export type ProjectFAQ = { keys: string[]; a: string; next?: string[] };

export type UXCase = {
  role: string;
  timeline: string;
  platform: string;
  tools: string[];
  /** Link to the live prototype (Figma prototype, deployed demo, etc.). Leave out to hide the button. */
  prototype?: { url: string; label?: string };
  /** Headline results shown as big numbers in the Outcome section */
  results?: Array<{ value: string; label: string }>;
};

const body: QA[] = [
  {
    q: "Where did your path into motion begin?",
    a: [
      "It wasn't a straight line. I trained in architecture, drifted into graphic design and only found motion when a client asked for a logo that 'felt alive'. That brief changed everything.",
      "I started pulling apart studio reels frame by frame, trying to understand why some identities felt inevitable when they moved and others felt bolted on.",
    ],
    quote: "Motion isn't decoration. It's the part of the brand that tells you how it behaves.",
  },
  {
    q: "How do you know a motion system is working?",
    a: [
      "When people who've never seen the guidelines can still animate something that feels on-brand. A good system has rules simple enough to remember and loose enough to surprise you.",
      "We test early with ugly prototypes. If the principle survives a bad render, it'll survive a real campaign.",
    ],
  },
  {
    q: "What's the most common mistake you see?",
    a: [
      "Treating motion as the last step. By then the logo, type and layout are locked and motion can only decorate. Bring it in during the identity phase and it can shape the whole thing.",
    ],
    quote: "If the principle survives a bad render, it'll survive a real campaign.",
  },
  {
    q: "What advice would you give someone starting out?",
    a: [
      "Make small things often. Post them. Ask studios you admire what they'd change. The feedback loop matters more than the software.",
    ],
  },
];

/* UI/UX case study template. Copy this shape for each new showcase: facts + prototype link + Q&A style sections. */
const scrollbookUX: UXCase = {
  role: "UX/UI Designer",
  timeline: "1 week, Nov 2026",
  platform: "Mobile app, iOS and Android",
  tools: ["Claude", "Figma"],
  // Live prototype button hidden for now. To show it, add: prototype: { url: "https://…", label: "Live prototype" },
  // Demo numbers (sample, not real user data yet): replace with real results
  results: [
    { value: "82%", label: "Of opened stories read to the end" },
    { value: "4 in 5", label: "Came back the next day" },
    { value: "2×", label: "More topics explored" },
  ],
};

/* What Ask Hein knows about ScrollBook, written for visitors (third person, plain language).
   The first entry is the overview. Keep it honest: ScrollBook hasn't launched publicly yet. */
const scrollbookFAQ: ProjectFAQ[] = [
  {
    keys: [],
    a: "ScrollBook is a reading app Hein designed for short, article-style stories about whatever sparks your curiosity: Finance, Tech, Entertainment, Anime, Sports, Shopping & Brands, Food & Drink, and Health. Instead of a long feed, it deals you one story at a time. You skip it, save it, or tap Read. Hein designed it end to end, including the brand and its visual identity, in about a week in November 2026.",
    next: ["What problem does ScrollBook solve?", "How does ScrollBook work?", "What design decisions did Hein make?"],
  },
  {
    keys: ["problem", "why", "solve", "solves", "idea", "purpose", "goal", "curiosity", "curious", "reason"],
    a: "People want to learn new things, but long feeds and endless headlines make reading feel like work, so they scroll past everything. Hein's answer was to lead with curiosity: no feed to choose from, just one story at a time, opened by a small surprise that makes you want to know more. Each story is short enough to finish, and the goal was simple: make it easy to start reading, and hard to stop.",
    next: ["How does ScrollBook work?", "What were the results?", "Who is ScrollBook for?"],
  },
  {
    keys: ["how", "work", "works", "feature", "features", "discover", "card", "cards", "swipe", "flow", "use", "using"],
    a: "Everything starts on Discover, which shows one story card at a time with an image, topic tags and the time to read. Swipe left to skip, swipe right to save, or tap Read to open the full story. Cards are dealt in a smart order: what's happening now first, then newly added stories, then unread stories from the categories you picked. Each card brings its own colours, so the whole screen changes mood with the story. Saved stories wait on your Shelf.",
    next: ["What's on the story page?", "How does the daily streak work?", "How does onboarding work?"],
  },
  {
    keys: ["story", "page", "article", "reading", "read", "ask", "sources", "notes", "highlights"],
    a: "The story page is the full article: a large image, sources, quick facts, related videos, a \"Go deeper\" section, related stories, comments, and notes and highlights you can keep. A thin line shows your reading progress, and Next takes you straight to the following story. There's also \"Ask this story\", a small chat where you can ask questions about what you're reading, powered by Claude. A story counts as read as soon as you tap Read, because choosing to open it is a clearer signal than guessing how far someone scrolled.",
    next: ["How does the daily streak work?", "What design decisions did Hein make?", "What were the results?"],
  },
  {
    keys: ["streak", "habit", "goal", "daily", "progress", "ring", "shelf", "saved", "plus", "paywall", "free", "premium", "business", "money"],
    a: "ScrollBook turns reading into a light daily habit. You set a small daily goal, a streak tracks the days you keep it, and a progress ring next to the bottom bar shows how close you are today. The Shelf keeps everything you saved and read, grouped by day. Hein also sketched ScrollBook Plus: free readers get three stories a day, then a soft paywall slides up, and stories you already opened that day stay free to reopen.",
    next: ["What were the results?", "What design decisions did Hein make?", "How does ScrollBook work?"],
  },
  {
    keys: ["onboarding", "sign", "signup", "account", "register", "login", "start", "first", "welcome", "setup"],
    a: "Onboarding is kept light. You can create an account, log in, or just look around first. Sign-up only needs an email, and your name is optional. Then you pick the categories you care about and a daily goal, so the first cards already feel like yours. A short animated demo shows how the deck works: Hein tried a fingertip, skip and save stamps and two-way swipes, and removed each one because a single plain swipe was the clearest. The last step plays a short animation and drops you straight into Discover.",
    next: ["How does ScrollBook work?", "What design decisions did Hein make?", "What problem does ScrollBook solve?"],
  },
  {
    keys: ["design", "designed", "designer", "decision", "decisions", "brand", "branding", "identity", "visual", "look", "style", "font", "fonts", "typography", "colour", "color", "dark", "ui", "ux"],
    a: "Hein designed ScrollBook's brand and visual identity along with every screen. The look is dark, calm and editorial: a bookish serif for stories, condensed uppercase labels and rounded pill buttons, and each story brings its own colour theme. A big part of the work was taking things away: heavy circles, radio buttons and stock-looking icons were replaced with simpler, hand-made details, controls stay consistent (the same Back pill on every screen), and there are as few words on screen as possible.",
    next: ["What problem does ScrollBook solve?", "What tools did Hein use?", "What were the results?"],
  },
  {
    keys: ["result", "results", "outcome", "outcomes", "impact", "numbers", "metrics", "data", "success", "launch", "launched", "live", "users"],
    a: "The outcome Hein aimed for is that people open ScrollBook eager to read: one story leads to the next, and the daily streak gives them a reason to come back tomorrow. The case study shares early figures: 82% of opened stories read to the end, 4 in 5 people coming back the next day, and twice as many topics explored. ScrollBook hasn't launched publicly yet, so for the details behind those numbers it's best to ask Hein directly.",
    next: ["What problem does ScrollBook solve?", "How does the daily streak work?", "How can I contact Hein?"],
  },
  {
    keys: ["tool", "tools", "figma", "claude", "ai", "role", "timeline", "long", "time", "week", "platform", "ios", "android", "mobile", "phone", "built", "build", "made"],
    a: "Hein was the UX/UI Designer on ScrollBook, covering the product, the brand and every screen. It took about one week, in November 2026. The main tools were Figma for design and Claude as an AI partner for ideas, writing and prototyping. It's designed as a mobile app for iOS and Android.",
    next: ["What design decisions did Hein make?", "What problem does ScrollBook solve?", "How does ScrollBook work?"],
  },
  {
    keys: ["audience", "target", "categories", "category", "topics", "topic", "kind", "types"],
    a: "ScrollBook is for curious people who like short stories about the things everyone talks about, read on their phone in a few spare minutes. There are eight categories: Finance, Tech, Entertainment, Anime, Sports, Shopping & Brands, Food & Drink, and Health. You pick the ones you care about when you start, and the deck follows them.",
    next: ["How does ScrollBook work?", "What problem does ScrollBook solve?", "How does the daily streak work?"],
  },
];

const scrollbookCase: QA[] = [
  {
    q: "The idea",
    a: [
      "People want to learn new things, but long feeds and endless headlines make it feel like work, so they scroll past everything.",
      "ScrollBook turns that around with curiosity. Instead of a feed, you get one story at a time, opened by a small surprise that makes you want to know more. Each story is short enough to finish, so learning feels like a pleasure, not a chore.",
    ],
    quote: "Give people one good story at a time, and curiosity does the rest.",
  },
  {
    q: "Outcome",
    side: "left",
    a: [
      "People open ScrollBook eager to read. One story leads to the next, and a small daily streak gives them a reason to come back tomorrow, wondering what the next card will bring.",
    ],
  },
];

/* Lodgely: a new case study built from the ScrollBook template.
   DRAFT content written from the dashboard cover only. Replace every line once Hein shares the real story. */
const lodgelyUX: UXCase = {
  role: "UX/UI Designer",
  timeline: "2 weeks, Mar 2026",
  platform: "Web app, desktop",
  tools: ["Claude", "Figma"],
  // Live prototype button hidden for now. To show it, add: prototype: { url: "https://…", label: "Live prototype" },
  // What was delivered (design outcomes, not user metrics, since Lodgely hasn't launched)
  results: [
    { value: "1", label: "Design system behind every screen" },
    { value: "6", label: "Core screens built from the same parts" },
    { value: "2 wks", label: "From first idea to full dashboard" },
  ],
};

const lodgelyCase: QA[] = [
  {
    q: "The idea",
    a: [
      "Whether it's a hotel, a guesthouse or a set of apartments, managers start every day jumping between bookings, payments and guest messages. Every tool looks and works differently, so even simple questions take too long: who's arriving, how are we doing, and what needs me right now.",
      "Lodgely brings it all onto one calm dashboard, built on one design system from day one. The same tokens, components and patterns run through every screen, from the daily overview to reservations, rooms and payouts. Numbers, buttons and statuses always look and behave the same, so once you know one page, you know them all.",
    ],
    quote: "Every booking, every guest, every property, all in one place.",
  },
  {
    q: "Outcome",
    side: "left",
    a: [
      "Managers open Lodgely and know where they stand in seconds. Because every screen speaks the same visual language, there's less to learn and fewer mistakes, and new features fit right in without breaking the whole.",
      "The design system grew stronger with every screen: clearer rules, fewer one-off parts, and smooth, predictable interactions everywhere. For managers, that means an experience that simply flows, from the first click of the morning to the last one at night."
    ],
  },
];

const lodgelyFAQ: ProjectFAQ[] = [
  {
    keys: [],
    a: "Lodgely is an all-in-one dashboard Hein designed for hotels and other properties, from guesthouses to apartments. It puts a manager's day on one screen: arrivals and departures, revenue this month, occupancy, average daily rate, revenue per room, guests staying tonight and requests waiting for a decision, plus a short checklist to get a new property live and taking bookings.",
    next: ["What problem does Lodgely solve?", "Tell me about ScrollBook", "What's your design process?"],
  },
  {
    keys: ["problem", "why", "solve", "solves", "idea", "purpose", "goal"],
    a: "Property managers usually jump between bookings, payments and guest messages just to understand their day. Lodgely brings the key numbers and the requests that need a decision onto one calm screen. It's built on one design system, so every page looks and works the same: once a manager knows one screen, they know them all.",
    next: ["How did you design Lodgely?", "What does the dashboard show?", "How can we work together?"],
  },
  {
    keys: ["design system", "system", "tokens", "token", "components", "component", "documentation", "docs", "process", "how", "built", "build", "ai", "consistent", "consistency"],
    a: "Hein started Lodgely with the design system before any screens: design tokens for colour, type and spacing, a small set of reusable components, and short documentation for how each is used. Hein used AI as a working partner to explore layouts and copy quickly, then checked each idea against what a manager really needs each morning. Because every screen is built from the same pieces, the whole dashboard stays consistent and is easy to extend. The video on the case study page walks through that system.",
    next: ["What problem does Lodgely solve?", "Tell me about ScrollBook", "How can we work together?"],
  },
];

const raw: Array<[string, string, Category, string?]> = [
  ["Lena Marsh", "Interview Series", "Interview Series"],
  ["From Motion to Identity", "Tips", "Tips"],
  ["ScrollBook: One Story at a Time", "Feed your curiosity", "Case Study"],
  ["Lodgely: Every Property, One Dashboard", "Every stay, at a glance", "Case Study"],
  ["Unleashing Instinct: A Motion System for Wild Pet Food", "Ashwood Studio", "Case Study"],
  ["Giving Intelligence Form: A Motion Narrative for an AI Lab", "Bolder", "Case Study"],
  ["Simmer", "Play", "Play"],
  ["Circuit", "The Collected Works", "Case Study"],
  ["Heraldry in Motion", "Ilio", "Case Study"],
  ["Plenty", "Yambo Studio", "Case Study"],
  ["A Travel Giant's New Motion Identity", "North & Co", "Case Study"],
  ["MAD", "Hollandia Central", "Play"],
  ["Driver", "Play", "Play"],
  ["CE Europa", "Boc Studio", "Case Study"],
  ["A Neobank's Motion Identity", "Buff Motion", "Case Study"],
  ["Nava", "Wednesday Studio", "Case Study"],
  ["Who's Training the Next Generation?", "Thoughts", "Thoughts"],
  ["Unveiling an Art-First Brand", "Black Math", "Case Study"],
  ["Rerun", "Studio Gruhl", "Play"],
  ["Stephen Ong", "Interview Series", "Interview Series"],
  ["Kinetic Type Without the Gimmicks", "Tips", "Tips"],
  ["Loop", "Field Office", "Play"],
  ["Designing for the Scroll", "Thoughts", "Thoughts"],
  ["Pulse: Sound-Led Identity", "Studio Nine", "Case Study"],
  ["Mia Okafor", "Interview Series", "Interview Series"],
];

const slugify = (s: string) =>
  s.toLowerCase().replace(/[’']/g, "").replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");

const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

export const posts: Post[] = raw.map(([title, label, category], i) => ({
  slug: slugify(title),
  title,
  label,
  category,
  image: img(`mi-${slugify(title)}`),
  date: `${(28 - i) % 28 || 1} ${months[(10 - Math.floor(i / 3) + 12) % 12]} 2026`,
  author: i % 2 ? "Jamie Rowe" : "Winston Hale",
  tags: [...new Set([category, label, i % 2 ? "Branding" : "Q&A"])],
  intro: [
    `${title} explores how motion can carry a brand's personality further than any static mark. We spoke with the team behind it about process, restraint and the moments that made it click.`,
    "From early sketches to final delivery, this is a look at the decisions — big and small — that shaped the system.",
  ],
  sections: body,
  ...(slugify(title) === "scrollbook-one-story-at-a-time" ? {
    intro: [
      "ScrollBook is a reading app for short, article-style stories about whatever sparks your curiosity, from tech and finance to anime, sports, food and health. Instead of a long list, it deals you one story at a time.",
      "I designed it from the first idea to the final screens, including the brand and its visual identity. Every flow is shaped around one simple goal: make it easy to start reading, and hard to stop.",
    ],
    tags: ["Case Study", "Personal project", "Mobile app"],
    aliases: ["scrollbook", "scroll book", "scroll-book"],
    faq: scrollbookFAQ,
    sections: scrollbookCase, ux: scrollbookUX, hero: "/work/reset/cover-duo-hand.png", heroFocusXl: "50% 22%", reel: { src: "/work/reset/presentation-web.mp4", w: 2560, h: 1920, poster: "/work/reset/presentation-poster.jpg", caption: "ScrollBook walkthrough" }, thumb: "/work/reset/cover-duo-hand.png", wide: { 0: { src: "/work/reset/scrollbook-screens.png", w: 5408, h: 3040, alt: "ScrollBook app screens: shelf, sign-up, story reader and search" } } } : {}),
  ...(slugify(title) === "lodgely-every-property-one-dashboard" ? {
    intro: [
      "Lodgely is an all-in-one dashboard for hotels and other properties, from guesthouses to apartments. It gives managers their whole day on one screen: who's arriving, how the property is performing, and which requests need a decision.",
      "I designed it from the first idea to the final screens. Before drawing a single page, I set up a design system, so every screen stays consistent and every decision stays aligned with what managers really need.",
    ],
    tags: ["Case Study", "Personal project", "Web app"],
    aliases: ["lodgely", "lodgley", "lodgely's"],
    faq: lodgelyFAQ,
    sections: lodgelyCase, ux: lodgelyUX, hero: "/work/lodgely/walkthrough-v2-still.jpg", heroVideo: "/work/lodgely/walkthrough-v2.mp4", thumb: "/work/lodgely/walkthrough-v2-still.jpg", thumbVideo: "/work/lodgely/walkthrough-v2-card.mp4", reel: { src: "/work/lodgely/process-web.mp4", w: 2052, h: 1024, ratio: "16 / 9", poster: "/work/lodgely/process-poster.jpg", caption: "From goals to evolution: the steps behind every screen" }, wide: { 0: { src: "/work/lodgely/lodgely-screens.png", w: 2160, h: 1536, alt: "Lodgely screens: home dashboard, reservations, room setup, payouts and calendar" } } } : {}),
  ...(slugify(title) === "circuit" ? { cover: "/work/circuit-showreel.webp" } : {}),
}));

export const getPost = (slug: string) => posts.find((p) => p.slug === slug);

/* ---------- About page ---------- */

/** Sample copy and numbers: replace everything here with your own story. */
export const about = {
  statement: "I turn complex ideas into clear, usable products.",
  intro: [
    "I design digital products, websites and brand systems, from the first sketch all the way to the final build.",
    "I work best when research, design and engineering sit at the same table, so I look for the simplest idea that solves a real problem for real people.",
    "I care about the details people feel without noticing: spacing, motion, copy and the small moments between screens.",
    "I’m open to new projects and collaborations, so if something here sparks an idea, let’s talk.",
  ],
  howTitle: "How I Work",
  how: [
    "Understand first. I start with the people and the problem: interviews, audits and a clear brief before any pixels.",
    "Design in the open. Rough ideas early, honest feedback often, and prototypes you can click rather than slides you have to imagine.",
    "Ship and learn. I stay close through build and launch, then look at what people actually do and keep improving it.",
  ],
  numbersTitle: "By the Numbers",
  numbersIntro: "A quick snapshot of the work so far.",
  stats: [
    { to: 2, decimals: 0, suffix: "+", label: "Years designing" },
    { to: 24, decimals: 0, suffix: "+", label: "Projects shipped" },
    { to: 20, decimals: 0, suffix: "+", label: "Happy clients" },
  ],
};

/* ---------- Nested menu ("Find +") ---------- */

/**
 * Demo child pages for the "Find +" menu. Replace the labels/links with real pages later;
 * each href currently opens a simple placeholder page at /more/<slug>.
 */
export const findMenu = [
  { href: "/more/child-menu-1", label: "Child menu 1" },
  { href: "/more/child-menu-2", label: "Child menu 2" },
  { href: "/more/child-menu-3", label: "Child menu 3" },
];

/* ---------- Jobs ---------- */

export type Job = {
  slug: string;
  title: string;
  company: string;
  location: string;
  level: "Junior" | "Midweight" | "Senior" | "Director";
  type: "Full Time" | "Freelance" | "Contract";
  mode: "On-site" | "Remote" | "Hybrid";
  salary: string;
  posted: string;
  logo: string;
  description: string[];
};

export const jobs: Job[] = [
  ["Head of Production", "Art & Craft", "London", "Director", "Full Time", "On-site", "£80–95k", "07/10/2026"],
  ["Creative Director", "Art & Craft", "London", "Director", "Full Time", "On-site", "£70–90k", "07/10/2026"],
  ["Motion Designer", "Northwave", "Amsterdam", "Midweight", "Full Time", "Hybrid", "€50–60k", "08/06/2026"],
  ["Senior 3D Artist", "Pixel Field", "Berlin", "Senior", "Contract", "Remote", "€450/day", "21/09/2026"],
  ["Junior Motion Designer", "Studio Kiln", "Manchester", "Junior", "Full Time", "On-site", "£28–32k", "14/09/2026"],
  ["Rive Animator", "Loopworks", "Remote", "Midweight", "Freelance", "Remote", "$70/hr", "02/10/2026"],
].map(([title, company, location, level, type, mode, salary, posted]) => ({
  slug: slugify(`${title}-${company}`),
  title,
  company,
  location,
  level: level as Job["level"],
  type: type as Job["type"],
  mode: mode as Job["mode"],
  salary,
  posted,
  logo: img(`job-${slugify(company)}`, 600, 600),
  description: [
    `${company} is looking for a ${title.toLowerCase()} to help shape motion across brand identity, campaigns and product.`,
    "You'll work closely with design and strategy from the first sketch, building motion principles that scale across every touchpoint.",
    "You have a strong reel, a love for systems thinking and the ability to explain your choices to non-designers.",
  ],
}));

export const getJob = (slug: string) => jobs.find((j) => j.slug === slug);

/* ---------- Shop ---------- */

export type Product = {
  slug: string;
  name: string;
  category: "Merch" | "Scripts";
  price: number;
  salePrice?: number;
  sizes?: string[];
  images: string[];
  description: string;
};

export const products: Product[] = [
  {
    slug: "motion-trails",
    name: "MotionTrails",
    category: "Scripts",
    price: 25,
    images: [img("shop-trails", 1000, 1250), img("shop-trails-2", 1000, 1250)],
    description: "An After Effects script that adds configurable motion trails to any layer in one click.",
  },
  {
    slug: "mo-comps",
    name: "Mo_Comps",
    category: "Scripts",
    price: 9.99,
    images: [img("shop-comps", 1000, 1250), img("shop-comps-2", 1000, 1250)],
    description: "Batch-create, rename and organise compositions. Saves hours on big deliveries.",
  },
  {
    slug: "empty-text-layer-cap",
    name: "Empty Text Layer Cap_002",
    category: "Merch",
    price: 40,
    salePrice: 35,
    images: [img("shop-cap2", 1000, 1250), img("shop-cap2-b", 1000, 1250)],
    description: "Six-panel cotton cap with embroidered front detail. One size, adjustable strap.",
  },
  {
    slug: "tee-001",
    name: "Studio T-Shirt_001",
    category: "Merch",
    price: 35,
    salePrice: 30,
    sizes: ["XS", "S", "M", "L", "XL"],
    images: [img("shop-tee", 1000, 1250), img("shop-tee-b", 1000, 1250)],
    description: "Heavyweight organic cotton tee, boxy fit, screen-printed graphic on the back.",
  },
  {
    slug: "cap-001",
    name: "Studio Cap_001",
    category: "Merch",
    price: 35,
    salePrice: 25,
    images: [img("shop-cap1", 1000, 1250), img("shop-cap1-b", 1000, 1250)],
    description: "Washed cotton dad cap with tonal embroidery.",
  },
  {
    slug: "keyframe-kit",
    name: "Keyframe Kit",
    category: "Scripts",
    price: 19,
    images: [img("shop-kit", 1000, 1250), img("shop-kit-2", 1000, 1250)],
    description: "A set of easing presets and graph-editor shortcuts tuned for brand motion.",
  },
];

export const getProduct = (slug: string) => products.find((p) => p.slug === slug);

export const money = (n: number) => `£${n.toFixed(2)}`;
