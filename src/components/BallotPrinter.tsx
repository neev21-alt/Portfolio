"use client";

import { useEffect, useState } from "react";
import { profile, projects } from "@/lib/content";

const SECONDS = 7;

/** Project picker modelled on the VVPAT slip window from Election Guide India. */
export default function BallotPrinter() {
  const [active, setActive] = useState<number | null>(null);
  const [left, setLeft] = useState(SECONDS);
  const [held, setHeld] = useState(false);
  const [dropping, setDropping] = useState(false);
  const [printed, setPrinted] = useState(0);

  const print = (i: number) => {
    setActive(i); setLeft(SECONDS); setDropping(false); setHeld(false); setPrinted((n) => n + 1);
  };

  useEffect(() => {
    if (active === null || held || dropping) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = setTimeout(() => (left > 1 ? setLeft(left - 1) : setDropping(true)), 1000);
    return () => clearTimeout(t);
  }, [active, left, held, dropping]);

  useEffect(() => {
    if (!dropping) return;
    const t = setTimeout(() => { setActive(null); setDropping(false); }, 550);
    return () => clearTimeout(t);
  }, [dropping]);

  const p = active === null ? null : projects[active];

  return (
    <div className="unit">
      <div
        className="window"
        onPointerEnter={(e) => e.pointerType === "mouse" && setHeld(true)}
        onPointerLeave={() => setHeld(false)}
        onPointerDown={() => setHeld(true)}
        onFocus={() => setHeld(true)}
        onBlur={() => setHeld(false)}
      >
        <div key={printed} className={`slip${dropping ? " drop" : ""}`} aria-live="polite">
          {p ? (
            <>
              <h2>{p.name}</h2>
              <p>{p.summary}</p>
              <p className="slip-stack">{p.stack.join(", ")}</p>
              <ul>{p.links.slice(0, 2).map((l) => <li key={l.href}><a href={l.href} target="_blank" rel="noreferrer">{l.label}</a></li>)}</ul>
            </>
          ) : (
            <>
              <h2>Candidate: {profile.name}</h2>
              <p>Role wanted: software development intern</p>
              <p>Based in: Mumbai</p>
              <p>Graduating: 2028</p>
              <p className="slip-stack">Press a blue button to print a project.</p>
            </>
          )}
        </div>
      </div>
      <p className="timer">
        {p ? (held ? "Slip held while you read" : <><span className="timer-auto">Slip drops in {left}s</span></>) : "Ready"}
      </p>

      <ol className="ballot" aria-label="Print a project">
        {projects.map((item, i) => (
          <li key={item.id}>
            <span className="ballot-name"><strong>{item.name}</strong><span>{item.short}</span></span>
            <span className={`lamp${active === i ? " on" : ""}`} aria-hidden="true" />
            <button type="button" onClick={() => print(i)} aria-label={`Print ${item.name}`} />
          </li>
        ))}
      </ol>
      <p className="unit-note">Modelled on the VVPAT simulator I built for Election Guide India.</p>
    </div>
  );
}
