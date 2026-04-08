# Low Level Design

## Suggested Domain Modules

### Auth Module

- GitHub OAuth
- session handling
- user profile mapping

### Project Module

- create project
- list projects
- fetch project summary
- ownership checks

### Ingestion Module

- accept GitHub URL or upload metadata
- create analysis job
- track status and ingestion errors

### Analysis Module

- language detection
- framework inference
- code quality calculators
- AI summary generation

## Core Entities

### User

- `id`
- `githubHandle`
- `name`
- `avatarUrl`
- `headline`

### Project

- `id`
- `ownerId`
- `name`
- `sourceType`
- `repositoryUrl`
- `defaultBranch`
- `status`

### AnalysisJob

- `id`
- `projectId`
- `status`
- `progress`
- `createdAt`
- `completedAt`

### ProjectMetrics

- `projectId`
- `qualityScore`
- `maintainability`
- `documentation`
- `testDiscipline`
- `securityReadiness`

## Initial API Surface

- `GET /health`
- `GET /api/v1/auth/session`
- `GET /api/v1/projects`
- `GET /api/v1/projects/:projectId`
- `POST /api/v1/analysis/ingest`
- `GET /api/v1/analysis/:projectId/summary`

## Analysis Strategy

1. Build file manifest
2. Detect languages and frameworks from extensions and config files
3. Estimate complexity from nesting, file length, and heuristics
4. Estimate quality from lintability, test presence, docs, and structure
5. Send structured findings to LLM for explanation and prioritization

