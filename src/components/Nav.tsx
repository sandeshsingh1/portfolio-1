import { useEffect, useState } from "react";
import { navLinks, profile } from "../data/content";
import { useTheme } from "../hooks/useTheme";

export default function Nav() {
  const { theme, toggle } = useTheme();
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      const doc = document.documentElement;
      const max = doc.scrollHeight - doc.clientHeight;
      setProgress(max > 0 ? (doc.scrollTop / max) * 100 : 0);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className="nav">
      <div className="shell nav__inner">
        <a className="nav__brand" href="#top">
          {profile.fullName}
        </a>
        <div className="nav__right">
          <nav className="nav__links" aria-label="Primary">
            {navLinks.map((link) => (
              <a key={link.href} href={link.href}>
                {link.label}
              </a>
            ))}
          </nav>
          <button
            type="button"
            className="nav__theme"
            onClick={toggle}
            aria-label={theme === "light" ? "Switch to dark mode" : "Switch to light mode"}
          >
            {theme === "light" ? "DK" : "LT"}
          </button>
        </div>
      </div>
      <div
        className="nav__progress"
        style={{ width: `${progress}%` }}
        aria-hidden="true"
      />
    </header>
  );
}
