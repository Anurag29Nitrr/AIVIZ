import { demoProfile, demoProjects, qualityBreakdown, uploadQueue } from "@aiviz/shared";

function scoreTone(score: number) {
  if (score >= 85) {
    return "good";
  }

  if (score >= 70) {
    return "watch";
  }

  return "risk";
}

export default function DashboardPage() {
  return (
    <main className="shell dashboard-shell">
      <section className="dashboard-hero">
        <div>
          <p className="eyebrow">Identity Snapshot</p>
          <h1>{demoProfile.name}</h1>
          <p className="hero-text">
            @{demoProfile.githubHandle} · {demoProfile.role} · {demoProfile.location}
          </p>
          <p className="hero-text">{demoProfile.headline}</p>
        </div>

        <div className="identity-card">
          <div className="avatar-badge">{demoProfile.initials}</div>
          <div>
            <strong>{demoProfile.primaryFocus}</strong>
            <p>{demoProfile.commitSummary}</p>
          </div>
        </div>
      </section>

      <section className="metrics-grid">
        {qualityBreakdown.map((metric) => (
          <article className="metric-panel" key={metric.label}>
            <span className="stat-label">{metric.label}</span>
            <strong>{metric.value}</strong>
            <p>{metric.description}</p>
          </article>
        ))}
      </section>

      <section className="section-row">
        <article className="panel">
          <p className="eyebrow">Primary Tech Stack</p>
          <div className="tag-cloud">
            {demoProfile.techFocus.map((item) => (
              <span className="tag" key={item}>
                {item}
              </span>
            ))}
          </div>
        </article>

        <article className="panel">
          <p className="eyebrow">Analysis Queue</p>
          <div className="queue-list">
            {uploadQueue.map((job) => (
              <div className="queue-item" key={job.projectName}>
                <div>
                  <strong>{job.projectName}</strong>
                  <p>{job.stage}</p>
                </div>
                <span>{job.progress}%</span>
              </div>
            ))}
          </div>
        </article>
      </section>

      <section className="project-grid">
        {demoProjects.map((project) => (
          <article className="project-card" key={project.id}>
            <div className="project-head">
              <div>
                <p className="eyebrow">{project.sourceType}</p>
                <h2>{project.name}</h2>
              </div>
              <span className={`score-pill ${scoreTone(project.qualityScore)}`}>{project.qualityScore}/100</span>
            </div>

            <p>{project.summary}</p>

            <div className="project-meta">
              <span>{project.primaryLanguage}</span>
              <span>{project.framework}</span>
              <span>{project.repoSize}</span>
            </div>

            <div className="project-insights">
              {project.highlights.map((highlight) => (
                <span className="tag" key={highlight}>
                  {highlight}
                </span>
              ))}
            </div>
          </article>
        ))}
      </section>
    </main>
  );
}

