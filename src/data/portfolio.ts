export type SkillCategory = 'mobile' | 'offline' | 'fullstack' | 'devops';

export interface SkillNodeMeta {
  id: string;
  label: string;
  category: SkillCategory;
  categoryLabel: string;
  color: string;
  glowColor: string;
  radius: number;
  years: string;
  proficiency: number;
  projects: string[];
  summary: string;
  connections: string[];
}

export interface ProjectItem {
  id: 'skills-graph' | 'hireside' | 'saas-suite' | 'github-labs';
  title: string;
  subtitle: string;
  badge: string;
  badgeTone: 'emerald' | 'cyan' | 'sky' | 'violet';
  metrics?: string[];
  tags: string[];
  liveUrl?: string;
  storeLinks?: Array<{ label: string; url: string; platform: 'play' | 'apple' | 'web' }>;
  description: string;
  highlights: string[];
  architecture?: { label: string; value: string }[];
}

export interface SaasProduct {
  id: 'wsk-commerce' | 'skademy' | 'toolpact' | 'anjum-press';
  name: string;
  tagline: string;
  badge: string;
  liveUrl?: string;
  urlLabel?: string;
  summary: string;
  stack: string[];
  highlights: string[];
  architecture: { label: string; value: string }[];
}

export interface LabProject {
  id:
    | 'storevision-ai'
    | 'hisab-ledger'
    | 'spendwise-ai'
    | 'ai-smarts'
    | 'karza'
    | 'whisper'
    | 'pakbazaar'
    | 'moviemate';
  name: string;
  category: string;
  tagline: string;
  summary: string;
  stack: string[];
  highlights: string[];
  repoUrl: string;
  liveUrl?: string;
  liveLabel?: string;
}

export interface HiresideAppTab {
  id: 'job-seeker' | 'recruiter' | 'safco-ecredit' | 'toolspact-mobile';
  name: string;
  tagline: string;
  badge: string;
  playStoreUrl?: string;
  appStoreUrl?: string;
  webUrl?: string;
  webLabel?: string;
  githubUrl?: string;
  summary: string;
  stack: string[];
  highlights: string[];
  metrics: { label: string; value: string }[];
}

export interface NpmPackageItem {
  name: string;
  stars: string;
  tagline: string;
  description: string;
  url: string;
  githubUrl: string;
  installCmd: string;
  highlights: string[];
}

export interface CertificationItem {
  issuer: string;
  title: string;
  badge: string;
}

export const PROFILE = {
  name: 'Samad Khalid',
  shortName: 'Samad',
  headline: 'Samad Khalid — Senior Mobile & Full Stack Engineer',
  subtitleBadge: '5+ Years Engineering · Open to Global Remote & Relocation',
  role: 'Senior React Native Engineer | iOS & Android Mobile Development',
  location: 'Pakistan · Open to Global Remote & International Relocation',
  noticePeriod: '4 weeks',
  email: 'samadkhalid01@gmail.com',
  whatsapp: '+92 340 2801485',
  whatsappUrl: 'https://wa.me/923402801485',
  githubUsername: 'SamadK01',
  githubUrl: 'https://github.com/SamadK01',
  linkedinUrl: 'https://www.linkedin.com/in/abdul-samad71',
  portfolioUrl: 'https://sk.wskcommerce.com',
  cvUrl: '/cv/Samad-Khalid-CV.pdf',
  avatarUrl: '/images/samad-profile.jpg',
  fallbackAvatarUrl: 'https://samad-chi.vercel.app/image.jpg',
  initials: 'SK',
  bio: [
    'Senior Software Engineer with 5+ years of engineering experience shipping production iOS & Android apps to the App Store and Google Play using React Native, TypeScript, and native bridges.',
    'Architects multi-tenant SaaS platforms (WSK Commerce, SKademy) and free browser utility suites (ToolPact) end-to-end on React, Next.js, and Node.js, leads a 3-developer mobile team, and builds offline-first architectures backed by automated GitHub Actions + Fastlane CI/CD pipelines.',
    'Published open-source npm author (react-native-ultrastore on MMKV) leveraging modern AI-augmented engineering workflows. Open to global remote roles and international relocation.',
  ],
};

export const CATEGORY_META: Record<
  SkillCategory,
  { label: string; color: string; bg: string; border: string; text: string }
> = {
  mobile: {
    label: 'Mobile Core',
    color: '#10b981',
    bg: 'rgba(16, 185, 129, 0.14)',
    border: 'rgba(16, 185, 129, 0.35)',
    text: '#6ee7b7',
  },
  offline: {
    label: 'Offline & Security',
    color: '#06b6d4',
    bg: 'rgba(6, 182, 212, 0.14)',
    border: 'rgba(6, 182, 212, 0.35)',
    text: '#67e8f9',
  },
  fullstack: {
    label: 'Multi-Tenant SaaS',
    color: '#38bdf8',
    bg: 'rgba(56, 189, 248, 0.14)',
    border: 'rgba(56, 189, 248, 0.35)',
    text: '#7dd3fc',
  },
  devops: {
    label: 'CI/CD & AI',
    color: '#a78bfa',
    bg: 'rgba(139, 92, 246, 0.14)',
    border: 'rgba(167, 139, 250, 0.35)',
    text: '#c4b5fd',
  },
};

export const CERTIFICATIONS: CertificationItem[] = [
  { issuer: 'Meta', title: 'React Native Fundamentals', badge: 'Meta React Native' },
  { issuer: 'Google', title: 'Firebase Mobile Development', badge: 'Google Firebase' },
  { issuer: 'HackerRank', title: 'React (Intermediate)', badge: 'HackerRank React' },
  {
    issuer: 'freeCodeCamp',
    title: 'JavaScript Algorithms & Data Structures',
    badge: 'freeCodeCamp JS',
  },
  { issuer: 'Udemy', title: 'React Native Advanced Concepts', badge: 'RN Advanced' },
];

export const SKILL_NODES: SkillNodeMeta[] = [
  // Mobile Core
  {
    id: 'react-native',
    label: 'React Native',
    category: 'mobile',
    categoryLabel: 'Mobile Core',
    color: '#10b981',
    glowColor: 'rgba(16, 185, 129, 0.45)',
    radius: 11,
    years: '5+ yrs',
    proficiency: 97,
    projects: ['Hireside Job Seeker', 'Hireside Recruiter', 'Safco eCredit', 'PakBazaar'],
    summary: 'Cross-platform iOS & Android apps shipped end-to-end from architecture to store release.',
    connections: ['typescript', 'hermes', 'jsi-mmkv', 'expo', 'native-modules', 'reanimated', 'sqlite'],
  },
  {
    id: 'typescript',
    label: 'TypeScript',
    category: 'mobile',
    categoryLabel: 'Mobile Core',
    color: '#10b981',
    glowColor: 'rgba(16, 185, 129, 0.45)',
    radius: 10,
    years: '5+ yrs',
    proficiency: 96,
    projects: ['Hireside Apps', 'WSK Commerce', 'SKademy', 'react-native-ultrastore'],
    summary: 'Strict type-safe architectures across mobile apps, npm libraries, and multi-tenant SaaS.',
    connections: ['react-native', 'nextjs', 'nodejs', 'redux-toolkit', 'zustand'],
  },
  {
    id: 'hermes',
    label: 'Hermes Engine',
    category: 'mobile',
    categoryLabel: 'Mobile Core',
    color: '#10b981',
    glowColor: 'rgba(16, 185, 129, 0.4)',
    radius: 8,
    years: '4+ yrs',
    proficiency: 92,
    projects: ['Hireside Job Seeker', 'Hireside Recruiter'],
    summary: 'Pre-compiled Hermes bytecode execution, bundle tree-shaking, and lazy-loaded routes.',
    connections: ['react-native', 'jsi-mmkv', 'reanimated'],
  },
  {
    id: 'jsi-mmkv',
    label: 'JSI / MMKV',
    category: 'mobile',
    categoryLabel: 'Mobile Core',
    color: '#10b981',
    glowColor: 'rgba(16, 185, 129, 0.4)',
    radius: 8.5,
    years: '3+ yrs',
    proficiency: 94,
    projects: ['react-native-ultrastore', 'Hireside Apps'],
    summary: 'Powers react-native-ultrastore: 10–30x faster than AsyncStorage with AES-256 encryption.',
    connections: ['react-native', 'hermes', 'zustand', 'redux-toolkit'],
  },
  {
    id: 'expo',
    label: 'Expo',
    category: 'mobile',
    categoryLabel: 'Mobile Core',
    color: '#10b981',
    glowColor: 'rgba(16, 185, 129, 0.35)',
    radius: 7.5,
    years: '3+ yrs',
    proficiency: 90,
    projects: ['PakBazaar', 'MovieMate'],
    summary: 'Managed & bare workflows, OTA updates, and rapid prototyping alongside RN CLI.',
    connections: ['react-native', 'fastlane'],
  },
  {
    id: 'native-modules',
    label: 'Native Modules',
    category: 'mobile',
    categoryLabel: 'Mobile Core',
    color: '#10b981',
    glowColor: 'rgba(16, 185, 129, 0.35)',
    radius: 8,
    years: '3+ yrs',
    proficiency: 86,
    projects: ['Hireside Job Seeker', 'Hireside Recruiter'],
    summary: 'Custom Kotlin & Swift native bridges, deep linking, and OS-level integrations.',
    connections: ['react-native', 'app-store', 'play-console'],
  },
  {
    id: 'reanimated',
    label: 'Reanimated',
    category: 'mobile',
    categoryLabel: 'Mobile Core',
    color: '#10b981',
    glowColor: 'rgba(16, 185, 129, 0.35)',
    radius: 7.5,
    years: '3+ yrs',
    proficiency: 91,
    projects: ['MovieMate', 'Hireside Apps', 'PakBazaar'],
    summary: '60fps UI-thread gesture animations and smooth interactive transitions.',
    connections: ['react-native', 'hermes'],
  },

  // Offline & Security
  {
    id: 'sqlite',
    label: 'SQLite',
    category: 'offline',
    categoryLabel: 'Offline & Security',
    color: '#06b6d4',
    glowColor: 'rgba(6, 182, 212, 0.45)',
    radius: 9.5,
    years: '3+ yrs',
    proficiency: 93,
    projects: ['Hireside Job Seeker', 'Safco eCredit', 'MovieMate'],
    summary: 'Encrypted local relational persistence enabling reliable offline-first operation in low connectivity.',
    connections: ['react-native', 'offline-sync', 'rest-apis'],
  },
  {
    id: 'redux-toolkit',
    label: 'Redux Toolkit',
    category: 'offline',
    categoryLabel: 'Offline & Security',
    color: '#06b6d4',
    glowColor: 'rgba(6, 182, 212, 0.4)',
    radius: 8.5,
    years: '4+ yrs',
    proficiency: 95,
    projects: ['Hireside Apps', 'PakBazaar', 'react-native-ultrastore'],
    summary: 'Predictable global state, caching, and react-native-ultrastore persistence adapters.',
    connections: ['typescript', 'jsi-mmkv', 'rest-apis'],
  },
  {
    id: 'zustand',
    label: 'Zustand',
    category: 'offline',
    categoryLabel: 'Offline & Security',
    color: '#06b6d4',
    glowColor: 'rgba(6, 182, 212, 0.4)',
    radius: 8,
    years: '3+ yrs',
    proficiency: 93,
    projects: ['react-native-ultrastore', 'WSK Commerce'],
    summary: 'Lightweight atomic stores paired with MMKV AES-256 encrypted persistence.',
    connections: ['typescript', 'jsi-mmkv', 'offline-sync'],
  },
  {
    id: 'offline-sync',
    label: 'Offline-First Sync',
    category: 'offline',
    categoryLabel: 'Offline & Security',
    color: '#06b6d4',
    glowColor: 'rgba(6, 182, 212, 0.45)',
    radius: 9,
    years: '3+ yrs',
    proficiency: 92,
    projects: ['Hireside Job Seeker', 'Safco eCredit', 'WSK Commerce'],
    summary: 'Queued mutations, background reconciliation, biometric-locked sync, and JWT pipelines.',
    connections: ['sqlite', 'zustand', 'rest-apis', 'socketio'],
  },
  {
    id: 'rest-apis',
    label: 'JWT & REST APIs',
    category: 'offline',
    categoryLabel: 'Offline & Security',
    color: '#06b6d4',
    glowColor: 'rgba(6, 182, 212, 0.35)',
    radius: 8,
    years: '5+ yrs',
    proficiency: 96,
    projects: ['Hireside Apps', 'react-native-apikit', 'SKademy'],
    summary: 'JWT auth interceptors, pagination, request batching, and react-native-apikit.',
    connections: ['sqlite', 'redux-toolkit', 'offline-sync', 'express'],
  },

  // Multi-Tenant SaaS
  {
    id: 'reactjs',
    label: 'React.js',
    category: 'fullstack',
    categoryLabel: 'Multi-Tenant SaaS',
    color: '#38bdf8',
    glowColor: 'rgba(56, 189, 248, 0.45)',
    radius: 9.5,
    years: '5+ yrs',
    proficiency: 96,
    projects: ['WSK Commerce', 'SKademy', 'ToolPact', 'Amzufia (15+ Apps)'],
    summary: '15+ responsive web applications and multi-portal SaaS dashboards.',
    connections: ['nextjs', 'typescript', 'multi-tenant'],
  },
  {
    id: 'nextjs',
    label: 'Next.js',
    category: 'fullstack',
    categoryLabel: 'Multi-Tenant SaaS',
    color: '#38bdf8',
    glowColor: 'rgba(56, 189, 248, 0.4)',
    radius: 9,
    years: '3+ yrs',
    proficiency: 92,
    projects: ['WSK Commerce', 'SKademy', 'ToolPact'],
    summary: 'SSR/App Router storefronts and SaaS portals powering WSK Commerce & SKademy.',
    connections: ['reactjs', 'typescript', 'multi-tenant'],
  },
  {
    id: 'nodejs',
    label: 'Node.js',
    category: 'fullstack',
    categoryLabel: 'Multi-Tenant SaaS',
    color: '#38bdf8',
    glowColor: 'rgba(56, 189, 248, 0.45)',
    radius: 9.5,
    years: '4+ yrs',
    proficiency: 91,
    projects: ['WSK Commerce', 'SKademy', 'Whisper'],
    summary: 'Scalable SaaS backends, tenant routing, auth services, and real-time APIs.',
    connections: ['typescript', 'express', 'socketio', 'multi-tenant'],
  },
  {
    id: 'express',
    label: 'Express',
    category: 'fullstack',
    categoryLabel: 'Multi-Tenant SaaS',
    color: '#38bdf8',
    glowColor: 'rgba(56, 189, 248, 0.35)',
    radius: 7.5,
    years: '4+ yrs',
    proficiency: 90,
    projects: ['WSK Commerce', 'SKademy', 'Whisper'],
    summary: 'Modular REST API middleware, RBAC enforcement, and tenant-scoped endpoints.',
    connections: ['nodejs', 'rest-apis', 'multi-tenant'],
  },
  {
    id: 'socketio',
    label: 'Socket.IO',
    category: 'fullstack',
    categoryLabel: 'Multi-Tenant SaaS',
    color: '#38bdf8',
    glowColor: 'rgba(56, 189, 248, 0.35)',
    radius: 7.5,
    years: '3+ yrs',
    proficiency: 89,
    projects: ['Whisper', 'WSK Commerce'],
    summary: 'Real-time event streams powering Whisper chat and live POS/recruiter updates.',
    connections: ['nodejs', 'offline-sync', 'fcm'],
  },
  {
    id: 'multi-tenant',
    label: 'Multi-Tenant SaaS',
    category: 'fullstack',
    categoryLabel: 'Multi-Tenant SaaS',
    color: '#38bdf8',
    glowColor: 'rgba(56, 189, 248, 0.45)',
    radius: 9.5,
    years: '2+ yrs',
    proficiency: 93,
    projects: ['WSK Commerce', 'SKademy ERP'],
    summary: 'Architected WSK Commerce & SKademy ERP with isolated tenants and RBAC.',
    connections: ['reactjs', 'nextjs', 'nodejs', 'express', 'github-actions'],
  },

  // CI/CD & AI
  {
    id: 'github-actions',
    label: 'GitHub Actions',
    category: 'devops',
    categoryLabel: 'CI/CD & AI',
    color: '#a78bfa',
    glowColor: 'rgba(167, 139, 250, 0.45)',
    radius: 9,
    years: '3+ yrs',
    proficiency: 91,
    projects: ['Hireside Apps', 'react-native-ultrastore', 'WSK Commerce'],
    summary: 'Automated CI/CD pipelines for testing, native builds, and npm/store releases.',
    connections: ['fastlane', 'multi-tenant', 'crashlytics'],
  },
  {
    id: 'fastlane',
    label: 'Fastlane',
    category: 'devops',
    categoryLabel: 'CI/CD & AI',
    color: '#a78bfa',
    glowColor: 'rgba(167, 139, 250, 0.4)',
    radius: 8.5,
    years: '3+ yrs',
    proficiency: 90,
    projects: ['Hireside Job Seeker', 'Hireside Recruiter'],
    summary: 'Automated iOS & Android builds, code signing, and store track submissions.',
    connections: ['github-actions', 'app-store', 'play-console', 'expo'],
  },
  {
    id: 'app-store',
    label: 'App Store Connect',
    category: 'devops',
    categoryLabel: 'CI/CD & AI',
    color: '#a78bfa',
    glowColor: 'rgba(167, 139, 250, 0.35)',
    radius: 8,
    years: '4+ yrs',
    proficiency: 92,
    projects: ['Hireside Job Seeker', 'Hireside Recruiter'],
    summary: 'TestFlight distribution, provisioning profiles, and App Store production releases.',
    connections: ['fastlane', 'native-modules'],
  },
  {
    id: 'play-console',
    label: 'Google Play Console',
    category: 'devops',
    categoryLabel: 'CI/CD & AI',
    color: '#a78bfa',
    glowColor: 'rgba(167, 139, 250, 0.35)',
    radius: 8,
    years: '4+ yrs',
    proficiency: 93,
    projects: ['Hireside Job Seeker', 'Hireside Recruiter', 'Safco eCredit'],
    summary: 'AAB release tracks, staged rollouts, and Play Store production releases.',
    connections: ['fastlane', 'native-modules'],
  },
  {
    id: 'fcm',
    label: 'Firebase FCM',
    category: 'devops',
    categoryLabel: 'CI/CD & AI',
    color: '#a78bfa',
    glowColor: 'rgba(167, 139, 250, 0.35)',
    radius: 7.5,
    years: '4+ yrs',
    proficiency: 94,
    projects: ['Hireside Apps', 'Whisper', 'Karza Manager'],
    summary: 'Push notifications paired with deep linking for user re-engagement.',
    connections: ['socketio', 'crashlytics'],
  },
  {
    id: 'crashlytics',
    label: 'Crashlytics',
    category: 'devops',
    categoryLabel: 'CI/CD & AI',
    color: '#a78bfa',
    glowColor: 'rgba(167, 139, 250, 0.35)',
    radius: 7.5,
    years: '4+ yrs',
    proficiency: 91,
    projects: ['Hireside Job Seeker', 'Hireside Recruiter'],
    summary: 'Production crash telemetry and systematic error handling improving stability.',
    connections: ['github-actions', 'fcm'],
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'skills-graph',
    title: 'Skills Graph & Architecture',
    subtitle: 'Interactive 24-node knowledge network · Meta, Google & HackerRank certified',
    badge: '24 Nodes · 4 Clusters',
    badgeTone: 'emerald',
    tags: ['Mobile Core', 'Offline & Security', 'Multi-Tenant SaaS', 'CI/CD & AI'],
    description:
      'Interactive knowledge network mapping 24 core technologies across Mobile Core, Offline & Security, Multi-Tenant SaaS, and CI/CD & AI, alongside verified engineering certifications.',
    highlights: [
      'Filter across Mobile Core, Offline & Security, Multi-Tenant SaaS, and CI/CD & AI',
      'Verified credentials from Meta, Google, HackerRank, and freeCodeCamp',
      'Full-viewport force-directed topology with zoom, pan, drag & spotlight inspection',
    ],
  },
  {
    id: 'hireside',
    title: 'Production Mobile Apps (Hireside, Safco & ToolsPact)',
    subtitle: 'Job Seeker, B2B Recruiter, Safco Microfinance eCredit & ToolsPact Pocket Utility Mobile App',
    badge: '4 Mobile Apps',
    badgeTone: 'cyan',
    metrics: ['Hermes Bytecode', 'Offline SQLite & AI', 'Biometric & FCM'],
    tags: ['React Native', 'TypeScript', 'Flutter', 'SQLite', 'Offline Tools', 'Fastlane'],
    storeLinks: [
      {
        label: 'Google Play',
        url: 'https://play.google.com/store/search?q=HireSide%20Verge&c=apps',
        platform: 'play',
      },
      {
        label: 'Safco eCredit',
        url: 'https://play.google.com/store/apps/details?id=com.verge.safco_ecredit',
        platform: 'play',
      },
      {
        label: 'App Store',
        url: 'https://apps.apple.com/search?term=HireSide',
        platform: 'apple',
      },
      {
        label: 'ToolsPact',
        url: 'https://tools.wskcommerce.com/',
        platform: 'web',
      },
    ],
    description:
      'Production cross-platform mobile applications engineered in React Native, TypeScript & Flutter — spanning Hireside recruitment on App Store & Google Play, Safco eCredit microfinance e-banking, and ToolsPact Private Pocket Utility Suite (24 tools · 17 offline · 7 AI & Web).',
    highlights: [
      'Hireside Job Seeker & B2B Recruiter: Real-time job discovery, candidate pipelines, interview scheduling, JWT auth, FCM push notifications, deep linking, and offline-first SQLite sync.',
      'Safco eCredit (Microfinance): E-banking & micro-loan client app for SAFCO Support Foundation featuring encrypted SQLite storage, biometric auth, repayment schedules, and loan tracking.',
      'ToolsPact Mobile App: Private Pocket Utility Suite with 24 tools (17 100% offline tools + 7 AI & Web utilities) covering Image Compression, PDF Hub, Doc Scanner, Remove BG, Video Compression, Dev & Excel tools.',
    ],
    architecture: [
      { label: 'Runtime & Bundling', value: 'Hermes Engine + Lazy Loading' },
      { label: 'Offline Engine', value: 'Encrypted SQLite + On-Device Tools' },
      { label: 'Auth & Security', value: 'JWT Auth + Biometric + FCM' },
      { label: 'CI/CD Release', value: 'GitHub Actions + Fastlane' },
    ],
  },
  {
    id: 'saas-suite',
    title: 'Live SaaS, Free Tools & Client Platforms',
    subtitle: 'WSK Commerce ERP, SKademy 4-Portal ERP, ToolPact Free Tools & Anjum Art Press',
    badge: '4 Live Platforms',
    badgeTone: 'emerald',
    metrics: ['wskcommerce.com', 'skademy.wskcommerce.com', 'tools.wskcommerce.com', 'anjumpress.com'],
    tags: ['Multi-Tenant SaaS', 'React / Next.js', 'Node.js', 'Client Web Platforms'],
    storeLinks: [
      { label: 'WSK Commerce', url: 'https://wskcommerce.com', platform: 'web' },
      { label: 'SKademy ERP', url: 'https://skademy.wskcommerce.com', platform: 'web' },
      { label: 'ToolPact (Free Tools)', url: 'https://tools.wskcommerce.com/', platform: 'web' },
      { label: 'Anjum Art Press', url: 'https://anjumpress.com/', platform: 'web' },
    ],
    description:
      'Multi-tenant retail POS & e-commerce SaaS (WSK Commerce), 4-portal school ERP (SKademy), ToolPact free on-device utility hub (web & mobile), and the digital platform for Anjum Art Press (Pvt.) Ltd.',
    highlights: [
      'WSK Commerce (wskcommerce.com): Multi-tenant retail POS & e-commerce ERP syncing online stores and physical shops.',
      'SKademy (skademy.wskcommerce.com): Unified 4-portal school management platform (Admin, Teacher, Student, Parent).',
      'ToolPact (tools.wskcommerce.com): Free client-side privacy tools for users — AI background removal, media compression, and local PDF encryption.',
      'Anjum Art Press (anjumpress.com): Web platform for ISO 9001 certified offset printing & packaging enterprise (est. 1964, Hyderabad).',
    ],
  },
  {
    id: 'github-labs',
    title: 'GitHub Engineering & AI Labs',
    subtitle: 'StoreVision AI, HisabPro Ledger, SpendWise AI, AI Smarts, Karza Manager, Whisper, PakBazaar & MovieMate',
    badge: '8 Open-Source Labs',
    badgeTone: 'sky',
    metrics: ['StoreVision AI', 'HisabPro Ledger', 'SpendWise AI', 'AI Smarts'],
    tags: ['OpenCV + AWS', 'Next.js 16 + Prisma', 'Claude Vision', 'Three.js WebGL'],
    description:
      'Selected open-source AI, FinTech, Computer Vision, and React Native engineering labs published on github.com/SamadK01 — including live Vercel deployments.',
    highlights: [
      'StoreVision AI (OpenCV Competition 2026): React Native + FastAPI + OpenCV + AWS S3/SNS agentic retail shelf audit.',
      'HisabPro Ledger: Next.js 16 + Prisma ORM multi-party inventory & financial ERP with Strict Partner Isolation (live on Vercel).',
      'SpendWise AI & Karza Manager: Claude Vision receipt tracker (RN + SQLite) and Firebase finance/committee tracker.',
      'AI Smarts, Whisper, PakBazaar & MovieMate: Three.js/Minimax experiments, Socket.IO chat, RN e-commerce & TMDB cache.',
    ],
  },
];

export const SAAS_SUITE: SaasProduct[] = [
  {
    id: 'wsk-commerce',
    name: 'WSK Commerce',
    tagline: 'Multi-tenant retail POS & e-commerce ERP',
    badge: 'Live Production',
    liveUrl: 'https://wskcommerce.com',
    urlLabel: 'wskcommerce.com',
    summary:
      'Production-grade multi-tenant retail POS and e-commerce ERP helping sellers scale into multi-branch retail operations — unifying physical store counters, online storefronts, and integrated Udhar (credit registry) debt tracking.',
    stack: ['Next.js', 'React.js', 'TypeScript', 'Node.js', 'Express', 'Multi-Tenant DB'],
    highlights: [
      'Multi-branch retail scaling with isolated merchant workspaces, custom storefronts, and RBAC permissions',
      'Integrated Udhar / credit registry pipelines for customer running balances, purchase history, and debt tracking',
      'Real-time POS checkout synced with online stock, SKU catalogs, wholesale pricing, and order pipelines',
    ],
    architecture: [
      { label: 'Tenancy', value: 'Multi-Tenant & Multi-Branch' },
      { label: 'Core Modules', value: 'Retail POS · E-Commerce · Udhar' },
      { label: 'Stack', value: 'React / Next.js + Node.js' },
      { label: 'Deployment', value: 'wskcommerce.com' },
    ],
  },
  {
    id: 'skademy',
    name: 'SKademy',
    tagline: 'Multi-tenant & multi-branch school management ERP (4 portals)',
    badge: 'Live Demo',
    liveUrl: 'https://skademy.wskcommerce.com',
    urlLabel: 'skademy.wskcommerce.com',
    summary:
      'High-scale multi-tenant school management ERP supporting branch management, automated invoicing, and student tracking across four dedicated portals for Administrators, Teachers, Students, and Parents.',
    stack: ['Next.js', 'React.js', 'Node.js', 'Express', 'RBAC', 'Multi-Tenant'],
    highlights: [
      '4 Dedicated Portals: Admin operations, Teacher attendance & grading, Student coursework, and Parent fee/progress tracking',
      'Multi-branch school onboarding, automated invoicing, fee ledgers, and strict tenant isolation',
      'Real-time academic scheduling, examination workflows, and institution reporting dashboards',
    ],
    architecture: [
      { label: 'Portals', value: 'Admin · Teacher · Student · Parent' },
      { label: 'Security', value: 'Tenant Isolation + RBAC' },
      { label: 'Stack', value: 'Next.js + Node.js + Express' },
      { label: 'Live Demo', value: 'skademy.wskcommerce.com' },
    ],
  },
  {
    id: 'toolpact',
    name: 'ToolPact',
    tagline: 'Free 100% client-side AI, media & PDF tools (Web + Mobile App)',
    badge: 'Free Tools · Zero Upload',
    liveUrl: 'https://tools.wskcommerce.com/',
    urlLabel: 'tools.wskcommerce.com',
    summary:
      'Free cross-platform utilities hub across Web (tools.wskcommerce.com) and ToolsPact Mobile App — executing 24 tools including AI background removal, media compression, Doc Scanner, and PDF encryption with 100% local privacy.',
    stack: ['React Native', 'TypeScript', 'React', 'WebAssembly / Canvas', 'Offline-First', 'PDF Crypto'],
    highlights: [
      '100% free browser & mobile utility suite with zero sign-up and privacy-first on-device execution',
      '24 tools spanning Images, PDFs, Docs, Dev & Excel — including Image Compressor, PDF Hub, Doc Scanner, Video Compression & AI BG Removal',
      'Client-side PDF encryption ensuring sensitive documents never leave the user device',
    ],
    architecture: [
      { label: 'Platforms', value: 'Web Hub + Android Mobile App' },
      { label: 'Capabilities', value: '24 Tools · 17 Offline · 7 AI & Web' },
      { label: 'Runtime', value: 'On-Device + Browser Web APIs' },
      { label: 'Live URL', value: 'tools.wskcommerce.com' },
    ],
  },
  {
    id: 'anjum-press',
    name: 'Anjum Art Press',
    tagline: 'ISO 9001 Offset Printing & Commercial Packaging Web Platform',
    badge: 'Live Production',
    liveUrl: 'https://anjumpress.com/',
    urlLabel: 'anjumpress.com',
    summary:
      'Official corporate web platform engineered for Anjum Art Press (Pvt.) Ltd. — an ISO 9001 certified offset printing and customized packaging enterprise established in 1964 in Hyderabad, Pakistan.',
    stack: ['Web Platform', 'Responsive UI', 'Product Showcase', 'SEO Architecture'],
    highlights: [
      'Showcases commercial offset printing and specialized packaging lines across Pharmaceuticals, Food & Takeaway, Sweets & Bakery, and Retail Cartons',
      'Presents ISO 9001 Quality Management credentials, manufacturing capabilities, and company heritage since 1964',
      'Streamlined inquiry and contact workflows for enterprise packaging clients across Sindh and Pakistan',
    ],
    architecture: [
      { label: 'Industry', value: 'ISO 9001 Printing & Packaging' },
      { label: 'Established', value: '1964 · Hyderabad, Pakistan' },
      { label: 'Verticals', value: 'Pharma · Bakery · Retail Cartons' },
      { label: 'Live URL', value: 'anjumpress.com' },
    ],
  },
];

export const HIRESIDE_APPS: HiresideAppTab[] = [
  {
    id: 'job-seeker',
    name: 'Hireside Job Seeker',
    tagline: 'Consumer mobile app for real-time job discovery & offline-first applying',
    badge: 'iOS & Android Live',
    playStoreUrl: 'https://play.google.com/store/apps/details?id=com.vergesystems.hireside',
    appStoreUrl: 'https://apps.apple.com/search?term=HireSide%20Job%20Search',
    webUrl: 'https://dev.hireside.com/',
    webLabel: 'dev.hireside.com',
    summary:
      'Production React Native & TypeScript mobile app enabling candidates to discover real-time job listings, filter opportunities, receive instant FCM alerts, and continue browsing offline.',
    stack: ['React Native', 'TypeScript', 'Offline-First SQLite', 'Hermes', 'JWT Auth', 'Firebase FCM'],
    highlights: [
      'Real-time job discovery with advanced multi-criteria filtering and geolocation matching',
      'Offline-first local SQLite persistence keeping saved jobs and core workflows available without internet',
      'Hermes bytecode execution, modular code splitting, and lazy-loaded navigation stacks',
      'JWT authentication, deep linking, and Firebase FCM push notifications for re-engagement',
    ],
    metrics: [
      { label: 'Mobile Runtime', value: 'Hermes + Native Bridges' },
      { label: 'Offline Storage', value: 'Local SQLite Sync' },
      { label: 'Auth & Push', value: 'JWT + Firebase FCM' },
      { label: 'CI/CD Pipeline', value: 'GitHub Actions + Fastlane' },
    ],
  },
  {
    id: 'recruiter',
    name: 'Hireside B2B Recruiter',
    tagline: 'Enterprise mobile app for candidate pipelines, interviews & document workflows',
    badge: 'iOS & Android Live',
    playStoreUrl: 'https://play.google.com/store/apps/details?id=com.vergesystems.hiresiderecruiter',
    appStoreUrl: 'https://apps.apple.com/search?term=HireSide%20Recruiter',
    webUrl: 'https://dev.hireside.com/',
    webLabel: 'dev.hireside.com',
    summary:
      'B2B recruiter companion app built in React Native & TypeScript for managing candidate shortlists, scheduling interviews, syncing calendars, and reviewing documents securely on mobile.',
    stack: ['React Native', 'TypeScript', 'Deep Linking', 'Request Batching', 'JWT Auth', 'Crashlytics'],
    highlights: [
      'End-to-end candidate pipeline management, interview scheduling, and calendar synchronization',
      'Secure document upload and handling backed by JWT authentication and encrypted API flows',
      'Deep linking for instant job sharing plus pagination, caching, and request batching for fast API responses',
      'Firebase Crashlytics telemetry and automated App Store & Google Play submissions via Fastlane',
    ],
    metrics: [
      { label: 'API Optimization', value: 'Pagination + Batching' },
      { label: 'Navigation', value: 'Universal Deep Linking' },
      { label: 'Stability', value: 'Firebase Crashlytics' },
      { label: 'Team Delivery', value: 'Led 3 RN Engineers' },
    ],
  },
  {
    id: 'safco-ecredit',
    name: 'Safco eCredit',
    tagline: 'Microfinance & e-banking mobile app for SAFCO Support Foundation',
    badge: 'Google Play Live',
    playStoreUrl: 'https://play.google.com/store/apps/details?id=com.verge.safco_ecredit',
    summary:
      'High-security microfinance and e-banking client application engineered for SAFCO Microfinance Company / SAFCO Support Foundation, featuring encrypted offline SQLite storage, biometric authentication, and automated micro-loan pipelines.',
    stack: ['React Native / Flutter', 'Encrypted SQLite', 'Biometric Auth', 'Offline Sync', 'REST APIs'],
    highlights: [
      'Real-time loan disbursement tracking, approved amount lookups, and repayment schedule management',
      'High-security offline-first sync backed by local SQLite encryption and biometric login verification',
      'Automated micro-loan processing pipelines and client profile management built for low-connectivity regions',
    ],
    metrics: [
      { label: 'Security', value: 'Biometric + Encrypted SQLite' },
      { label: 'Domain', value: 'Microfinance & E-Banking' },
      { label: 'Offline Mode', value: 'Low-Connectivity Sync' },
      { label: 'Store Status', value: 'Live on Google Play' },
    ],
  },
  {
    id: 'toolspact-mobile',
    name: 'ToolsPact Mobile',
    tagline: 'Private Pocket Utility Suite — 24 Tools (17 Offline · 7 AI & Web)',
    badge: 'React Native · Android & iOS',
    webUrl: 'https://tools.wskcommerce.com/',
    webLabel: 'tools.wskcommerce.com',
    githubUrl: 'https://github.com/SamadK01/toolspact-mobile-app',
    summary:
      'Privacy-focused React Native utility app for Android and iOS providing 24 tools across Developer, PDF, Document, CSV/XLSX, Image, Video, and SVG workflows — saving exports directly via Android MediaStore.',
    stack: ['React Native', 'TypeScript', 'Android MediaStore', 'WebView AI Cache', 'Offline-First'],
    highlights: [
      'Quick Actions dashboard featuring 100% Offline Compress Image, PDF Hub, Doc Scanner, and on-device WebView AI Remove BG',
      'Full 24-tool catalog organized into Images, PDFs, Docs, Dev & Excel categories (17 offline · 7 AI & Web)',
      'Native Android 10+ MediaStore export routing to Downloads/ToolsPact, Pictures/ToolsPact & Movies/ToolsPact',
      'Companion to the free ToolPact web hub (tools.wskcommerce.com) with Recently Used & Saved favorites',
    ],
    metrics: [
      { label: 'Total Tools', value: '24 Built-in Utilities' },
      { label: 'Offline Ready', value: '17 Tools (100% Offline)' },
      { label: 'Native Exports', value: 'Android MediaStore Sync' },
      { label: 'Categories', value: 'Images · PDFs · Docs · Dev · Excel' },
    ],
  },
];

export const SERVICES = [
  {
    title: 'Cross-Platform Mobile App Development',
    detail: 'Production iOS & Android apps in React Native, TypeScript & Flutter from architecture to store release.',
  },
  {
    title: 'Mobile Architecture & Performance Profiling',
    detail: 'Hermes engine optimization, bundle reduction, 60fps UI animations, and Flipper/native profiling.',
  },
  {
    title: 'Offline-First & Encrypted Storage Systems',
    detail: 'Resilient SQLite sync queues, MMKV AES-256 encryption, and biometric authentication flows.',
  },
  {
    title: 'Custom SDKs, Native Bridges & Multi-Tenant SaaS',
    detail: 'Kotlin/Swift native modules, npm SDKs, and multi-tenant React / Next.js / Node.js platforms.',
  },
];

export const GITHUB_LABS: LabProject[] = [
  {
    id: 'storevision-ai',
    name: 'StoreVision AI',
    category: 'OpenCV AI 2026 · AWS',
    tagline: 'Agentic Retail Shelf-Audit Prototype (React Native · FastAPI · OpenCV · AWS)',
    summary:
      'Agentic retail shelf-audit system built for the OpenCV AI Competition 2026 powered by AWS. Store associates capture shelf photos from React Native; FastAPI + OpenCV detect product facings and stock-out gaps, score shelf health, and emit S3 audits + SNS restock alerts.',
    stack: ['React Native', 'Python / FastAPI', 'OpenCV', 'AWS S3 & SNS', 'Computer Vision'],
    highlights: [
      'Perception pipeline using grayscale, bilateral filtering, Canny edges, and contour hierarchy for shelf facings',
      'Automated stock-out gap scoring with annotated visual output and human-in-the-loop restock thresholds',
      'Emits structured AWS S3 audit JSON logs and AWS SNS restock alert events',
    ],
    repoUrl: 'https://github.com/SamadK01/StoreVision-AI',
  },
  {
    id: 'hisab-ledger',
    name: 'HisabPro Ledger',
    category: 'Next.js 16 · Prisma · Live',
    tagline: 'Multi-party inventory & financial ledger with Strict Partner Data Isolation',
    summary:
      'Mobile-first multi-party inventory and financial ledger built with Next.js 16 (App Router), TypeScript, Tailwind CSS, and Prisma ORM for wholesale/retail traders managing suppliers and stock valuations.',
    stack: ['Next.js 16', 'TypeScript', 'Prisma ORM', 'Tailwind CSS', 'Vercel'],
    highlights: [
      'Strict Partner Data Isolation separating Master Admin analytics from Supplier/Customer portals',
      'Live running balances, company-wide stock valuation, deal ledgers, and passbook timelines',
      'Zero-config production deployment live on Vercel with instant demo portals',
    ],
    repoUrl: 'https://github.com/SamadK01/hisab-ledger',
    liveUrl: 'https://hisab-ledger-virid.vercel.app',
    liveLabel: 'hisab-ledger-virid.vercel.app',
  },
  {
    id: 'spendwise-ai',
    name: 'SpendWise AI',
    category: 'Claude Vision · RN CLI',
    tagline: 'Offline-first receipt scanner & natural-language spending Q&A',
    summary:
      'AI-powered personal finance tracker pairing a React Native CLI + TypeScript + SQLite offline-first client with a Node.js/Express backend proxying the Anthropic Claude API so API keys stay off-device.',
    stack: ['React Native CLI', 'TypeScript', 'SQLite', 'Node.js / Express', 'Claude Vision API'],
    highlights: [
      'Camera receipt capture routed through backend /api/receipts/analyze vision extraction into inline-editable rows',
      'Local SQLite schema + repository CRUD layer powering weekly summaries and spending-by-category dashboards',
      'Dedicated Node.js/Express proxy for secure Claude API key isolation and natural-language spending Q&A',
    ],
    repoUrl: 'https://github.com/SamadK01/spendwise-ai',
  },
  {
    id: 'ai-smarts',
    name: 'AI Smarts (21 Labs)',
    category: 'Three.js · Minimax · Live',
    tagline: '21 physics-driven & neural WebGL / Canvas experiments (100% client-side)',
    summary:
      'Curated suite of 21 interactive browser games and physics/AI experiments crafted with pure WebGL, Three.js, Canvas 2D, Minimax Alpha-Beta search, and synthesized Web Audio — zero build tools required.',
    stack: ['Three.js WebGL', 'Canvas 2D', 'Minimax AI', 'Verlet Physics', 'Web Audio API'],
    highlights: [
      'Quantum & Ultimate 9×9 Tic Tac Toe powered by Minimax + Alpha-Beta pruning and a live advantage eval bar',
      'Royal Carrom Club 3D built with Three.js WebGL, 2D disk collision physics, and acoustic clacks',
      'Includes Slingshot Lamp Verlet physics and 18+ additional zero-server offline-ready experiments',
    ],
    repoUrl: 'https://github.com/SamadK01/ai-smarts',
    liveUrl: 'https://ai-smarts-opal.vercel.app',
    liveLabel: 'ai-smarts-opal.vercel.app',
  },
  {
    id: 'karza',
    name: 'Karza Manager',
    category: 'FinTech & Committees · Live',
    tagline: 'Firebase finance & committee (VC) tracker with real-time database',
    summary:
      'Personal finance and rotating savings/committee (VC) manager built with JavaScript and Firebase Auth + Realtime Database to track payables, receivables, and member payout cycles.',
    stack: ['JavaScript', 'Firebase Auth', 'Realtime Database', 'Vercel'],
    highlights: [
      'Tracks payables, receivables, and running balances across contacts',
      'Manages rotating committee (VC) cycles, installments, and member payout statuses',
      'Real-time Firebase authentication and live synchronization deployed on Vercel',
    ],
    repoUrl: 'https://github.com/SamadK01/karza-manager',
    liveUrl: 'https://karza-manager.vercel.app',
    liveLabel: 'karza-manager.vercel.app',
  },
  {
    id: 'whisper',
    name: 'Whisper',
    category: 'Real-Time Messaging',
    tagline: 'Real-time Socket.IO & Firebase Chat',
    summary:
      'Low-latency real-time messaging app built on bidirectional WebSocket channels with Socket.IO and Firebase, supporting live typing/presence states and instant message delivery.',
    stack: ['Socket.IO', 'Firebase', 'Node.js', 'Express', 'JavaScript'],
    highlights: [
      'Instant bidirectional messaging rooms over persistent Socket.IO connections',
      'Firebase auth/sync paired with real-time online presence indicators',
      'Clean modular event protocol separating transport from UI state',
    ],
    repoUrl: 'https://github.com/SamadK01/Whisper',
  },
  {
    id: 'pakbazaar',
    name: 'PakBazaar',
    category: 'Mobile E-Commerce',
    tagline: 'React Native + Redux Toolkit e-commerce app',
    summary:
      'Full-featured cross-platform shopping app built in React Native & TypeScript with catalog browsing, cart state management, and structured checkout flows backed by Redux Toolkit.',
    stack: ['React Native', 'TypeScript', 'Redux Toolkit', 'REST APIs'],
    highlights: [
      'Typed product catalog, category filtering, and variant selection',
      'Predictable cart & order state orchestrated with Redux Toolkit slices',
      'Smooth mobile navigation and responsive product card layouts',
    ],
    repoUrl: 'https://github.com/SamadK01/PakBazaar',
  },
  {
    id: 'moviemate',
    name: 'MovieMate',
    category: 'Media & Offline Cache',
    tagline: 'TMDB discovery app with offline caching',
    summary:
      'Mobile film discovery experience consuming the TMDB API with skeleton loading states, fluid transitions, watchlist persistence, and offline-cached metadata.',
    stack: ['React Native', 'TypeScript', 'TMDB API', 'Offline Caching'],
    highlights: [
      'Trending, search, and detail views backed by TMDB REST endpoints',
      'Local offline caching keeping saved films and browse history accessible offline',
      'Polished skeleton loaders and smooth mobile transitions',
    ],
    repoUrl: 'https://github.com/SamadK01/MovieMate',
  },
];

export const NPM_PACKAGES: NpmPackageItem[] = [
  {
    name: 'react-native-ultrastore',
    stars: '11★',
    tagline: 'MMKV v4 Storage, State & On-Device AI Vector/Stream Cache',
    description:
      'Zero-latency synchronous MMKV v4 storage, state manager & on-device AI vector/stream cache for React Native New Architecture — 10–30x faster than AsyncStorage with AES-256 encryption and Redux/Zustand adapters.',
    url: 'https://www.npmjs.com/package/react-native-ultrastore',
    githubUrl: 'https://github.com/SamadK01/react-native-ultrastore',
    installCmd: 'npm i react-native-ultrastore',
    highlights: ['MMKV v4 + New Arch', 'On-device AI vector cache', 'AES-256 & Redux/Zustand'],
  },
  {
    name: 'react-native-unilist',
    stars: '2★',
    tagline: '33kB Zero-Dep Universal List (AI Chat Streaming · Masonry · Carousel)',
    description:
      'Ultra-light (33kB), zero-dependency universal list engine for React Native & Expo with built-in AI Chat streaming mode, Masonry, Grid, Carousel, Skeleton shimmers, Sticky sections & llms.txt.',
    url: 'https://www.npmjs.com/package/react-native-unilist',
    githubUrl: 'https://github.com/SamadK01/react-native-unilist',
    installCmd: 'npm i react-native-unilist',
    highlights: ['33kB zero-dependency', 'AI Chat streaming & Masonry', 'Skeleton & llms.txt'],
  },
  {
    name: 'react-native-apikit',
    stars: '2★',
    tagline: '13.8KB AI-Native Networking Toolkit (LLM Tool-Calling · SSE · Offline Sync)',
    description:
      '13.8KB zero-dependency AI-native networking toolkit for React Native & Expo — featuring LLM Agent tool-calling (useAgentTool), SSE streaming, idempotent offline sync, and isolated 401 token refresh.',
    url: 'https://www.npmjs.com/package/react-native-apikit',
    githubUrl: 'https://github.com/SamadK01/apikit',
    installCmd: 'npm i react-native-apikit',
    highlights: ['useAgentTool & SSE stream', 'Idempotent offline sync', 'Isolated 401 refresh'],
  },
];

export const EXPERIENCE = [
  {
    role: 'Senior React Native Developer',
    company: 'Verge Systems',
    period: 'Jan 2022 – Present',
    location: 'Pakistan · Full-time',
    bullets: [
      'Architected and shipped Hireside Job Seeker, Hireside Recruiter, and Safco eCredit mobile apps end-to-end to App Store and Google Play.',
      'Optimized mobile runtime performance with Hermes engine, tree-shaking, modular code splitting, and lazy loading.',
      'Engineered offline-first data synchronization with SQLite, JWT auth, FCM push notifications, deep linking, and request batching.',
      'Built automated CI/CD pipelines with GitHub Actions and Fastlane for iOS & Android builds, code signing, and store releases.',
      'Improved release stability with Firebase Crashlytics and led a team of 3 React Native developers in Agile/Scrum sprint delivery.',
    ],
  },
  {
    role: 'Founder & Product Engineer',
    company: 'Independent (WSK Commerce · SKademy · ToolPact)',
    period: '2024 – Present',
    location: 'Pakistan · Remote, alongside full-time role',
    bullets: [
      'Built and deployed multi-tenant SaaS platforms — WSK Commerce (wskcommerce.com) and SKademy (skademy.wskcommerce.com) — alongside ToolPact (tools.wskcommerce.com), a free client-side tools hub for users.',
    ],
  },
  {
    role: 'Frontend Developer',
    company: 'Amzufia & Dipixels',
    period: 'Apr 2021 – Dec 2021',
    location: 'Remote / Hybrid',
    bullets: [
      'Delivered 15+ responsive React.js web applications from Figma designs; improved load times with image optimization, lazy loading, and CDN caching.',
    ],
  },
  {
    role: 'WordPress Developer',
    company: 'Dipixels',
    period: 'Jan 2021 – Mar 2021',
    location: 'Karachi, Pakistan',
    bullets: [
      'Built 8+ custom WordPress websites with custom PHP plugins and database optimization.',
    ],
  },
];

export const EDUCATION = {
  degree: 'BS Software Engineering',
  school: 'University of Sindh, Jamshoro',
  period: '2016 – 2019',
  cgpa: 'CGPA 3.2 / 4.0',
  certifications: CERTIFICATIONS,
  languages: ['English (professional working proficiency)', 'Urdu (native)'],
};
