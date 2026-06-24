export default function Skills({ data }) {
  return (
    <section id="skills" className="section">
      <p className="eyebrow">Tech stack</p>
      <h2 className="sec-title">Skills & tools</h2>
      <div className="skills-grid">
        {data.skills.map((s) => (
          <div key={s.name} className="skill-card">
            <div className="skill-icon">{s.icon}</div>
            <div className="skill-name">{s.name}</div>
            <div className="skill-cat">{s.cat}</div>
            <div className="skill-bar">
              <div className="skill-fill" style={{ width: `${s.level}%` }} />
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
