"use client";

import { profile } from "@/lib/content";
import { useState } from "react";

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const toggle = () => {
    const root = document.documentElement;
    const dark = root.dataset.theme ? root.dataset.theme === "dark" : window.matchMedia("(prefers-color-scheme: dark)").matches;
    root.dataset.theme = dark ? "light" : "dark";
    try { localStorage.setItem("theme", root.dataset.theme); } catch {}
  };

  return (
    <header className="header">
      <div className="wrap header-row">
        <a className="brand" href="#top">{profile.name}</a>
        <nav className={menuOpen ? "nav-open" : ""} aria-label="Main">
          <a href="#work" onClick={() => setMenuOpen(false)}>Work</a>
          <a href="#experience" onClick={() => setMenuOpen(false)}>Experience</a>
          <a href="#skills" onClick={() => setMenuOpen(false)}>Skills</a>
          <a href="#credentials" onClick={() => setMenuOpen(false)}>Credentials</a>
          <a href="#contact" onClick={() => setMenuOpen(false)}>Contact</a>
        </nav>
        <button type="button" className="theme" onClick={toggle} aria-label="Switch between light and dark">◐</button>
        <a className="btn btn-small" href={profile.resume} target="_blank" rel="noreferrer">Résumé</a>
        <button type="button" className="menu-button" aria-label={menuOpen ? "Close navigation" : "Open navigation"} aria-expanded={menuOpen} onClick={() => setMenuOpen(!menuOpen)}><span /><span /></button>
      </div>
    </header>
  );
}
