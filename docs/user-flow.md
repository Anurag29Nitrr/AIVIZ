# User Flow

## Primary Flow

1. User lands on AIVIZ and signs in with GitHub.
2. User reaches the dashboard and sees identity, prior uploads, and summary metrics.
3. User chooses one ingestion path:
   - connect GitHub repository
   - upload ZIP
   - upload files directly
4. Backend creates an analysis job and stores metadata.
5. Ingestion worker clones or parses uploaded content into object storage.
6. Analysis worker scans files, detects stack, computes metrics, and prepares chunks.
7. LLM layer generates explanations, summaries, and recommendations from structured analysis.
8. Dashboard updates with quality metrics, stack insights, risk hotspots, and AI summaries.

## Detailed Pipeline

1. Authentication
2. Project registration
3. Source ingestion
4. File indexing
5. Static analyzers
6. AI summarization
7. Metrics persistence
8. Dashboard rendering

## Failure Handling

- Invalid repository URL: reject at ingestion creation
- Oversized upload: move to async storage-backed upload flow
- Unsupported binaries: skip and report in ingestion summary
- LLM failure: preserve deterministic metrics and retry summaries later

