import { Link, useLocation } from "react-router-dom";
import { useState } from "react";
const links = [
  ["About", "/about"],
  ["Services", "/#services"],
  ["Team", "/#team"],
  ["Works", "/#works"],
  ["Contact", "/#contact"],
  ["Career", "/careers"],
];
export default function Header() {
  const [open, toggle] = useState(false);
  const location = useLocation();
  return (
    <header
      onKeyDown={(e) => {
        if (e.key === "Escape") toggle(false);
      }}
    >
      <Link to="/" className="logo">
        <img src="/favicon.svg" alt="" />
        RDR<small>Technology</small>
      </Link>
      <nav className={open ? "expanded" : ""}>
        {links.map(([text, url]) => (
          <Link
            key={url}
            to={url}
            aria-current={
              location.pathname + location.hash === url ? "page" : undefined
            }
          >
            {text}
          </Link>
        ))}
        <Link className="cta mobile" to="/get-started">
          Get started →
        </Link>
      </nav>
      <div className="actions">
        <Link className="round" to="/about" aria-label="About RDR">
          R
        </Link>
        <Link className="cta" to="/get-started">
          Get started →
        </Link>
      </div>
      <button
        className="mobile menu"
        onClick={() => toggle(!open)}
        aria-label="Toggle menu"
        aria-expanded={open}
      >
        {open ? (
          "×"
        ) : (
          <>
            <i />
            <i />
            <i />
          </>
        )}
      </button>
    </header>
  );
}
