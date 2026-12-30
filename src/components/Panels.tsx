"use client";

import { FormEvent, useEffect, useState } from "react";
import { events, months } from "@/lib/timeline";
import { LENGTH, State, nameOf, over, start, tick } from "@/lib/game";
import { profile } from "@/lib/content";
import { signals } from "@/lib/signals";

const monthName = (m: string) => new Date(`${m}-15`).toLocaleDateString("en-GB", { month: "long", year: "numeric" });

function Frame({ title, onClose, children }: { title: string; onClose: () => void; children: React.ReactNode }) {
  return (
    <aside className="panel" aria-label={title}>
      <button type="button" className="close" onClick={onClose}>Close</button>
      <h2>{title}</h2>
      {children}
    </aside>
  );
}

export function Timeline({ onShow, onClose }: { onShow: (ids: string[] | null) => void; onClose: () => void }) {
  const [at, setAt] = useState(0);
  const past = events.filter((e) => e.month <= months[at]);
  useEffect(() => {
    onShow(["neev", ...events.filter((e) => e.month <= months[at]).map((e) => e.node)]);
  }, [at, onShow]);
  // Put every node back when the timeline closes.
  useEffect(() => () => onShow(null), [onShow]);

  return (
    <Frame title="Build timeline" onClose={onClose}>
      <p>Drag the slider to watch the network grow. Undated work, such as Student Management and Kaven Web Studio, is left out.</p>
      <p className="month">{monthName(months[at])}</p>
      <input type="range" min={0} max={months.length - 1} value={at} onChange={(e) => setAt(Number(e.target.value))} aria-label="Month" aria-valuetext={monthName(months[at])} />
      <ul className="list">{[...past].reverse().map((e) => <li key={e.title}>{e.title}<span>{monthName(e.month)}</span></li>)}</ul>
    </Frame>
  );
}

export function Game({ state, setState, onClean, onClose }: { state: State; setState: (f: (s: State) => State) => void; onClean: (id: string) => void; onClose: () => void }) {
  const [running, setRunning] = useState(false);
  const ended = over(state);
  useEffect(() => {
    if (!running || ended) return;
    const t = setInterval(() => setState(tick), 1000);
    return () => clearInterval(t);
  }, [running, ended, setState]);

  return (
    <Frame title="Attack and defend" onClose={onClose}>
      <p>Red breaches move towards the centre. Click a red node, or its button here, to isolate it. Survive {LENGTH} seconds.</p>
      {running && <p className="month">{Math.max(0, LENGTH - state.time)}s left, {Math.max(0, state.health)} of 3 shields</p>}
      {(!running || ended) && (
        <button type="button" className="pill solid" onClick={() => { setState(start); setRunning(true); }}>{running ? "Play again" : "Start the attack"}</button>
      )}
      {running && ended && <p role="status">{state.health > 0 ? "Network held. Nicely defended." : "Breached. Isolate them closer to the edge next time."}</p>}
      {running && !ended && (
        <div className="threats">{Object.keys(state.infected).map((id) => <button type="button" key={id} onClick={() => onClean(id)}>{nameOf(id)}</button>)}</div>
      )}
    </Frame>
  );
}

export function Signal({ onClose }: { onClose: () => void }) {
  const [name, setName] = useState("");
  const [message, setMessage] = useState("");
  const send = (e: FormEvent) => {
    e.preventDefault();
    window.location.href = `mailto:${profile.email}?subject=${encodeURIComponent("Portfolio signal from " + name)}&body=${encodeURIComponent(message)}`;
  };

  return (
    <Frame title="Leave a signal" onClose={onClose}>
      <p>This opens your email app with the message filled in. Press send there. If Neev approves it, it becomes a star here.</p>
      <form onSubmit={send}>
        <input value={name} onChange={(e) => setName(e.target.value)} placeholder="Your name" aria-label="Your name" maxLength={40} required />
        <textarea value={message} onChange={(e) => setMessage(e.target.value)} rows={3} placeholder="Your message" aria-label="Your message" maxLength={200} required />
        <button type="submit" className="pill solid">Open email</button>
      </form>
      {signals.length > 0 && <ul className="list">{signals.map((s) => <li key={s.name + s.message}>{s.message}<span>{s.name}</span></li>)}</ul>}
    </Frame>
  );
}
