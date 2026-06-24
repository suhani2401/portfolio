export default function About({ data }) {
  return (
    <section id="about" className="section">
      <p className="eyebrow">About me</p>
      <h2 className="sec-title">
        Turning ideas into <em>real products</em>
      </h2>
      <div className="about-grid">
        <div className="about-text">
          <p>
            I'm a software developer from Surat, Gujarat, specialising in the MERN stack and
            PostgreSQL. I build everything from structured REST APIs to responsive, accessible
            front-ends — with a focus on maintainability and real-world impact.
          </p>
          <p>
            I've shipped production apps including an accessibility-focused ASL e-learning platform,
            a TeachWorks-style scheduling system, and several social media clones. Currently looking
            for my next big challenge.
          </p>
        </div>
        <div className="about-stats">
          {data.stats.map((s) => (
            <div key={s.label} className="stat-card">
              <div className="stat-num">{s.num}</div>
              <div className="stat-label">{s.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
