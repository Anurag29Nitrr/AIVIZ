import type { ProjectSnapshot, QualityMetric, UploadQueueItem, UserProfile } from "./types.js";

export const demoProfile: UserProfile = {
  id: "user_01",
  name: "Anurag Nitrr",
  githubHandle: "Anurag29Nitrr",
  role: "Full-Stack Builder",
  location: "India",
  headline: "Building AI-assisted developer products with strong frontend ambition and backend depth.",
  initials: "AN",
  primaryFocus: "AI platforms, React systems, and API orchestration",
  commitSummary: "12 projects analyzed · 3 active ingestion jobs · quality trend improving",
  techFocus: ["TypeScript", "Next.js", "Node.js", "Python", "PostgreSQL", "Fastify", "OpenAI"]
};

export const qualityBreakdown: QualityMetric[] = [
  {
    label: "Code Quality",
    value: "88/100",
    description: "Healthy naming, modular structure, and low duplication across primary modules."
  },
  {
    label: "Maintainability",
    value: "82/100",
    description: "Good separation of concerns, with a few hotspots that need refactoring."
  },
  {
    label: "Documentation",
    value: "74/100",
    description: "Core flows are documented, but setup and decision records need expansion."
  },
  {
    label: "Test Discipline",
    value: "69/100",
    description: "Tests exist in some areas, though critical backend flows still need stronger coverage."
  }
];

export const uploadQueue: UploadQueueItem[] = [
  {
    projectName: "aiviz-web",
    stage: "AI summary generation",
    progress: 82
  },
  {
    projectName: "resume-parser",
    stage: "Static analysis",
    progress: 61
  },
  {
    projectName: "design-system-zip",
    stage: "Repository extraction",
    progress: 29
  }
];

export const demoProjects: ProjectSnapshot[] = [
  {
    id: "proj_01",
    name: "AIVIZ Platform",
    sourceType: "github",
    summary: "Monorepo for frontend, backend, and shared packages focused on AI-assisted code intelligence.",
    primaryLanguage: "TypeScript",
    framework: "Next.js + Fastify",
    repoSize: "42k LOC",
    qualityScore: 88,
    highlights: ["Strong UI direction", "Clear API boundaries", "Needs deeper worker pipeline"]
  },
  {
    id: "proj_02",
    name: "Portfolio Analytics",
    sourceType: "files",
    summary: "A direct-upload code sample that shows careful component composition and reusable utility design.",
    primaryLanguage: "React",
    framework: "Vite",
    repoSize: "11k LOC",
    qualityScore: 79,
    highlights: ["Solid component reuse", "Sparse tests", "Good DX structure"]
  },
  {
    id: "proj_03",
    name: "Hiring Signals Engine",
    sourceType: "zip",
    summary: "Backend-heavy project with async job orchestration and richer data pipelines, but weaker documentation coverage.",
    primaryLanguage: "Python",
    framework: "FastAPI",
    repoSize: "58k LOC",
    qualityScore: 72,
    highlights: ["Strong backend modeling", "Docs gap", "Infra complexity rising"]
  }
];

