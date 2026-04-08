# Product Spec

## Vision

Build a developer intelligence platform where users can connect GitHub or upload local code, run deep AI-assisted analysis on large codebases, and view identity-linked engineering insights on a polished dashboard.

## Core User Types

- Individual developers who want portfolio-style code intelligence
- Hiring and engineering leaders who want quick quality snapshots
- Teams who want code health, stack discovery, and onboarding summaries

## MVP Features

### Identity and Access

- GitHub login
- Basic user profile with avatar, name, handle, and activity history
- Per-user project ownership and analysis history

### Code Ingestion

- Import public or private GitHub repositories
- Upload ZIP archives for large repositories
- Upload selected files or folders directly
- Support large repositories through async ingestion and progress tracking

### Analysis

- Language and framework detection
- Repository structure map
- Code quality scoring
- Complexity and maintainability scoring
- Documentation and test coverage estimation
- Risk hotspots and likely bug-prone files
- AI-generated architecture summary
- AI-generated recommendations and next steps

### Dashboard

- User identity card
- Tech stack distribution
- Code quality trend
- Project scorecards
- AI insight feed
- Upload and analysis job status

## Differentiators

- Handles both direct file uploads and full GitHub repos
- Focuses on large codebases with async worker architecture
- Blends deterministic static analysis with LLM explanations
- Positions the analysis as a developer portfolio and engineering health layer

## Future Enhancements

- Team workspaces
- PR review assistant
- Natural-language Q&A over code
- Benchmarks against similar repos
- Security and dependency risk scoring
- Resume and portfolio export

