"use client";

import { FormEvent, useCallback, useEffect, useRef, useState } from "react";
import { nodes, edges } from "@/lib/graph";
import { profile } from "@/lib/content";
import { createScene } from "@/lib/scene";
import { blip, setSound } from "@/lib/sound";
import { stages } from "@/lib/ctf";
import Intro from "./Intro";
import Match from "./Match";

type Scene = ReturnType<typeof createScene>;

const HELP = "Try: map · election · students · studio · experience · hackathons · credentials · skill java · match · tour · challenge · sound · resume · email · github · home";

// Adds up to 60 seconds.
const TOUR = [
  { id: "intro", seconds: 7, text: "Neev builds Java, web and AI software, and studies cyber security." },
  { id: "election", seconds: 13, text: "A voting assistant in English and Hindi, with a live app you can open." },
  { id: "students", seconds: 10, text: "A Java and MySQL app that guards against SQL injection." },
  { id: "studio", seconds: 8, text: "His own web studio, with two live concept demos." },
  { id: "experience", seconds: 10, text: "Two internships, each with a certificate." },
  { id: "compete", seconds: 6, text: "Hackathons and capture the flag events." },
  { id: "contact", seconds: 6, text: "Looking for a software development internship. Say hello." },
];
const PLACES: Record<string, string> = {
  home: "intro", intro: "intro", election: "election", students: "students", studio: "studio",
  experience: "experience", hackathons: "compete", ctf: "compete", credentials: "creds", certs: "creds",
  skills: "skills", contact: "contact",
};

export default function World() {
  const canvas = useRef<HTMLCanvasElement>(null);
  const tags = useRef<HTMLDivElement>(null);
  const scene = useRef<Scene | null>(null);
  const [map, setMap] = useState(false);
  const [reply, setReply] = useState("");
  const [value, setValue] = useState("");
  const [step, setStep] = useState<number | null>(null);
  const [matching, setMatching] = useState(false);
  const [sound, setSoundOn] = useState(false);
  const level = useRef<number | null>(null);

  const go = useCallback((id: string) => {
    setMap(false);
    document.getElementById(id)?.scrollIntoView();
  }, []);

  const lightSkill = useCallback((id: string) => {
    const node = nodes.find((n) => n.id === id)!;
    const used = edges.filter((e) => e.includes(id)).flat().filter((x) => x !== id);
    setMap(true);
    scene.current?.light([id, ...used]);
    setReply(`${node.label} is used in: ${used.map((u) => nodes.find((n) => n.id === u)!.label).join(", ")}`);
  }, []);

  const pick = useCallback((id: string) => {
    const node = nodes.find((n) => n.id === id)!;
    if (node.stop) go(node.stop);
    else lightSkill(id);
  }, [go, lightSkill]);

  useEffect(() => {
    try {
      scene.current = createScene(canvas.current!, tags.current!, pick);
      document.body.classList.add("has-3d");
    } catch {
      setReply("3D is not available in this browser. Everything is still on the page.");
    }
    return () => { scene.current?.dispose(); scene.current = null; };
  }, [pick]);

  // The section in the middle of the screen decides where the camera flies.
  useEffect(() => {
    const seen = new IntersectionObserver((entries) => {
      for (const e of entries) {
        if (!e.isIntersecting) continue;
        const el = e.target as HTMLElement;
        scene.current?.focus(el.dataset.node!);
        blip(330 + Math.random() * 220);
        scene.current?.light(null);
        document.querySelectorAll(".stop").forEach((s) => s.classList.toggle("current", s === el));
      }
    }, { rootMargin: "-50% 0px -50% 0px" });
    document.querySelectorAll(".stop").forEach((s) => seen.observe(s));
    return () => seen.disconnect();
  }, []);

  useEffect(() => {
    document.body.classList.toggle("map-open", map);
    scene.current?.setOverview(map);
    if (!map) { scene.current?.light(null); setMatching(false); }
  }, [map]);

  useEffect(() => { scene.current?.aside(matching); }, [matching]);

  useEffect(() => {
    if (step === null) return;
    go(TOUR[step].id);
    const timer = setTimeout(() => setStep(step + 1 < TOUR.length ? step + 1 : null), TOUR[step].seconds * 1000);
    return () => clearTimeout(timer);
  }, [step, go]);

  // Scrolling or swiping takes control back from the tour.
  useEffect(() => {
    const stop = () => setStep(null);
    window.addEventListener("wheel", stop, { passive: true });
    window.addEventListener("touchmove", stop, { passive: true });
    return () => { window.removeEventListener("wheel", stop); window.removeEventListener("touchmove", stop); };
  }, []);

  const toggleSound = () => { setSound(!sound); setSoundOn(!sound); };
  const startTour = () => { setMap(false); setReply(""); setStep(0); };
  const openMatch = () => { setStep(null); setReply(""); setMap(true); setMatching(true); };

  // Drag to turn the network. Pinch-free: wheel zooms only while the map is open.
  useEffect(() => {
    let last: { x: number; y: number } | null = null;
    const down = (e: PointerEvent) => {
      if ((e.target as HTMLElement).closest("a,button,input,form,.copy")) return;
      last = { x: e.clientX, y: e.clientY };
      if (e.pointerType === "mouse") e.preventDefault();
    };
    const move = (e: PointerEvent) => {
      if (!last) return;
      scene.current?.drag(e.clientX - last.x, e.clientY - last.y);
      last = { x: e.clientX, y: e.clientY };
    };
    const up = () => { last = null; };
    const wheel = (e: WheelEvent) => {
      if (!document.body.classList.contains("map-open")) return;
      e.preventDefault();
      scene.current?.zoomBy(e.deltaY > 0 ? 1.08 : 0.92);
    };
    const key = (e: KeyboardEvent) => {
      if (e.key === "Escape") { setMap(false); setStep(null); }
      if (e.key === "/" && !(e.target instanceof HTMLInputElement)) { e.preventDefault(); document.getElementById("cmd")?.focus(); }
    };
    window.addEventListener("pointerdown", down);
    window.addEventListener("pointermove", move);
    window.addEventListener("pointerup", up);
    window.addEventListener("pointercancel", up);
    window.addEventListener("wheel", wheel, { passive: false });
    window.addEventListener("keydown", key);
    return () => {
      window.removeEventListener("pointerdown", down);
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerup", up);
      window.removeEventListener("pointercancel", up);
      window.removeEventListener("wheel", wheel);
      window.removeEventListener("keydown", key);
    };
  }, []);

  const run = (raw: string) => {
    const cmd = raw.trim().toLowerCase();
    if (!cmd) return;
    setValue("");
    setReply("");
    setStep(null);
    blip(880, 0.08);
    if (cmd === "challenge" || cmd === "ctf challenge") {
      level.current = 0;
      setReply(`${stages[0].task}  Answer with: submit <word>. Stuck? Type hint.`);
      return;
    }
    if (cmd === "hint" || cmd.startsWith("submit ")) {
      const i = level.current;
      if (i === null) { setReply("Type challenge to start."); return; }
      if (cmd === "hint") { setReply(`${stages[i].task}  Hint: ${stages[i].hint}`); return; }
      if (cmd.slice(7).trim() !== stages[i].answer) { setReply(`Not it. ${stages[i].task}`); blip(160, 0.3); return; }
      if (i + 1 < stages.length) { level.current = i + 1; setReply(`Correct. ${stages[i + 1].task}`); return; }
      level.current = null;
      scene.current?.unlock();
      scene.current?.light(null);
      setMap(true);
      setReply(`Root access. You solved all three, and a gold node joined the network. Tell me you made it: ${profile.email}`);
      [523, 659, 784].forEach((f, n) => setTimeout(() => blip(f, 0.3), n * 140));
      return;
    }
    const [head, ...rest] = cmd.replace(/^(open|cd|goto)\s+/, "").split(/\s+/);
    if (head === "help" || head === "ls") setReply(HELP);
    else if (head === "match") openMatch();
    else if (head === "tour") startTour();
    else if (head === "sound") toggleSound();
    else if (head === "map") { scene.current?.light(null); setMap(true); setReply("Drag to turn, scroll to zoom, click anything. Esc to close."); }
    else if (PLACES[head]) go(PLACES[head]);
    else if (head === "resume") window.open(profile.resume, "_blank", "noopener");
    else if (head === "email") window.location.href = `mailto:${profile.email}`;
    else if (head === "github") window.open(profile.github, "_blank", "noopener");
    else if (head === "linkedin") window.open(profile.linkedin, "_blank", "noopener");
    else {
      const q = head === "skill" ? rest.join(" ") : cmd;
      const hit = nodes.find((n) => n.kind === "skill" && (n.id === q || n.label.toLowerCase() === q));
      if (hit) lightSkill(hit.id);
      else setReply(`Nothing called "${raw}". ${HELP}`);
    }
  };

  const submit = (e: FormEvent) => { e.preventDefault(); run(value); };

  return (
    <>
      <canvas ref={canvas} className="world" aria-hidden="true" />
      <div className="scrim" aria-hidden="true" />
      <div ref={tags} className="tags" aria-hidden="true" />
      <Intro />
      {matching && <Match onLight={(ids) => scene.current?.light(ids)} onClose={() => setMap(false)} />}
      <button type="button" className="sound" onClick={toggleSound} aria-pressed={sound}>{sound ? "Sound on" : "Sound off"}</button>
      {step !== null && (
        <div className="caption" role="status">
          <p>{TOUR[step].text}</p>
          <button type="button" onClick={() => setStep(step + 1 < TOUR.length ? step + 1 : null)}>Next</button>
          <button type="button" onClick={() => setStep(null)}>End tour</button>
          <i key={step} style={{ animationDuration: `${TOUR[step].seconds}s` }} />
        </div>
      )}
      <div className="console">
        <p role="status">{reply}</p>
        <div className="chips">
          <button type="button" onClick={() => (map ? setMap(false) : run("map"))}>{map ? "close map" : "map"}</button>
          <button type="button" className="keep" onClick={startTour}>tour</button>
          <button type="button" className="keep" onClick={openMatch}>match job</button>
          {["challenge", "skill java", "help"].map((c) => <button type="button" className={c === "challenge" ? "keep" : undefined} key={c} onClick={() => run(c)}>{c}</button>)}
        </div>
        <form onSubmit={submit}>
          <label htmlFor="cmd">neev ~ $</label>
          <input id="cmd" value={value} onChange={(e) => setValue(e.target.value)} placeholder="type help, or press /" autoComplete="off" spellCheck={false} />
        </form>
      </div>
    </>
  );
}
