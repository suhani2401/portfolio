export default function Experience({ data }) {
  return (
    <section id="experience" className="section">
      <p className="eyebrow">Career path</p>
      <h2 className="sec-title">Experience</h2>
      <div className="timeline">
        {data.experience.map((exp) => (
          <div key={exp.role + exp.date} className="tl-item">
            <div className="tl-dot" />
            <div className="tl-date">{exp.date}</div>
            <div className="tl-role">{exp.role}</div>
            <div className="tl-company">{exp.company}</div>
            <ul className="tl-bullets">
              {exp.bullets.map((b, i) => (
                <li key={i}>{b}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}
