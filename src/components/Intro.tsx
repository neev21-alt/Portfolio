"use client";

import { useEffect, useState } from "react";

const LINES = ["neev ~ $ boot portfolio", "loading projects ........ 3", "wiring skills to proof .. ok", "access granted. welcome."];

export default function Intro() {
  const [shown, setShown] = useState<number | null>(null);

  // Plays once per browser tab, and not at all for people who prefer less motion.
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    try { if (sessionStorage.getItem("intro")) return; } catch {}
    setShown(0);
  }, []);

  useEffect(() => {
    if (shown === null) return;
    const done = () => {
      try { sessionStorage.setItem("intro", "1"); } catch {}
      setShown(null);
    };
    const timer = setTimeout(() => (shown < LINES.length ? setShown(shown + 1) : done()), shown < LINES.length ? 500 : 700);
    window.addEventListener("keydown", done);
    window.addEventListener("pointerdown", done);
    return () => { clearTimeout(timer); window.removeEventListener("keydown", done); window.removeEventListener("pointerdown", done); };
  }, [shown]);

  if (shown === null) return null;
  return (
    <div className="intro">
      <div>{LINES.slice(0, shown).map((l) => <p key={l}>{l}</p>)}</div>
      <span>Click to skip</span>
    </div>
  );
}
