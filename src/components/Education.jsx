export default function Education({ data }) {
  const edu = data.education;
  return (
    <section id="education" className="section">
      <p className="eyebrow">Education</p>
      <h2 className="sec-title">Academic background</h2>
      <div className="edu-card">
        <div className="edu-icon">🎓</div>
        <div>
          <div className="edu-degree">{edu.degree}</div>
          <div className="edu-school">{edu.school}</div>
          <div className="edu-meta">
            {edu.years} &nbsp;·&nbsp; CGPA: {edu.cgpa}
          </div>
        </div>
      </div>
    </section>
  );
}
