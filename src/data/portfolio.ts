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
  id: 'wsk-commerce' | 'skademy' | 'toolpact';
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
  id: 'whisper' | 'pakbazaar' | 'moviemate' | 'karza';
  name: string;
  category: string;
  tagline: string;
  summary: string;
  stack: string[];
  highlights: string[];
  repoUrl: string;
}

export interface HiresideAppTab {
  id: 'job-seeker' | 'recruiter';
  name: string;
  tagline: string;
  badge: string;
  playStoreUrl: string;
  appStoreUrl: string;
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
    projects: ['Hireside Job Seeker', 'Hireside Recruiter', 'PakBazaar', 'MovieMate'],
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
    projects: ['Hireside Job Seeker', 'MovieMate'],
    summary: 'Local relational persistence enabling reliable offline-first operation in low connectivity.',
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
    projects: ['Hireside Job Seeker', 'MovieMate', 'WSK Commerce'],
    summary: 'Queued mutations, background reconciliation, and JWT-secured sync pipelines.',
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
    projects: ['Hireside Job Seeker', 'Hireside Recruiter'],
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
    title: 'Hireside Apps (Job Seeker & B2B Recruiter)',
    subtitle: 'Live on Google Play & App Store — React Native, TypeScript, offline-first SQLite, JWT, FCM & request batching',
    badge: 'App Store & Play Store',
    badgeTone: 'cyan',
    metrics: ['Hermes Bytecode', 'Offline-First SQLite', 'Fastlane CI/CD'],
    tags: ['React Native', 'TypeScript', 'SQLite', 'JWT Auth', 'FCM', 'Deep Linking'],
    storeLinks: [
      {
        label: 'Google Play',
        url: 'https://play.google.com/store/search?q=HireSide%20Verge&c=apps',
        platform: 'play',
      },
      {
        label: 'App Store',
        url: 'https://apps.apple.com/search?term=HireSide',
        platform: 'apple',
      },
      {
        label: 'dev.hireside.com',
        url: 'https://dev.hireside.com/',
        platform: 'web',
      },
    ],
    description:
      'Dual-sided production mobile apps (Hireside Job Seeker & Hireside Recruiter) architected and shipped end-to-end to Google Play and App Store at Verge Systems.',
    highlights: [
      'Hireside Job Seeker: Real-time job listings, advanced filtering, JWT authentication, FCM push notifications, and offline-first local SQLite sync.',
      'Hireside Recruiter: B2B candidate management, interview scheduling, calendar sync, secure document upload, deep linking for job sharing, and pagination/caching/request batching.',
      'Performance & Release: Hermes engine tuning, code splitting, and automated CI/CD pipelines via GitHub Actions & Fastlane.',
    ],
    architecture: [
      { label: 'Runtime & Bundling', value: 'Hermes Engine + Lazy Loading' },
      { label: 'Offline Engine', value: 'Local SQLite + Sync Queue' },
      { label: 'Auth & Push', value: 'JWT Auth + Firebase FCM' },
      { label: 'CI/CD Release', value: 'GitHub Actions + Fastlane' },
    ],
  },
  {
    id: 'saas-suite',
    title: 'Live Multi-Tenant SaaS & Free Tools',
    subtitle: 'WSK Commerce ERP, SKademy 4-portal School Management & ToolPact free client-side tools',
    badge: '3 Live Products',
    badgeTone: 'emerald',
    metrics: ['wskcommerce.com', 'skademy.wskcommerce.com', 'tools.wskcommerce.com'],
    tags: ['Multi-Tenant SaaS', 'React / Next.js', 'Node.js', 'Free Browser Tools'],
    storeLinks: [
      { label: 'WSK Commerce', url: 'https://wskcommerce.com', platform: 'web' },
      { label: 'SKademy ERP', url: 'https://skademy.wskcommerce.com', platform: 'web' },
      { label: 'ToolPact (Free Tools)', url: 'https://tools.wskcommerce.com/', platform: 'web' },
    ],
    description:
      'Multi-tenant retail POS & e-commerce SaaS (WSK Commerce), 4-portal school ERP (SKademy), and ToolPact — a 100% free client-side web tools hub for everyday users.',
    highlights: [
      'WSK Commerce (wskcommerce.com): Multi-tenant retail POS & e-commerce ERP syncing online stores and physical shops.',
      'SKademy (skademy.wskcommerce.com): Unified 4-portal school management platform (Admin, Teacher, Student, Parent).',
      'ToolPact (tools.wskcommerce.com): Free client-side privacy tools for users — AI background removal, media compression, and local PDF encryption.',
    ],
  },
  {
    id: 'github-labs',
    title: 'GitHub Engineering Labs',
    subtitle: 'Personal mobile & web apps — Whisper, PakBazaar, MovieMate & Karza Manager',
    badge: '4 Open-Source Apps',
    badgeTone: 'sky',
    metrics: ['Socket.IO', 'Redux Toolkit', 'TMDB Offline', 'Firebase'],
    tags: ['Whisper', 'PakBazaar', 'MovieMate', 'Karza Manager'],
    description:
      'Hands-on engineering lab projects exploring real-time WebSockets, mobile e-commerce architecture, offline media caching, and Firebase real-time finance syncing.',
    highlights: [
      'Whisper: Real-time chat application powered by Socket.IO event streams.',
      'PakBazaar: Full-featured React Native + TypeScript + Redux Toolkit e-commerce app.',
      'MovieMate: TMDB discovery app with smooth animations, skeleton loaders, and offline caching.',
      'Karza Manager: Firebase-backed finance & committee (VC) tracker with real-time sync.',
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
      'Production-grade multi-tenant retail POS and e-commerce ERP unifying physical point-of-sale counters and online storefronts with real-time inventory and order synchronization.',
    stack: ['Next.js', 'React.js', 'TypeScript', 'Node.js', 'Express', 'Multi-Tenant DB'],
    highlights: [
      'Isolated multi-tenant merchant workspaces with custom storefronts and role-based permissions',
      'Real-time POS checkout synced with online stock, SKU catalogs, and order lifecycle pipelines',
      'Built, deployed, and maintained end-to-end alongside full-time engineering leadership',
    ],
    architecture: [
      { label: 'Tenancy', value: 'Multi-Tenant SaaS Isolation' },
      { label: 'Core Modules', value: 'Retail POS + E-Commerce ERP' },
      { label: 'Stack', value: 'React / Next.js + Node.js' },
      { label: 'Deployment', value: 'wskcommerce.com' },
    ],
  },
  {
    id: 'skademy',
    name: 'SKademy',
    tagline: 'Unified 4-portal school management platform',
    badge: 'Live Demo',
    liveUrl: 'https://skademy.wskcommerce.com',
    urlLabel: 'skademy.wskcommerce.com',
    summary:
      'Comprehensive multi-tenant school management ERP engineered around four dedicated portals for Administrators, Teachers, Students, and Parents.',
    stack: ['Next.js', 'React.js', 'Node.js', 'Express', 'RBAC', 'Multi-Tenant'],
    highlights: [
      '4 Dedicated Portals: Admin operations, Teacher attendance & grading, Student coursework, and Parent fee/progress tracking',
      'Strict tenant isolation and role-based access control across institutions',
      'Streamlined academic scheduling, fee ledgers, and reporting dashboards',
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
    tagline: 'Free 100% client-side AI, media & PDF tools for users',
    badge: 'Free Tools · Zero Upload',
    liveUrl: 'https://tools.wskcommerce.com/',
    urlLabel: 'tools.wskcommerce.com',
    summary:
      'Free browser-native utilities hub built for everyday users — executing AI background removal, media compression, and PDF encryption 100% locally on-device with zero server uploads.',
    stack: ['TypeScript', 'React', 'WebAssembly / Canvas', 'Client-Side AI', 'PDF Crypto'],
    highlights: [
      '100% free browser tools with zero sign-up and zero server file uploads',
      'AI background removal, local media compression, and format conversion running directly in the browser',
      'Client-side PDF encryption ensuring sensitive documents never leave the user device',
    ],
    architecture: [
      { label: 'Access Model', value: '100% Free Client-Side Tools' },
      { label: 'Capabilities', value: 'AI BG Removal · Compression · PDF Crypto' },
      { label: 'Runtime', value: 'Browser Web APIs & Local Compute' },
      { label: 'Live URL', value: 'tools.wskcommerce.com' },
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
];

export const GITHUB_LABS: LabProject[] = [
  {
    id: 'whisper',
    name: 'Whisper',
    category: 'Real-Time Messaging',
    tagline: 'Real-time Socket.IO & Firebase Chat',
    summary:
      'Low-latency real-time messaging app built on bidirectional WebSocket channels with Socket.IO and Firebase, supporting live typing/presence states and instant message delivery.',
    stack: ['Socket.IO', 'Firebase', 'Node.js', 'Express', 'React / TypeScript'],
    highlights: [
      'Instant bidirectional messaging rooms over persistent Socket.IO connections',
      'Firebase auth/sync paired with real-time online presence indicators',
      'Clean modular event protocol separating transport from UI state',
    ],
    repoUrl: 'https://github.com/SamadK01',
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
    repoUrl: 'https://github.com/SamadK01',
  },
  {
    id: 'moviemate',
    name: 'MovieMate',
    category: 'Media & Offline Cache',
    tagline: 'TMDB discovery app with offline caching',
    summary:
      'Mobile film discovery experience consuming the TMDB API with skeleton loading states, fluid transitions, watchlist persistence, and offline-cached metadata.',
    stack: ['React Native', 'TMDB API', 'Offline Caching', 'Animations'],
    highlights: [
      'Trending, search, and detail views backed by TMDB REST endpoints',
      'Local offline caching keeping saved films and browse history accessible offline',
      'Polished skeleton loaders and smooth mobile transitions',
    ],
    repoUrl: 'https://github.com/SamadK01',
  },
  {
    id: 'karza',
    name: 'Karza Manager',
    category: 'FinTech & Committees',
    tagline: 'Firebase finance & committee tracker',
    summary:
      'Personal finance and rotating savings/committee (VC) manager built with JavaScript and Firebase to track payables, receivables, and member payout cycles in real time.',
    stack: ['JavaScript', 'Firebase', 'Realtime Sync', 'React Native / Web'],
    highlights: [
      'Tracks payables, receivables, and running balances across contacts',
      'Manages rotating committee (VC) cycles, installments, and member statuses',
      'Real-time Firebase synchronization across sessions',
    ],
    repoUrl: 'https://github.com/SamadK01',
  },
];

export const NPM_PACKAGES: NpmPackageItem[] = [
  {
    name: 'react-native-ultrastore',
    stars: '8★',
    tagline: 'MMKV Storage & State (10–30x faster than AsyncStorage)',
    description:
      'MMKV-based storage and state library — 10–30x faster than AsyncStorage — featuring AES-256 encryption, namespacing, hooks persistence, and Redux/Zustand adapters.',
    url: 'https://www.npmjs.com/package/react-native-ultrastore',
    githubUrl: 'https://github.com/SamadK01/react-native-ultrastore',
    installCmd: 'npm i react-native-ultrastore',
    highlights: ['10–30x faster than AsyncStorage', 'AES-256 encryption', 'Redux & Zustand adapters'],
  },
  {
    name: 'react-native-unilist',
    stars: '2★',
    tagline: 'Universal Paginated List (FlatList / SectionList / infinite scroll)',
    description:
      'Universal paginated list component unifying FlatList, SectionList, infinite scroll pagination, pull-to-refresh, and loading/empty states.',
    url: 'https://www.npmjs.com/package/react-native-unilist',
    githubUrl: 'https://github.com/SamadK01/react-native-unilist',
    installCmd: 'npm i react-native-unilist',
    highlights: ['FlatList & SectionList', 'Infinite scroll', 'TypeScript ready'],
  },
  {
    name: 'react-native-apikit',
    stars: '1★',
    tagline: 'Lightweight TypeScript API Client with auth interceptors',
    description:
      'Lightweight, TypeScript-first HTTP/API client for React Native CLI projects featuring clean auth interceptors, typed responses, and minimal overhead.',
    url: 'https://www.npmjs.com/package/react-native-apikit',
    githubUrl: 'https://github.com/SamadK01/react-native-apikit',
    installCmd: 'npm i react-native-apikit',
    highlights: ['Auth interceptors', 'TypeScript-first', 'RN CLI optimized'],
  },
];

export const EXPERIENCE = [
  {
    role: 'Senior React Native Developer',
    company: 'Verge Systems',
    period: 'Jan 2022 – Present',
    location: 'Pakistan · Full-time',
    bullets: [
      'Architected and shipped Hireside Job Seeker & Hireside Recruiter iOS and Android apps end-to-end to App Store and Google Play.',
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
