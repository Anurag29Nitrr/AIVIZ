import Link from "next/link";

const featureGroups = [
  {
    title: "Ingest any serious codebase",
    description:
      "Import GitHub repositories, upload ZIP archives, or drop files directly. The platform is designed for large trees, async processing, and real analysis progress."
  },
  {
    title: "Blend static analysis with AI",
    description:
      "Deterministic metrics provide the foundation, while LLM-based reasoning explains architecture, highlights hotspots, and turns code into readable insight."
  },
  {
    title: "Turn code into a developer profile",
    description:
      "Show who built what, which technologies they use, how healthy the code is, and where engineering maturity is strong or needs work."
  }
];

const highlights = [
  "GitHub OAuth and developer identity",
  "Repo import, ZIP upload, and file upload",
  "Code quality, maintainability, and risk metrics",
  "AI architecture summaries and recommendations"
];

export default function HomePage() {
  return (
    <main className="shell">
      <section className="hero">
        <div className="hero-copy">
          <p className="eyebrow">Developer Intelligence Platform</p>
          <h1>Analyze large codebases with AI and turn raw repositories into clear engineering insight.</h1>
          <p className="hero-text">
            AIVIZ helps users connect GitHub or upload files, then maps technologies, quality, maintainability,
            and architectural risk into a clean, portfolio-ready dashboard.
          </p>
          <div className="hero-actions">
            <Link className="button button-primary" href="/dashboard">
              View Product Preview
            </Link>
            <a className="button button-secondary" href="#architecture">
              Explore Architecture
            </a>
          </div>
        </div>

        <div className="hero-panel">
          <div className="stat-card">
            <span className="stat-label">Supported Inputs</span>
            <strong>GitHub, ZIP, files</strong>
          </div>
          <div className="stat-card">
            <span className="stat-label">Analysis Mode</span>
            <strong>Static + LLM + agents</strong>
          </div>
          <div className="stat-card">
            <span className="stat-label">Core Outputs</span>
            <strong>Stack, quality, hotspots</strong>
          </div>
        </div>
      </section>

      <section className="section-grid">
        {featureGroups.map((item) => (
          <article className="panel" key={item.title}>
            <h2>{item.title}</h2>
            <p>{item.description}</p>
          </article>
        ))}
      </section>

      <section className="spotlight">
        <div className="spotlight-copy">
          <p className="eyebrow">MVP Scope</p>
          <h2>What the first release should do well</h2>
          <p>
            The first version should feel useful on day one: secure sign-in, robust upload paths, understandable
            metrics, and AI summaries that make large repositories easier to read and discuss.
          </p>
        </div>
        <div className="tag-cloud">
          {highlights.map((item) => (
            <span className="tag" key={item}>
              {item}
            </span>
          ))}
        </div>
      </section>

      <section className="section-grid" id="architecture">
        <article className="panel wide-panel">
          <p className="eyebrow">Architecture</p>
          <h2>Frontend, API, workers, storage, and AI orchestration</h2>
          <p>
            The platform is structured for scale: a web app for UX, an API for auth and project management, workers
            for ingestion and analysis, persistent storage for uploads and metrics, and an LLM layer for summaries and
            recommendations.
          </p>
        </article>
      </section>
    </main>
  );
}

