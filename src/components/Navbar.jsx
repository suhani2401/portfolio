import { useState } from "react";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const links = ["about", "skills", "experience", "projects", "education", "contact"];

  return (
    <nav className="nav">
      <a href="#hero" className="nav-logo">SP</a>
      <div className={`nav-links${open ? " open" : ""}`}>
        {links.map((l) => (
          <a key={l} href={`#${l}`} onClick={() => setOpen(false)}>
            {l.charAt(0).toUpperCase() + l.slice(1)}
          </a>
        ))}
      </div>
      <button
        className="nav-menu-btn"
        onClick={() => setOpen((o) => !o)}
        aria-label="Toggle menu"
      >
        {open ? "✕" : "☰"}
      </button>
    </nav>
  );
}
