export default function Hero({ data }) {
  return (
    <section id="hero" className="hero">
      <div>
        <span className="hero-badge">
          <span className="badge-dot" />
          Open to opportunities
        </span>
        <h1 className="hero-name">
          Hi, I'm <em>Suhani</em>
          <br />
          Patel.
        </h1>
        <p className="hero-role">{data.role}</p>
        <p className="hero-loc">📍 {data.location}</p>
        <p className="hero-desc">{data.summary}</p>
        <div className="hero-btns">
          <a href="#projects" className="btn-primary">View my work</a>
          <a href="#contact" className="btn-outline">Let's talk</a>
        </div>
      </div>
      <div className="hero-visual">
        <div className="avatar-wrap">
          <div className="avatar-bg" />
          <div className="avatar-inner">S</div>
          <div className="float-tag t1">
            <span className="fdot" />MERN · PostgreSQL
          </div>
          <div className="float-tag t2">Full Stack Dev ✦</div>
        </div>
      </div>
    </section>
  );
}
