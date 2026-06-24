export default function Projects({ data }) {
  return (
    <section id="projects" className="section">
      <p className="eyebrow">Selected work</p>
      <h2 className="sec-title">Projects</h2>
      <div className="projects-grid">
        {data.projects.map((p) => (
          <div key={p.name} className="proj-card">
            <div className="proj-thumb" style={{ background: p.bg }}>
              {p.icon}
            </div>
            <div className="proj-body">
              <div className="proj-tags">
                {p.tags.map((t) => (
                  <span key={t.label} className={`tag ${t.cls}`}>
                    {t.label}
                  </span>
                ))}
              </div>
              <div className="proj-name">{p.name}</div>
              <div className="proj-company">{p.company}</div>
              <div className="proj-desc">{p.desc}</div>
              {p.link && (
                <a href={p.link} target="_blank" rel="noreferrer" className="proj-link">
                  ↗ Live site
                </a>
              )}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
