/**
 * KEYSTONE — content deck
 * ---------------------------------------------------------------------------
 * Every string on the page lives here so copy edits never touch components.
 * Brand assumption (stated in BUILD_SUMMARY.md): Keystone is a B2B SaaS
 * "project intelligence" platform for commercial construction teams.
 */

export const brand = {
  name: "Keystone",
  tagline: "Project intelligence for modern builders",
  legalName: "Keystone Construction Software, Inc.",
  est: "Est. 2019 — built on real jobsites",
  offices: ["Vancouver", "Bogotá", "London", "Singapore"],
};

/* ------------------------------------------------------------------ nav -- */
export const navLinks = [
  { label: "Product", href: "#product" },
  { label: "Method", href: "#method" },
  { label: "Results", href: "#results" },
  { label: "Pricing", href: "#pricing" },
  { label: "FAQ", href: "#faq" },
] as const;

/* ----------------------------------------------------------------- hero -- */
export const hero = {
  badge: "Schedule Guard AI — flags slips up to 3 weeks early",
  title: ["Build with certainty.", "Finish with margin."],
  lede: "Keystone turns scattered field data into one live picture of every project. Schedules, subs, budgets and risk — from the trailer to the boardroom, in real time.",
  ctaPrimary: "Start a free pilot",
  ctaSecondary: "Watch the 3-min field demo",
  proof: {
    avatars: ["ME", "DF", "PR", "TO"],
    text: "Trusted by 2,300+ project teams",
    rating: "4.9/5 on G2",
  },
  panel: {
    liveLabel: "SITE 47 · MERIDIAN TOWER",
    caption: "Digital twin — 24,000 scan points, refreshed hourly",
    posterLabel: "ASSET-02 · Live site twin (React Three Fiber)",
  },
  edgeNote: "EST. 2019 — BUILT ON REAL JOBSITES",
};

/* ------------------------------------------------------------ logo bar -- */
export const logoBar = {
  caption: "Keeping 4,200+ active sites in sync — high-rise to highway",
  logos: [
    { mark: "crane", name: "Hartwell Builders" },
    { mark: "hammer", name: "Vancouver Infra" },
    { mark: "anvil", name: "Grupo Andino" },
    { mark: "ruler", name: "Sitwell & Co" },
    { mark: "truck", name: "Northstar GC" },
    { mark: "mixer", name: "Apex Civil" },
    { mark: "mountain", name: "Baumgarten AG" },
    { mark: "building", name: "Meridian JV" },
  ] as const,
};

/* ------------------------------------------------------------- features -- */
export const features = {
  eyebrow: "The platform",
  title: "Everything the trailer never had.",
  lede: "One platform replaces the spreadsheet stack, the binder and the 6 PM phone calls — without asking your supers to learn software.",
  cells: [
    {
      icon: "robot",
      title: "Schedule Guard AI",
      copy: "Every slip, three weeks early. Keystone watches float, crew output and weather against the master schedule, and flags a risk the moment it becomes one — not the day it bites.",
    },
    {
      icon: "clipboard",
      title: "Field-first daily logs",
      copy: "Progress, photos and quantities logged in 30 seconds from a phone. The 5 PM report writes itself.",
    },
    {
      icon: "message",
      title: "Sub coordination",
      copy: "RFIs, submittals and punch lists in one channel. Every trade sees the same status, at the same time.",
    },
    {
      icon: "wallet",
      title: "Budget pulse",
      copy: "Actuals tracked against the estimate, line by line. No month-end surprises — no margin leakage.",
      dark: true,
    },
    {
      icon: "file",
      title: "Versioned drawings",
      copy: "Every drawing and spec revisioned and distributed. Nobody works from an outdated set, ever.",
    },
    {
      icon: "smartphone",
      title: "Offline field mode",
      copy: "Log from the deepest footing. It syncs the moment you see bars — nothing queued, nothing lost.",
    },
  ] as const,
};

/* ------------------------------------------------------------ showcase -- */
export const showcase = {
  eyebrow: "The field board",
  title: "From the trailer to the boardroom.",
  lede: "One live board the whole team reads at a glance — and acts on before the day is out.",
  kpis: [
    { label: "Schedule health", value: "94%", trend: "+6 pts", tone: "clay" },
    { label: "Budget spent", value: "68%", trend: "on plan", tone: "brass" },
    { label: "RFIs open", value: "6", trend: "−4 this wk", tone: "bone" },
    { label: "Subs on site", value: "12", trend: "of 14", tone: "bone" },
  ],
  chartCaption: "Weeks 10–24 · actual vs. plan",
  siteChips: ["Crane 2 · hoisting", "Level 4 · slab pour", "N. façade · glazing"],
  cards: [
    {
      icon: "invoice",
      tone: "clay",
      title: "Change order #118 approved",
      meta: "+$42,800 · signed in 41 min",
    },
    {
      icon: "message",
      tone: "brass",
      title: "RFI #1284 answered",
      meta: "3h 12m — 9× faster than baseline",
    },
  ],
  url: "app.keystone.build/sites/meridian-tower",
};

/* --------------------------------------------------------- how it works -- */
export const howItWorks = {
  eyebrow: "The method",
  title: "Live in a week. Not a quarter.",
  lede: "No rip-and-replace. Keystone sits on top of the tools you already run.",
  steps: [
    {
      n: "01",
      icon: "plug",
      title: "Connect your project",
      copy: "Import the master schedule, estimate and drawings from Procore, Autodesk or a spreadsheet — or start blank and build the board as you go.",
      note: "Most teams connect in an afternoon",
    },
    {
      n: "02",
      icon: "smartphone",
      title: "Run the field as usual",
      copy: "Crews log progress and photos from their phones in seconds. Foremen approve. The day forms itself in real time.",
      note: "No training sessions required",
    },
    {
      n: "03",
      icon: "chart",
      title: "Decide from one board",
      copy: "Owners and PMs see the same live picture, with AI-flagged risks and one-click reports for Monday's meeting.",
      note: "First live report: median 4 days",
    },
  ] as const,
  photo: {
    label: "ASSET-01 · Site photography — superintendent walk at golden hour",
    chip: "Field-first, always",
  },
};

/* --------------------------------------------------------------- stats -- */
export const stats = {
  eyebrow: "Measured, not marketed",
  title: "The numbers from 4,200+ active sites.",
  lede: "Across 14 countries, from $2M tenant fit-outs to $1.2B mixed-use towers, the pattern is the same: projects on Keystone slip less, report faster and close with more margin.",
  link: "Read the 2025 impact report",
  items: [
    { value: 38, suffix: "%", label: "fewer schedule overruns", note: "vs. pre-Keystone baseline, first 12 months", tone: "clay" },
    { value: 12, suffix: "h", label: "saved per PM, per week", note: "on reporting and chase-up calls", tone: "brass" },
    { value: 4.2, suffix: "M", decimals: 1, label: "sq ft tracked", note: "across 14 countries, updated daily", tone: "bone" },
    { value: 99.98, suffix: "%", decimals: 2, label: "uptime", note: "field and office, trailing 24 months", tone: "bone" },
  ] as const,
};

/* ---------------------------------------------------------- testimonials -- */
export const testimonials = {
  eyebrow: "Field notes",
  title: "The people who run projects.",
  featured: {
    quote:
      "We stopped chasing the schedule and started running it. Keystone paid for itself in the first month of shell construction — and it's the only tool our supers actually open at the end of the day.",
    name: "Marta Ellison",
    role: "VP of Operations, Hartwell Builders",
    initials: "ME",
    tone: "clay",
  },
  items: [
    {
      quote:
        "I walked into a trailer that had zero paperwork. Two weeks later, the owner called asking for our reporting setup.",
      name: "Diego Fuentes",
      role: "Senior PM, Grupo Andino",
      initials: "DF",
      tone: "brass",
    },
    {
      quote:
        "RFI turnaround went from weeks to same-day. Our subs noticed before we did.",
      name: "Priya Raman",
      role: "Design Manager, Sitwell & Co",
      initials: "PR",
      tone: "ink",
    },
    {
      quote:
        "We run 11 projects on Keystone. I can tell you the health of any one of them in five seconds, from my phone, at dinner.",
      name: "Tom Okafor",
      role: "President, Northstar GC",
      initials: "TO",
      tone: "bone",
    },
  ] as const,
  strip: [
    { icon: "users", text: "2,300+ project teams" },
    { icon: "globe", text: "14 countries" },
    { icon: "building", text: "9 of the top 20 US GCs" },
  ] as const,
};

/* -------------------------------------------------------------- pricing -- */
export const pricing = {
  eyebrow: "Pricing",
  title: "Priced per active site. Scales with your pipeline.",
  lede: "Every plan starts with a free 30-day pilot on a live project. Subs and trade partners join free, forever.",
  billingNote: "Annual billing saves two months",
  tiers: [
    {
      name: "Starter",
      tagline: "For small builds finding their rhythm.",
      monthly: 49,
      annual: 39,
      cta: "Start free pilot",
      features: [
        "1 active project",
        "25 field users",
        "Daily logs & photos",
        "Schedule & budget sync",
        "Standard support (48h)",
      ],
      featured: false,
    },
    {
      name: "Field",
      tagline: "For GCs running real pipelines.",
      monthly: 129,
      annual: 99,
      cta: "Start free pilot",
      badge: "Most used",
      features: [
        "10 active projects",
        "250 field users",
        "Everything in Starter",
        "Schedule Guard AI",
        "Sub coordination & RFIs",
        "Procore + Autodesk sync",
        "Priority support (4h)",
      ],
      featured: true,
    },
    {
      name: "Enterprise",
      tagline: "For portfolios and self-perform giants.",
      monthly: null,
      annual: null,
      cta: "Talk to sales",
      features: [
        "Unlimited projects & users",
        "SSO / SAML & SCIM",
        "Private cloud or on-prem",
        "Dedicated success architect",
        "99.99% uptime SLA",
      ],
      featured: false,
    },
  ] as const,
  footnote:
    "All plans include a free 30-day pilot on a live project. Annual billing saves two months. Subs and trade partners join free, forever.",
};

/* ----------------------------------------------------------------- faq -- */
export const faq = {
  eyebrow: "FAQ",
  title: "Asked on every site visit.",
  items: [
    {
      q: "We run Procore and a thousand spreadsheets. How hard is the move?",
      a: "Most teams are live in an afternoon. Keystone syncs both ways with Procore, Autodesk Build and common scheduling tools, so your schedule and drawings stay where your team already works. We migrate the rest — estimates, RFI logs, sub lists — in your first onboarding call, free.",
    },
    {
      q: "What happens when the crew is in a trench with no signal?",
      a: "Field mode is fully offline. Crews log progress, photos and quantities on the device, and everything syncs automatically when a connection returns — with conflict detection so two people can't overwrite each other.",
    },
    {
      q: "Is our data secure?",
      a: "Yes. Keystone is SOC 2 Type II and ISO 27001 certified, encrypts data at rest and in transit, and offers SSO/SAML, SCIM provisioning and regional data residency on Enterprise. Your data is never used to train models for other customers.",
    },
    {
      q: "How is pricing calculated for subs and trade partners?",
      a: "Subs and trade partners join free, forever — unlimited accounts, unlimited projects they're invited to. You only pay for the sites you own. We've never charged a sub a seat, and we don't plan to.",
    },
    {
      q: "Who actually uses it day to day?",
      a: "Superintendents and foremen log from the field, PMs review and approve, and owners watch the executive board. The average field user spends about 4 minutes a day in Keystone — it's built to disappear into the workflow, not add one.",
    },
    {
      q: "Can we keep our old reports and templates?",
      a: "Yes. The report builder imports your existing letterhead, logo and formats, and every standard construction report — daily, weekly, change-order log, submittal tracker — comes pre-built.",
    },
    {
      q: "What if we outgrow our plan mid-project?",
      a: "Upgrades are prorated to the day and take effect immediately — no renewal windows, no re-onboarding. Downgrades apply at the next billing cycle.",
    },
  ] as const,
  closer: {
    title: "Still deciding?",
    copy: "Book 30 minutes with a solutions architect. Bring your worst project — we'll show you what Keystone would have flagged last month.",
    link: "Talk to an architect",
  },
};

/* ------------------------------------------------------------ final cta -- */
export const finalCta = {
  eyebrow: "Get started",
  title: "Your next project can be the one that goes right.",
  lede: "Get the Field Playbook — 14 pages of checklists, templates and RFI scripts from 4,200+ sites — plus a 30-day pilot on your real project.",
  placeholder: "Work email",
  submit: "Send me the playbook",
  micro: "No credit card · A real human replies · SOC 2 Type II",
  success: {
    title: "You're in.",
    copy: "The playbook lands in your inbox in the next five minutes. A solutions architect will follow up within one business day.",
  },
};

/* --------------------------------------------------------------- footer -- */
export const footer = {
  blurb:
    "Keystone is project intelligence for construction — built by people who have run jobsites, for the people who run them now.",
  newsletter: {
    label: "Field Notes",
    copy: "One email a month on what's actually working on real sites. No fluff, no deck attachments.",
    placeholder: "Work email",
    buttonLabel: "Subscribe",
    success: "Subscribed — see you next month.",
  },
  columns: [
    {
      title: "Product",
      links: ["Features", "Schedule Guard AI", "Pricing", "Integrations", "Changelog", "Status"],
    },
    {
      title: "Company",
      links: ["About", "Careers", "Press", "Contact", "Impact report"],
    },
    {
      title: "Resources",
      links: ["Field playbook", "ROI calculator", "Customer stories", "Help center", "API docs"],
    },
    {
      title: "Legal",
      links: ["Privacy", "Terms", "DPA", "Security"],
    },
  ] as const,
  socials: ["instagram", "linkedin", "youtube", "twitter"] as const,
  bottom: {
    rights: "All rights reserved.",
    line: "Made for builders, by builders.",
  },
};
