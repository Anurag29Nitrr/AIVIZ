# High Level Design

## System Components

### Frontend

- Next.js web app
- Marketing page, auth flow, dashboard, project detail views

### Backend API

- Fastify service
- Auth, project, ingestion, and analysis APIs

### Storage Layer

- Relational database for users, projects, jobs, and metrics
- Object storage for uploaded archives and extracted file trees

### Worker Layer

- Ingestion worker for cloning repos and unpacking uploads
- Analysis worker for parsing files and computing metrics
- AI worker for summarization, recommendations, and Q&A preparation

### AI Layer

- LLM gateway for summaries and explanations
- Optional vector store for code retrieval and conversational analysis

## Architectural Principles

- Async-first for large repositories
- Deterministic metrics first, LLM enrichment second
- Shared types between frontend and backend
- Clear separation between API, worker, and analysis concerns

## Proposed Deployment

- `web`: Vercel or containerized frontend
- `api`: containerized Fastify app
- `workers`: separate container or background process
- `db`: PostgreSQL
- `storage`: S3-compatible bucket
- `queue`: Redis or managed queue

