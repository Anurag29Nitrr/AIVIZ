export type SourceType = "github" | "zip" | "files";

export type UserProfile = {
  id: string;
  name: string;
  githubHandle: string;
  role: string;
  location: string;
  headline: string;
  initials: string;
  primaryFocus: string;
  commitSummary: string;
  techFocus: string[];
};

export type QualityMetric = {
  label: string;
  value: string;
  description: string;
};

export type UploadQueueItem = {
  projectName: string;
  stage: string;
  progress: number;
};

export type ProjectSnapshot = {
  id: string;
  name: string;
  sourceType: SourceType;
  summary: string;
  primaryLanguage: string;
  framework: string;
  repoSize: string;
  qualityScore: number;
  highlights: string[];
};

