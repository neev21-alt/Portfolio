"use client";

import { useState } from "react";
import ThemeToggle from "./ThemeToggle";

const links = [
  ["Work", "#projects"],
  ["Experience", "#experience"],
  ["Skills", "#skills"],
  ["Education", "#education"],
];

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="site-header">
      <div className="nav-wrap">
        <a className="wordmark" href="#top" aria-label="Neev Savla, home">NS<span>.</span></a>
        <nav className={`main-nav ${open ? "is-open" : ""}`} aria-label="Main navigation">
          {links.map(([label, href]) => (
            <a key={href} href={href} onClick={() => setOpen(false)}>{label}</a>
          ))}
          <a className="nav-mobile-contact" href="#contact" onClick={() => setOpen(false)}>Get in touch ↗</a>
        </nav>
        <div className="nav-actions">
          <ThemeToggle />
          <a className="button button-small button-outline nav-contact" href="#contact">Let&apos;s talk <span>↗</span></a>
          <button className="menu-toggle" type="button" aria-label={open ? "Close navigation" : "Open navigation"} aria-expanded={open} onClick={() => setOpen(!open)}>
            <span /><span />
          </button>
        </div>
      </div>
    </header>
  );
}
