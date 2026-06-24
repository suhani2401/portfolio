export default function Contact({ data }) {
  const links = [
    { icon: "✉️", label: data.email, href: `mailto:${data.email}` },
    { icon: "💼", label: "LinkedIn", href: data.linkedin },
    { icon: "🐙", label: "GitHub", href: data.github },
    { icon: "📞", label: data.phone, href: `tel:${data.phone.replace(/\s/g, "")}` },
  ];

  return (
    <div className="contact-outer">
      <div id="contact" className="contact-wrap">
        <p className="eyebrow">Contact</p>
        <h2 className="sec-title">
          Let's build something <em>together</em>
        </h2>
        <p className="contact-desc">
          I'm actively looking for new opportunities. Whether it's a project, a role, or just a
          chat — I'd love to hear from you!
        </p>
        <div className="contact-links">
          {links.map((l) => (
            <a
              key={l.label}
              href={l.href}
              target={l.href.startsWith("http") ? "_blank" : undefined}
              rel="noreferrer"
              className="contact-chip"
            >
              <span className="chip-icon">{l.icon}</span>
              {l.label}
            </a>
          ))}
        </div>
      </div>
    </div>
  );
}
